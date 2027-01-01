@echo off
chcp 65001 >nul
setlocal
set "CX_ENTRY=%~dp0api-server\index.js"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $target=[regex]::Escape($env:CX_ENTRY); $nodes=Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'node.exe' -and $_.CommandLine -match ('^(?:node(?:\.exe)?|\x22[^\x22]*node\.exe\x22)\s+\x22' + $target + '\x22\s*$') }; if ($nodes) { $nodes | ForEach-Object { Stop-Process -Id $_.ProcessId }; Write-Host '已停止本项目后端' } else { Write-Host '未找到由启动服务.bat 启动的后端' }"
pause
