@echo off
:: ============================================================
:: Dawuelihle CRM - Desktop Launcher
:: Launches the CRM in Microsoft Edge App Mode (standalone window)
:: ============================================================

set "APPDIR=%~dp0"
set "INDEX=%APPDIR%index.html"

if not exist "%INDEX%" (
    echo Error: index.html not found at %INDEX%
    echo.
    echo Make sure this file is in the same folder as index.html
    pause
    exit /b 1
)

:: Launch Edge in App Mode with the CRM (force new window)
start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="file:///%INDEX:\=/%" --user-data-dir="%LOCALAPPDATA%\DawuelihleCRM" --window-size=1400,900 --new-window