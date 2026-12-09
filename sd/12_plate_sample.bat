@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Step 1: draws the 6 new interior plates (others already exist and are skipped)
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_v3_places.json --out image2
rem Step 2: one test story picture per place, characters placed into the chosen plate -> ..\image2\_plate_sample
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --sample %*
echo.
echo Done. Open plate_review.html in the project folder.
pause
