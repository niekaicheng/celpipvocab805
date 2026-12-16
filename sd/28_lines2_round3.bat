@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Round 3 of the new Tide/Clear pictures (the way that worked in test 2): 545 pictures not picked yet x 3 candidates (g, h, i)
rem -> ..\image2\_cand\  About 6-7 hours; resumes if stopped. Nothing on the site changes until Claude picks and applies.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines2_r3.json %*
pause
