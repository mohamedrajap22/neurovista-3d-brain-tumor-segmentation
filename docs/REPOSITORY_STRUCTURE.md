# Repository guide

The [complete release](RELEASE.md) preserves the original directory layout. The Git repository exposes the three parts of the project directly.

| Directory | Start here | What it contains |
| --- | --- | --- |
| [training](../training/) | [Training instructions](../training/README.md) | Dataset preparation, model, losses, experiments, evaluation and ONNX export |
| [notebooks](../notebooks/) | [Experiment record](../notebooks/G_project.ipynb) | Original code cells, saved logs and recovery steps |
| [workstation](../workstation/) | [V5 guide](WORKSTATION.md) | FastAPI backend, ONNX model, React frontend, tests and setup scripts |
| [docs](./) | [Reproducibility](REPRODUCIBILITY.md) | Dataset access, evaluation, archive mapping and figures |
| [tools](../tools/) | [Release verifier](../tools/verify_release.py) | Read-only comparison of the submitted ZIP with the three committed project directories |

## From training to the workstation

The [exporter](../training/src/export_onnx.py) produces the inference graph. The [model directory](../workstation/backend/app/models/) pairs it with metadata for channel order, patch size, output threshold and post-processing. The [runtime](../workstation/backend/app/services/inference.py) reads that metadata and runs the model on the CPU. The [case processor](../workstation/backend/app/services/processor.py) generates output files for the [result viewer](../workstation/frontend/src/components/CaseResult.tsx).

For a new experiment, start with the [clean training notebook](../training/notebooks/Brain_Tumor_3D_Attention_UNet_BraTS2021_A100.ipynb). The original experiment record contains historical troubleshooting steps.
