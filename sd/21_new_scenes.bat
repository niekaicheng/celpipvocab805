@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem 8 new story pictures for the scenes added to the story (the standing readings, the Saltgrass letters, the land registry, the six pieces).
rem Draws 3 candidates each (24) into ..\image2\_cand\ ; nothing on the site changes until one of each is picked.
rem Start ComfyUI first (2_start_comfyui.bat). Resumes if stopped.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_v3_new_scenes.json %*
pause
