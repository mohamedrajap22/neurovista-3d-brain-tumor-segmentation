# Datasets

NeuroVista trains on two public research datasets. The medical images are not redistributed in this repository.

## BraTS 2021 Task 1

- Task: multimodal brain-tumour segmentation
- Expected modalities: T1, contrast-enhanced T1, T2 and FLAIR
- Expected case files: `*_t1.nii.gz`, `*_t1ce.nii.gz`, `*_t2.nii.gz`, `*_flair.nii.gz` and `*_seg.nii.gz`
- Challenge archive: <https://www.synapse.org/Synapse:syn25829067>
- Dataset mirror used by the Colab workflow: <https://www.kaggle.com/datasets/dschettler8845/brats-2021-task1>

Review the dataset terms and access requirements before downloading or redistributing any content.

## Medical Segmentation Decathlon — Task01 BrainTumour

- Task: brain-tumour segmentation from multimodal MRI
- Project page: <https://medicaldecathlon.com/>
- Open-data registry: <https://registry.opendata.aws/msd/>
- S3 object used by the notebook: `s3://msd-for-monai/Task01_BrainTumour.tar`

## Local layout expected by the preparation command

```text
/content/data/
├── brats2021/
│   └── ... BraTS case folders ...
└── msd/
    └── Task01_BrainTumour/
        ├── imagesTr/
        └── labelsTr/
```

Prepare both sources with:

```bash
python -m src.prepare_data \
  --msd-root /content/data/msd/Task01_BrainTumour \
  --brats2021-root /content/data/brats2021 \
  --output-root /content/brain_tumor_workspace_brats2021/prepared \
  --overwrite
```

The preparation pipeline canonicalises image orientation and modality order, converts non-zero tumour labels to a binary whole-tumour target, removes cross-source duplicate fingerprints and creates patient-level train/validation/test splits.

## Privacy and repository hygiene

Never commit raw medical images, derived case exports, local application databases, Kaggle credentials or other patient-related material. The root `.gitignore` blocks the common dataset and medical-volume extensions, but every commit should still be reviewed before publication.
