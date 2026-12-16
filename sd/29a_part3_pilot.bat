@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Pilot for the Part 3 pictures: 8 word pictures + 6 story pictures x 3 candidates (about 10 minutes).
rem Start ComfyUI first (2_start_comfyui.bat). Then tell Claude, who looks at them before the full run.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines3_vocab_pilot.json %*
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines2_r4_pilot.json %*
pause
