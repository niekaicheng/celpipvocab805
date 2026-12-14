@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Story pictures for Tide Harbour (tide.html) and Clear Harbour (clear.html): 215 pictures -> ..\image2\story_t*_s*.jpg and story_c*_s*.jpg
rem Pictures at a known place are drawn on top of that place plate, like the main story. Start ComfyUI first (2_start_comfyui.bat).
rem Resumes if stopped. Redraw one: 22_tide_clear.bat --only story_t13_s1.jpg --redo
rem Afterwards run 18_compress_for_site.bat. The pages show each picture as soon as it exists.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines.json %*
pause
