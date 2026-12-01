@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo [JISSEN] Dang dong bo manifest va audio...
python server.py --extract-only
if not %errorlevel%==0 (
    echo [LOI] Khong dong bo duoc du lieu.
    pause
    exit /b 1
)

echo [JISSEN] Dang day ban cap nhat len GitHub Pages...
git add -A
git commit -m "chore: update JISSEN study days"
git push
echo.
echo [XONG] Web se tu cap nhat sau ~30 giay tai:
echo https://apeironprime.github.io/jissen-nihongo/
pause
exit /b 0
