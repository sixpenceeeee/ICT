@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js not found. Install Node.js 18+ from https://nodejs.org/ then run this file again.
  pause
  exit /b 1
)

echo Starting 3D component gallery...
echo URL: http://127.0.0.1:4180/gallery.html
echo Press Ctrl+C to stop.
echo.

node serve.mjs --port 4180 --open
pause
