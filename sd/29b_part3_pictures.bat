@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Part 3 pictures (2026-12-15). Start ComfyUI first (2_start_comfyui.bat). Resumes if stopped; pilot pictures are not drawn again.
rem 1) 311 word pictures (260 new words of Clear/Tide Part 3 + 51 Tidelight daily words) -> ..\image2\vocab\x_<word>.jpg
rem    The word cards show each picture as soon as it exists.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines3_vocab.json %*
rem 2) 210 story pictures x 3 candidates (g, h, i) for Clear ch. 15-18 and Tide ch. 29-35 -> ..\image2\_cand\
rem    Nothing in the stories changes until Claude picks and applies. About 4 hours in all.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines2_r4.json %*
rem Afterwards: tell Claude; after the picks are applied, run 18_compress_for_site.bat.
pause
