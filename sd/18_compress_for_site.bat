@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Before committing to git: shrink new or redrawn pictures in ..\image2 (full-size originals go to ..\image2_full)
D:\AI\ComfyUI\venv\Scripts\python.exe compress_for_site.py %*
pause
