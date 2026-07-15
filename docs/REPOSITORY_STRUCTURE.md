# Repository Structure

```text
neurovista-3d-brain-tumor-segmentation/
├── README.md
├── docs/
│   ├── DATASETS.md
│   ├── REPRODUCIBILITY.md
│   └── REPOSITORY_STRUCTURE.md
├── notebooks/
│   └── G_project.ipynb
├── training/
│   ├── configs/
│   ├── notebooks/
│   ├── src/
│   ├── tests/
│   └── README.md
└── workstation/
    ├── backend/
    ├── frontend/
    ├── API.md
    ├── MODEL_CARD.md
    ├── README.md
    └── setup/start scripts
```

The `training` package owns the research pipeline and model export. The `workstation` package owns deployment and user interaction. The root documentation explains how the two contracts connect.
