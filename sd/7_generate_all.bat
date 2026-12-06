@echo off
cd /d "%~dp0"
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_all.json %*
pause
