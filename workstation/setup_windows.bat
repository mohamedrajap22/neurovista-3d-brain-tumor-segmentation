@echo off
setlocal
cd /d "%~dp0"

echo =====================================================
echo   NeuroVista Professional V5 - Login + Light/Dark Themes
echo =====================================================
echo.

where python >nul 2>nul
if errorlevel 1 (
  echo Python was not found. Install Python 3.11 or newer, then try again.
  pause
  exit /b 1
)

if not exist ".venv\Scripts\python.exe" (
  echo [1/3] Creating Python environment...
  python -m venv .venv
  if errorlevel 1 goto :failed
)

call ".venv\Scripts\activate.bat"
python -m ensurepip --upgrade >nul 2>nul

echo [1/3] Installing Python dependencies...
python -m pip install --disable-pip-version-check -r backend\requirements.txt
if errorlevel 1 goto :failed

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js 22 LTS and rerun setup.
  pause
  exit /b 1
)
where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo npm.cmd was not found. Reinstall Node.js 22 LTS and rerun setup.
  pause
  exit /b 1
)

echo [2/3] Installing React frontend dependencies...
pushd frontend
call npm.cmd ci --no-audit --no-fund
if errorlevel 1 (
  echo npm ci failed. Trying npm install...
  call npm.cmd install --no-audit --no-fund
)
if errorlevel 1 (
  popd
  goto :failed
)

echo [3/3] Building NeuroVista Professional V5 website...
if exist dist rmdir /s /q dist
call npm.cmd run build
if errorlevel 1 (
  popd
  goto :failed
)
popd

echo.
echo NeuroVista Professional V5 frontend build completed.
echo Double-click start_windows.bat to run the site at http://127.0.0.1:8000
pause
exit /b 0

:failed
echo.
echo Setup did not finish. Check the error above.
pause
exit /b 1
