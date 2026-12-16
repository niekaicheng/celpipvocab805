@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Hand close-ups redo (2026-12-16). Start ComfyUI first (2_start_comfyui.bat). Resumes if stopped.
rem 29 story pictures that were close-ups of hands, now drawn as medium shots with the characters, x 3 candidates (m, n, o) -> ..\image2\_cand\
rem The old pictures are in ..\_to_delete\hand_closeups. About 35 minutes.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines2_r6.json %*
rem Afterwards: tell Claude, who picks and applies; then run 18_compress_for_site.bat.
pause
