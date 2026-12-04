@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Instala Node.js 22 o superior para iniciar E-Waste 360.
  pause
  exit /b 1
)
if not exist node_modules (
  call npm install
  if errorlevel 1 exit /b 1
)
echo Abriendo E-Waste 360. Conserva esta ventana abierta mientras usas el sitio.
call npm run dev -- --open
