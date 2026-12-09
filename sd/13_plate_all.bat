@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem All 507 v3 story pictures drawn on the place plates -> ..\image2  (resumes; old ones copied to ..\image2\_story_textonly)
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py %*
pause
