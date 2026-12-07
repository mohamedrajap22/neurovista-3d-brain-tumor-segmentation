# Verify the graduation submission

[Download the complete v1.0 ZIP](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/releases/download/v1.0/Graduation_project_Source_Code.zip) · [Release page](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/releases/tag/v1.0) · [Project overview](../README.md)

The complete release is **401,542,080 bytes**. The SHA-256 digest identifies the file even if a browser adds a suffix such as `(3)` to its name.

```text
5a4292fb8b484b60a4d25e4c2fda5423d557bf07db0dafbac2aee44f446bd4a4
```

## Compare the archive with Git

Run this from a Git clone with Python 3.11 or newer and Git on your path. Substitute the location of your download.

```sh
python tools/verify_release.py "/path/to/Graduation_project_Source_Code.zip"
```

The [verification script](../tools/verify_release.py) checks the complete ZIP digest, reads both nested archives and compares **101 files** against the current commit. It also checks that the two ONNX copies are identical. It uses temporary disk space for the largest nested ZIP and never runs the enclosed code or loads the PyTorch checkpoint.

A successful run prints the following message.

```text
Verified v1.0 archive SHA-256, both ONNX copies and 101 committed files at HEAD.
```

The comparison uses committed Git objects, so uncommitted edits and system-specific checkout line endings do not affect it. A different archive, a missing or modified file, or an additional committed file under the three mapped directories causes a non-zero exit. This check establishes file identity only. It does not run inference or repeat the experiment.

## Archive contents

The outer folder is named `NeuroVista_Complete_Project_Source_Code.zip/`. It contains five items.

| Original item | Repository location and purpose |
| --- | --- |
| `website.zip` | The inner `NeuroVista_3D_Clinical_Workstation/` maps to [workstation](../workstation/) with **73 files**, including the deployed model. |
| `brain_tumor_3d_attention_unet_brats2021.zip` | The package maps to [training](../training/) with **27 files**. Upload this inner ZIP when the Colab notebook asks for the project package. |
| `G_project.ipynb` | The [original experiment record](../notebooks/G_project.ipynb) is preserved with its saved outputs and recovery cells. |
| `brain_tumor_attention_unet3d_brats2021.onnx` | This is a second copy of the [workstation model](../workstation/backend/app/models/brain_tumor_attention_unet3d_brats2021.onnx), counted once in the 73 workstation files. |
| `best.pt` | The PyTorch checkpoint is available in the release for evaluation and export. The workstation uses ONNX and can run without this checkpoint. |

The complete ZIP preserves the original outer Windows launchers, packaging notes, outer lockfile, installed dependencies, caches and local database. The source tree starts at the inner application directory. Use the [workstation setup instructions](WORKSTATION.md) to create a fresh environment and local database. The repository adds documentation, illustrations and verification tools outside the three mapped directories.

<details>
<summary>SHA-256 digests of the five original items</summary>

```text
458529dec805f301b543d10884b6ba05e116758edbc9ac81901abd5cd089a047  best.pt
a4d8801e661661fddfa5f0db7da8c70aa470012e8b336e41b69c70f4a2fd9c8d  brain_tumor_3d_attention_unet_brats2021.zip
e55f51f310acb7d124e9621fdc884aec753af65c9957c386fe49bc785da00a87  brain_tumor_attention_unet3d_brats2021.onnx
ef6040395c6999a1884814833c7b7cfa98325b63c9266965898ca1a26c0b5fe8  G_project.ipynb
716e2ce232dfdb7aa49bb7407fc8acd8d406e15ec36e4202b9724a770769f090  website.zip
```

</details>
