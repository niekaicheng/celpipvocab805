@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Story Bible portraits: 22 characters x 2 versions, each in his or her own set -> ..\image2\chars
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_v3_chars.json %*
pause
