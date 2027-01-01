@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0api-server" || exit /b 1
where node >nul 2>&1
if errorlevel 1 (
  echo 请先安装 Node.js 18 或更高版本。
  pause
  exit /b 1
)
if not exist "node_modules\express\package.json" (
  call npm ci
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
node "%CD%\index.js"
if "%errorlevel%"=="2" (
  notepad ".env"
  exit /b 2
)
if errorlevel 1 pause
