@echo off
setlocal
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
  echo Run setup_windows.bat first.
  pause
  exit /b 1
)

rem CPU-only inference. Change 4 to a higher value on a powerful processor.
set NEUROVISTA_INFERENCE_THREADS=4

call ".venv\Scripts\activate.bat"
python run.py
pause
