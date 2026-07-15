from __future__ import annotations

import json
import math
import threading
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

import numpy as np
import onnxruntime as ort


ProgressCallback = Callable[[int, int], None]


@dataclass(frozen=True)
class InferenceOutput:
    probability: np.ndarray
    logits: np.ndarray
    patch_count: int
    inference_seconds: float
    overlap: float


class ModelRuntime:
    def __init__(self, model_path: Path, metadata_path: Path, threads: int) -> None:
        self.model_path = model_path
        self.metadata_path = metadata_path
        self.metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
        self.threads = max(1, threads)
        self._session: ort.InferenceSession | None = None
        self._lock = threading.RLock()
        self._weight_map: np.ndarray | None = None

    @property
    def patch_size(self) -> tuple[int, int, int]:
        values = self.metadata["training_patch_dhw"]
        return tuple(int(value) for value in values)

    def _build_session(self) -> ort.InferenceSession:
        if not self.model_path.exists():
            raise FileNotFoundError(f"ONNX model not found at {self.model_path}")
        options = ort.SessionOptions()
        options.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
        options.intra_op_num_threads = self.threads
        options.inter_op_num_threads = 1
        options.execution_mode = ort.ExecutionMode.ORT_SEQUENTIAL
        options.enable_mem_pattern = True
        return ort.InferenceSession(
            str(self.model_path),
            sess_options=options,
            providers=["CPUExecutionProvider"],
        )

    @property
    def session(self) -> ort.InferenceSession:
        if self._session is None:
            with self._lock:
                if self._session is None:
                    self._session = self._build_session()
                    input_info = self._session.get_inputs()[0]
                    output_info = self._session.get_outputs()[0]
                    expected_input = ["batch", 4, *self.patch_size]
                    expected_output = ["batch", 1, *self.patch_size]
                    if list(input_info.shape) != expected_input:
                        raise RuntimeError(
                            f"Unexpected ONNX input shape {input_info.shape}; expected {expected_input}."
                        )
                    if list(output_info.shape) != expected_output:
                        raise RuntimeError(
                            f"Unexpected ONNX output shape {output_info.shape}; expected {expected_output}."
                        )
        return self._session

    def warmup(self) -> dict[str, object]:
        start = time.perf_counter()
        sample = np.zeros((1, 4, *self.patch_size), dtype=np.float32)
        output = self.session.run([self.metadata["output_name"]], {self.metadata["input_name"]: sample})[0]
        return {
            "output_shape": list(output.shape),
            "finite": bool(np.isfinite(output).all()),
            "seconds": round(time.perf_counter() - start, 3),
            "providers": self.session.get_providers(),
        }

    @staticmethod
    def _starts(dimension: int, patch: int, overlap: float) -> list[int]:
        if dimension <= patch:
            return [0]
        stride = max(1, int(round(patch * (1.0 - overlap))))
        positions = list(range(0, dimension - patch + 1, stride))
        final = dimension - patch
        if positions[-1] != final:
            positions.append(final)
        return positions

    def _gaussian_weight(self) -> np.ndarray:
        if self._weight_map is not None:
            return self._weight_map
        vectors: list[np.ndarray] = []
        for size in self.patch_size:
            coordinates = np.arange(size, dtype=np.float32) - (size - 1) / 2.0
            sigma = max(size * 0.125, 1.0)
            vector = np.exp(-0.5 * (coordinates / sigma) ** 2)
            vectors.append(vector.astype(np.float32))
        weight = (
            vectors[0][:, None, None]
            * vectors[1][None, :, None]
            * vectors[2][None, None, :]
        )
        weight /= float(weight.max())
        weight = np.clip(weight, 1e-3, None).astype(np.float32)
        self._weight_map = weight
        return weight

    @staticmethod
    def _sigmoid(logits: np.ndarray) -> np.ndarray:
        clipped = np.clip(logits, -50.0, 50.0)
        return (1.0 / (1.0 + np.exp(-clipped))).astype(np.float32)

    def predict(
        self,
        image_cdhw: np.ndarray,
        *,
        overlap: float,
        progress_callback: ProgressCallback | None = None,
    ) -> InferenceOutput:
        if image_cdhw.ndim != 4 or image_cdhw.shape[0] != 4:
            raise ValueError(f"Expected input [4,D,H,W], received {image_cdhw.shape}.")
        if not 0.0 <= overlap < 1.0:
            raise ValueError("Sliding-window overlap must be in [0,1).")
        patch_d, patch_h, patch_w = self.patch_size
        _, original_d, original_h, original_w = image_cdhw.shape

        pad_d = max(0, patch_d - original_d)
        pad_h = max(0, patch_h - original_h)
        pad_w = max(0, patch_w - original_w)
        padded = np.pad(
            image_cdhw,
            ((0, 0), (0, pad_d), (0, pad_h), (0, pad_w)),
            mode="constant",
        ).astype(np.float32, copy=False)
        _, depth, height, width = padded.shape

        d_starts = self._starts(depth, patch_d, overlap)
        h_starts = self._starts(height, patch_h, overlap)
        w_starts = self._starts(width, patch_w, overlap)
        positions = [(d, h, w) for d in d_starts for h in h_starts for w in w_starts]
        if not positions:
            raise RuntimeError("No inference windows were generated.")

        accumulated = np.zeros((depth, height, width), dtype=np.float32)
        accumulated_weights = np.zeros_like(accumulated)
        weight = self._gaussian_weight()
        input_name = self.metadata["input_name"]
        output_name = self.metadata["output_name"]
        start_time = time.perf_counter()

        with self._lock:
            session = self.session
            for number, (d, h, w) in enumerate(positions, start=1):
                patch = padded[
                    :,
                    d : d + patch_d,
                    h : h + patch_h,
                    w : w + patch_w,
                ][None].astype(np.float32, copy=False)
                output = session.run([output_name], {input_name: patch})[0]
                patch_logits = np.asarray(output[0, 0], dtype=np.float32)
                if patch_logits.shape != self.patch_size:
                    raise RuntimeError(
                        f"ONNX produced patch {patch_logits.shape}, expected {self.patch_size}."
                    )
                accumulated[d : d + patch_d, h : h + patch_h, w : w + patch_w] += patch_logits * weight
                accumulated_weights[d : d + patch_d, h : h + patch_h, w : w + patch_w] += weight
                if progress_callback:
                    progress_callback(number, len(positions))

        averaged_logits = accumulated / np.maximum(accumulated_weights, 1e-6)
        averaged_logits = averaged_logits[:original_d, :original_h, :original_w]
        probability = self._sigmoid(averaged_logits)
        return InferenceOutput(
            probability=probability,
            logits=averaged_logits,
            patch_count=len(positions),
            inference_seconds=float(time.perf_counter() - start_time),
            overlap=float(overlap),
        )
