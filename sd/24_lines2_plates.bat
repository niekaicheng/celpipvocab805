@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Step 1 of the new Tide/Clear pictures: 42 new place plates x 2 versions -> ..\image2\places\<place>_a.jpg / _b.jpg
rem (Clear Harbour gets its own sunny small-town places; Tide Harbour gets the chapel, the well, the valve house ...)
rem Start ComfyUI first (2_start_comfyui.bat). Resumes if stopped. Then tell Claude: the plates are done.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines2_places.json %*
pause
