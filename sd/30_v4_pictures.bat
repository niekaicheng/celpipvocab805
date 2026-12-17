@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Story pictures for the v4 rewrite (2026-12-16). Start ComfyUI first (2_start_comfyui.bat). Resumes if stopped.
rem Clear ch.11-18 (99 pictures) and Tide ch.13-30 (178 pictures), x 3 candidates (u, v, w) -> ..\image2\_cand\
rem 831 images, about 5-6 hours. You can stop it and run it again later; finished images are skipped.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines2_r7.json %*
rem Afterwards: tell Claude, who makes contact sheets, picks and applies; then run 18_compress_for_site.bat.
pause
