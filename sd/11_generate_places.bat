@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem v3 scene plates: 32 places x 2 versions -> ..\image2\places  (never touches ..\images)
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_v3_places.json --out image2 %*
echo.
echo Done. Open places_review.html in the project folder to pick A or B for each place.
pause
