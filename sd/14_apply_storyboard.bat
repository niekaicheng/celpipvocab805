@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Applies the shot / set changes saved in storyboard.html, then redraws only the changed pictures.
rem Close 13_plate_all.bat first if it is still running.
D:\AI\ComfyUI\venv\Scripts\python.exe apply_storyboard.py || goto end
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py
:end
pause
