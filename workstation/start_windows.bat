@echo off
setlocal
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
  echo Python environment missing. Run setup_windows.bat first.
  pause
  exit /b 1
)
if not exist "frontend\dist\index.html" (
  echo Updated website was not built. Run setup_windows.bat first.
  pause
  exit /b 1
)
if not exist "backend\app\models\brain_tumor_attention_unet3d_brats2021.onnx" (
  echo Trained ONNX model missing from backend\app\models.
  pause
  exit /b 1
)

rem CPU-only ONNX inference. Adjust threads if required by your CPU.
set NEUROVISTA_INFERENCE_THREADS=4
call ".venv\Scripts\activate.bat"
python run.py
pause
