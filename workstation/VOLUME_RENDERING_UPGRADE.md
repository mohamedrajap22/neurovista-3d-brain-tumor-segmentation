# Realistic MRI Volume Rendering Upgrade

## What changed

The original right-side viewer converted the brain and tumour masks into marching-cubes surfaces. That view was useful for shape inspection but discarded the internal MRI grayscale intensities.

The upgraded viewer now sends a browser-optimized normalized FLAIR volume and matching predicted tumour mask to a Three.js WebGL 2 ray-marching renderer. The MRI remains grayscale and the segmentation is blended in red, producing a view that is visually consistent with the 2D MRI slices.

## Model impact

No retraining or ONNX modification is involved. The prediction pipeline remains:

```text
T1 + T1CE + T2 + FLAIR
  -> existing preprocessing
  -> existing ONNX 3D Attention U-Net
  -> existing sigmoid/0.65 threshold/post-processing
  -> predicted mask
```

Only the display stage was extended:

```text
normalized FLAIR + predicted mask
  -> cropped display copy
  -> maximum dimension limited to 160 voxels
  -> uint8 3D textures
  -> browser ray marching and tumour overlay
```

The mask files, tumour voxel count, physical volume and reports continue to use the original-resolution prediction.

## Files added or changed

- `frontend/src/components/VolumeViewer.tsx`
- `frontend/src/components/MeshViewer.tsx`
- `frontend/src/components/CaseResult.tsx`
- `frontend/src/api.ts`
- `frontend/src/types.ts`
- `frontend/src/styles.css`
- `backend/app/services/visualization.py`
- `backend/app/services/processor.py`
- `backend/app/api/routes.py`
- `backend/tests/test_volume_rendering.py`

## Existing completed cases

Existing cases do not need to be rerun. On the first request for the new viewer, the backend creates the display textures lazily from the existing `display_data.npz` file. New cases create these files automatically during the visualization stage.

## Performance

The model still runs on CPU. Volume rendering uses WebGL 2, normally through the laptop's integrated graphics. Auto-rotation is off by default to reduce continuous GPU usage. The original surface mode remains available as a fallback.
