@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Redraw the 31 story pictures in the original painterly style with more refined faces.
rem Draws 3 candidates per picture into ..\image2\_cand\ (not used by the site). Claude then picks the best one of each,
rem copies it over the story picture and compresses it. Start ComfyUI first (2_start_comfyui.bat). Resumes if stopped.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_v3_story_refined.json %*
pause
