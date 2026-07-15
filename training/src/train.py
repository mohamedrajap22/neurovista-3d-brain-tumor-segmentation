"""Production-style A100 training loop for 3D whole-tumour segmentation."""
from __future__ import annotations

import argparse
from contextlib import nullcontext
import csv
import json
import logging
import math
from pathlib import Path
import random
import shutil
from typing import Any, Iterable

import numpy as np
import torch
from torch import nn
from torch.optim import AdamW
from torch.utils.data import DataLoader
import yaml
from monai.inferers import sliding_window_inference
from tqdm import tqdm

from .data import FullVolumeDataset, RandomPatchDataset, load_manifest
from .losses import DiceFocalTverskyLoss, deep_supervision_loss
from .metrics import BinaryMetrics, aggregate_metrics, binary_metrics_from_tensors
from .model import AttentionUNet3D, AttentionUNet3DConfig, count_trainable_parameters
from .postprocess import postprocess_binary_mask

LOGGER = logging.getLogger("train")


class ExponentialMovingAverage:
    def __init__(self, model: nn.Module, decay: float = 0.999) -> None:
        self.decay = decay
        self.shadow = {
            name: parameter.detach().clone()
            for name, parameter in model.state_dict().items()
            if parameter.dtype.is_floating_point
        }
        self.backup: dict[str, torch.Tensor] = {}

    @torch.no_grad()
    def update(self, model: nn.Module) -> None:
        state = model.state_dict()
        for name, shadow_value in self.shadow.items():
            shadow_value.mul_(self.decay).add_(state[name].detach(), alpha=1.0 - self.decay)

    def store(self, model: nn.Module) -> None:
        self.backup = {
            name: value.detach().clone()
            for name, value in model.state_dict().items()
            if name in self.shadow
        }

    def copy_to(self, model: nn.Module) -> None:
        state = model.state_dict()
        for name, value in self.shadow.items():
            state[name].copy_(value)

    def restore(self, model: nn.Module) -> None:
        state = model.state_dict()
        for name, value in self.backup.items():
            state[name].copy_(value)
        self.backup = {}

    def state_dict(self) -> dict[str, Any]:
        return {"decay": self.decay, "shadow": self.shadow}

    def load_state_dict(self, state: dict[str, Any]) -> None:
        self.decay = float(state["decay"])
        self.shadow = state["shadow"]


def seed_everything(seed: int) -> None:
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    if torch.cuda.is_available():
        torch.cuda.manual_seed_all(seed)
    torch.backends.cudnn.benchmark = True
    torch.set_float32_matmul_precision("high")


def verify_device(require_a100: bool, minimum_vram_gb: float) -> torch.device:
    if not torch.cuda.is_available():
        raise RuntimeError("CUDA GPU is required for this 3D training configuration")
    name = torch.cuda.get_device_name(0)
    memory_gb = torch.cuda.get_device_properties(0).total_memory / 1024**3
    LOGGER.info("GPU: %s | VRAM: %.1f GB", name, memory_gb)
    if require_a100 and "A100" not in name.upper():
        raise RuntimeError(f"This run requires an NVIDIA A100, but Colab assigned: {name}")
    if memory_gb < minimum_vram_gb:
        raise RuntimeError(f"At least {minimum_vram_gb:.1f} GB VRAM required; found {memory_gb:.1f} GB")
    return torch.device("cuda:0")


def autocast_context(device: torch.device, precision: str):
    if device.type != "cuda":
        return nullcontext()
    dtype = torch.bfloat16 if precision == "bf16" else torch.float16
    return torch.autocast(device_type="cuda", dtype=dtype)


def build_scheduler(optimizer: torch.optim.Optimizer, total_steps: int, warmup_steps: int):
    def schedule(step: int) -> float:
        if step < warmup_steps:
            return max(step / max(warmup_steps, 1), 1e-3)
        progress = (step - warmup_steps) / max(total_steps - warmup_steps, 1)
        return 0.5 * (1.0 + math.cos(math.pi * min(progress, 1.0)))

    return torch.optim.lr_scheduler.LambdaLR(optimizer, schedule)


def atomic_torch_save(payload: dict[str, Any], destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = destination.with_suffix(destination.suffix + ".tmp")
    torch.save(payload, temporary)
    temporary.replace(destination)


def append_history(path: Path, row: dict[str, Any]) -> None:
    """Append a row while preserving a stable CSV schema across validation epochs."""
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists():
        with path.open("w", newline="") as handle:
            writer = csv.DictWriter(handle, fieldnames=list(row.keys()))
            writer.writeheader()
            writer.writerow(row)
        return

    with path.open("r", newline="") as handle:
        reader = csv.DictReader(handle)
        fieldnames = list(reader.fieldnames or [])
        previous_rows = list(reader)

    new_fields = [key for key in row if key not in fieldnames]
    if new_fields:
        fieldnames.extend(new_fields)
        with path.open("w", newline="") as handle:
            writer = csv.DictWriter(handle, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(previous_rows)

    with path.open("a", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames, extrasaction="ignore")
        writer.writerow(row)


def save_periodic_checkpoint(
    payload: dict[str, Any],
    output_dir: Path,
    epoch: int,
    every: int,
    keep: int,
) -> None:
    if every <= 0 or epoch % every != 0:
        return
    checkpoint_dir = output_dir / "checkpoints"
    checkpoint_dir.mkdir(parents=True, exist_ok=True)
    destination = checkpoint_dir / f"epoch_{epoch:04d}.pt"
    atomic_torch_save(payload, destination)
    LOGGER.info("Saved periodic checkpoint: %s", destination.name)
    if keep > 0:
        checkpoints = sorted(checkpoint_dir.glob("epoch_*.pt"))
        for old_checkpoint in checkpoints[:-keep]:
            old_checkpoint.unlink(missing_ok=True)


def train_one_epoch(
    model: nn.Module,
    loader: DataLoader,
    optimizer: torch.optim.Optimizer,
    scheduler: torch.optim.lr_scheduler.LRScheduler,
    criterion: nn.Module,
    device: torch.device,
    precision: str,
    scaler: torch.cuda.amp.GradScaler,
    ema: ExponentialMovingAverage,
    gradient_clip_norm: float,
    accumulation_steps: int,
) -> dict[str, float]:
    model.train()
    optimizer.zero_grad(set_to_none=True)
    total_loss = 0.0
    approximate_dice = 0.0
    step_count = 0

    progress = tqdm(loader, desc="Training", leave=False)
    for step, batch in enumerate(progress, start=1):
        images = batch["image"].to(device, non_blocking=True)
        masks = batch["mask"].to(device, non_blocking=True)
        with autocast_context(device, precision):
            outputs = model(images)
            loss = deep_supervision_loss(outputs, masks, criterion) / accumulation_steps

        if scaler.is_enabled():
            scaler.scale(loss).backward()
        else:
            loss.backward()

        if step % accumulation_steps == 0 or step == len(loader):
            if scaler.is_enabled():
                scaler.unscale_(optimizer)
            torch.nn.utils.clip_grad_norm_(model.parameters(), gradient_clip_norm)
            if scaler.is_enabled():
                scaler.step(optimizer)
                scaler.update()
            else:
                optimizer.step()
            optimizer.zero_grad(set_to_none=True)
            scheduler.step()
            ema.update(model)

        main_output = outputs[0] if isinstance(outputs, list) else outputs
        with torch.no_grad():
            metrics = binary_metrics_from_tensors(torch.sigmoid(main_output), masks)
        unscaled_loss = float(loss.item() * accumulation_steps)
        total_loss += unscaled_loss
        approximate_dice += metrics.dice
        step_count += 1
        progress.set_postfix(loss=f"{unscaled_loss:.4f}", dice=f"{metrics.dice:.3f}")

    return {
        "train_loss": total_loss / max(step_count, 1),
        "train_patch_dice": approximate_dice / max(step_count, 1),
    }


@torch.inference_mode()
def validate(
    model: nn.Module,
    dataset: FullVolumeDataset,
    device: torch.device,
    precision: str,
    patch_size: tuple[int, int, int],
    overlap: float,
    sw_batch_size: int,
    thresholds: Iterable[float],
    minimum_component_voxels: int,
    maximum_cases: int | None,
) -> dict[str, Any]:
    model.eval()
    threshold_values = [float(value) for value in thresholds]
    metrics_by_threshold: dict[float, list[BinaryMetrics]] = {value: [] for value in threshold_values}
    source_dice: dict[str, dict[float, list[float]]] = {}
    case_rows: list[dict[str, Any]] = []

    count = min(len(dataset), maximum_cases) if maximum_cases else len(dataset)
    for index in tqdm(range(count), desc="Validation", leave=False):
        item = dataset[index]
        image = item["image"].unsqueeze(0).to(device, non_blocking=True)
        target = item["mask"].squeeze(0)
        with autocast_context(device, precision):
            logits = sliding_window_inference(
                inputs=image,
                roi_size=patch_size,
                sw_batch_size=sw_batch_size,
                predictor=model,
                overlap=overlap,
                mode="gaussian",
                sigma_scale=0.125,
            )
        probability = torch.sigmoid(logits).squeeze(0).squeeze(0).float().cpu().numpy()
        target_np = target.squeeze(0).numpy().astype(np.uint8)
        source = str(item["source"])
        source_dice.setdefault(source, {value: [] for value in threshold_values})

        row: dict[str, Any] = {"case_id": item["case_id"], "source": source}
        for threshold in threshold_values:
            prediction_np = postprocess_binary_mask(
                probability >= threshold,
                minimum_component_voxels=minimum_component_voxels,
            )
            metric = binary_metrics_from_tensors(
                torch.from_numpy(prediction_np), torch.from_numpy(target_np)
            )
            metrics_by_threshold[threshold].append(metric)
            source_dice[source][threshold].append(metric.dice)
            row[f"dice_t{threshold:.2f}"] = metric.dice
        case_rows.append(row)

    summaries = {threshold: aggregate_metrics(items) for threshold, items in metrics_by_threshold.items()}
    best_threshold = max(threshold_values, key=lambda value: summaries[value]["dice"])
    best_summary = summaries[best_threshold]
    by_source = {
        source: float(np.mean(values[best_threshold]))
        for source, values in source_dice.items()
    }
    return {
        "best_threshold": best_threshold,
        "metrics": best_summary,
        "metrics_by_threshold": summaries,
        "dice_by_source": by_source,
        "cases": case_rows,
        "evaluated_cases": count,
    }


def checkpoint_payload(
    model: AttentionUNet3D,
    optimizer: torch.optim.Optimizer,
    scheduler: torch.optim.lr_scheduler.LRScheduler,
    scaler: torch.cuda.amp.GradScaler,
    ema: ExponentialMovingAverage,
    epoch: int,
    best_dice: float,
    best_threshold: float,
    config: dict[str, Any],
) -> dict[str, Any]:
    return {
        "epoch": epoch,
        "model": model.state_dict(),
        "optimizer": optimizer.state_dict(),
        "scheduler": scheduler.state_dict(),
        "scaler": scaler.state_dict(),
        "ema": ema.state_dict(),
        "best_dice": best_dice,
        "best_threshold": best_threshold,
        "model_config": model.config.__dict__,
        "training_config": config,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, required=True)
    parser.add_argument("--resume", type=Path, default=None)
    args = parser.parse_args()

    config = yaml.safe_load(args.config.read_text())
    output_dir = Path(config["output_dir"])
    output_dir.mkdir(parents=True, exist_ok=True)
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s | %(levelname)s | %(message)s",
        handlers=[
            logging.StreamHandler(),
            logging.FileHandler(output_dir / "training.log"),
        ],
    )
    shutil.copy2(args.config, output_dir / "resolved_config.yaml")
    seed = int(config.get("seed", 42))
    seed_everything(seed)

    device = verify_device(
        require_a100=bool(config.get("require_a100", True)),
        minimum_vram_gb=float(config.get("minimum_vram_gb", 35.0)),
    )
    manifest_path = Path(config["manifest_path"])
    train_records = load_manifest(manifest_path, "train")
    val_records = load_manifest(manifest_path, "val")
    # Manifests are grouped by source; shuffle validation records deterministically so
    # a capped validation pass remains representative of both datasets.
    validation_rng = random.Random(seed + 10_003)
    validation_rng.shuffle(val_records)
    patch_size = tuple(int(value) for value in config["patch_size"])

    train_dataset = RandomPatchDataset(
        train_records,
        patch_size=patch_size,
        samples_per_epoch=int(config["samples_per_epoch"]),
        positive_fraction=float(config.get("positive_patch_fraction", 0.80)),
        modality_dropout_probability=float(config.get("modality_dropout_probability", 0.05)),
        seed=seed,
        cache_items=int(config.get("cache_items_per_worker", 4)),
    )
    generator = torch.Generator().manual_seed(seed)
    train_loader = DataLoader(
        train_dataset,
        batch_size=int(config["batch_size"]),
        shuffle=True,
        num_workers=int(config.get("num_workers", 8)),
        pin_memory=True,
        persistent_workers=int(config.get("num_workers", 8)) > 0,
        prefetch_factor=2 if int(config.get("num_workers", 8)) > 0 else None,
        drop_last=True,
        generator=generator,
    )
    val_dataset = FullVolumeDataset(val_records, cache_items=2)

    model_cfg = AttentionUNet3DConfig(
        in_channels=4,
        out_channels=1,
        base_channels=int(config.get("base_channels", 24)),
        dropout=float(config.get("dropout", 0.10)),
        deep_supervision=True,
    )
    model = AttentionUNet3D(model_cfg).to(device)
    LOGGER.info("Trainable parameters: %s", f"{count_trainable_parameters(model):,}")

    optimizer = AdamW(
        model.parameters(),
        lr=float(config["learning_rate"]),
        weight_decay=float(config.get("weight_decay", 1e-5)),
        betas=(0.9, 0.999),
    )
    accumulation_steps = int(config.get("gradient_accumulation_steps", 1))
    updates_per_epoch = math.ceil(len(train_loader) / accumulation_steps)
    total_steps = int(config["epochs"]) * updates_per_epoch
    warmup_steps = int(config.get("warmup_epochs", 5)) * updates_per_epoch
    scheduler = build_scheduler(optimizer, total_steps, warmup_steps)
    criterion = DiceFocalTverskyLoss()
    precision = str(config.get("precision", "bf16")).lower()
    scaler = torch.cuda.amp.GradScaler(enabled=precision == "fp16")
    ema = ExponentialMovingAverage(model, decay=float(config.get("ema_decay", 0.999)))

    start_epoch = 1
    best_dice = -1.0
    best_threshold = 0.5
    if args.resume:
        checkpoint = torch.load(args.resume, map_location=device, weights_only=False)
        model.load_state_dict(checkpoint["model"])
        optimizer.load_state_dict(checkpoint["optimizer"])
        scheduler.load_state_dict(checkpoint["scheduler"])
        scaler.load_state_dict(checkpoint.get("scaler", {}))
        ema.load_state_dict(checkpoint["ema"])
        start_epoch = int(checkpoint["epoch"]) + 1
        best_dice = float(checkpoint.get("best_dice", -1.0))
        best_threshold = float(checkpoint.get("best_threshold", 0.5))
        LOGGER.info("Resumed from epoch %d", start_epoch - 1)

    history_path = output_dir / "history.csv"
    patience = int(config.get("early_stopping_patience", 50))
    epochs_without_improvement = 0
    target_dice = float(config.get("target_dice", 0.92))
    target_consecutive = int(config.get("target_consecutive_validations", 3))
    target_hits = 0

    for epoch in range(start_epoch, int(config["epochs"]) + 1):
        LOGGER.info("Epoch %d/%d", epoch, int(config["epochs"]))
        stop_requested = False
        training = train_one_epoch(
            model=model,
            loader=train_loader,
            optimizer=optimizer,
            scheduler=scheduler,
            criterion=criterion,
            device=device,
            precision=precision,
            scaler=scaler,
            ema=ema,
            gradient_clip_norm=float(config.get("gradient_clip_norm", 12.0)),
            accumulation_steps=accumulation_steps,
        )

        row: dict[str, Any] = {
            "epoch": epoch,
            **training,
            "learning_rate": optimizer.param_groups[0]["lr"],
        }
        should_validate = epoch % int(config.get("validate_every", 5)) == 0 or epoch == 1
        if should_validate:
            ema.store(model)
            ema.copy_to(model)
            validation = validate(
                model=model,
                dataset=val_dataset,
                device=device,
                precision=precision,
                patch_size=patch_size,
                overlap=float(config.get("sliding_window_overlap", 0.5)),
                sw_batch_size=int(config.get("sliding_window_batch_size", 2)),
                thresholds=config.get("validation_thresholds", [0.4, 0.45, 0.5, 0.55, 0.6]),
                minimum_component_voxels=int(config.get("minimum_component_voxels", 64)),
                maximum_cases=config.get("maximum_validation_cases"),
            )
            ema.restore(model)
            current_dice = float(validation["metrics"]["dice"])
            current_threshold = float(validation["best_threshold"])
            row.update({f"val_{key}": value for key, value in validation["metrics"].items()})
            row["val_threshold"] = current_threshold
            row["val_cases"] = validation["evaluated_cases"]
            (output_dir / f"validation_epoch_{epoch:04d}.json").write_text(
                json.dumps(validation, indent=2)
            )
            LOGGER.info(
                "Validation Dice %.4f | IoU %.4f | sensitivity %.4f | threshold %.2f | by source %s",
                current_dice,
                validation["metrics"]["iou"],
                validation["metrics"]["sensitivity"],
                current_threshold,
                validation["dice_by_source"],
            )

            if current_dice > best_dice + float(config.get("minimum_improvement", 1e-4)):
                best_dice = current_dice
                best_threshold = current_threshold
                epochs_without_improvement = 0
                payload = checkpoint_payload(
                    model, optimizer, scheduler, scaler, ema, epoch, best_dice, best_threshold, config
                )
                atomic_torch_save(payload, output_dir / "best.pt")
                LOGGER.info("Saved new best checkpoint with Dice %.4f", best_dice)
            else:
                epochs_without_improvement += int(config.get("validate_every", 5))

            target_hits = target_hits + 1 if current_dice >= target_dice else 0
            if bool(config.get("stop_when_target_is_stable", False)) and target_hits >= target_consecutive:
                LOGGER.info("Target Dice %.3f reached for %d consecutive validations", target_dice, target_hits)
                stop_requested = True
            if epochs_without_improvement >= patience:
                LOGGER.info("Early stopping after %d epochs without improvement", epochs_without_improvement)
                stop_requested = True

        append_history(history_path, row)
        payload = checkpoint_payload(
            model, optimizer, scheduler, scaler, ema, epoch, best_dice, best_threshold, config
        )
        atomic_torch_save(payload, output_dir / "last.pt")
        save_periodic_checkpoint(
            payload=payload,
            output_dir=output_dir,
            epoch=epoch,
            every=int(config.get("save_periodic_every", 5)),
            keep=int(config.get("keep_periodic_checkpoints", 3)),
        )
        if stop_requested:
            break

    LOGGER.info("Training complete. Best validation Dice: %.4f at threshold %.2f", best_dice, best_threshold)


if __name__ == "__main__":
    main()
