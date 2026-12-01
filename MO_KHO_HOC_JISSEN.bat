@echo off
chcp 65001 >nul
cd /d "%~dp0"

netstat -ano | findstr "127.0.0.1:8765" | findstr "LISTENING" >nul
if %errorlevel%==0 (
    echo [JISSEN] Kho hoc tap da san sang tai http://127.0.0.1:8765
    start "" "http://127.0.0.1:8765"
    exit /b 0
)

echo [JISSEN] Dang khoi dong Kho Hoc Tap & Luu Tru JISSEN...
start "JISSEN Server" /min cmd /c "python server.py"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8765"
exit /b 0
