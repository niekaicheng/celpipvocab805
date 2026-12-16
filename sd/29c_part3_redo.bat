@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Part 3 redo (2026-12-16). Start ComfyUI first (2_start_comfyui.bat). Resumes if stopped.
rem 1) 11 word pictures redrawn with new scenes and seeds (old ones are in ..\_to_delete\old_word_pictures)
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines3_vocab_redo.json %*
rem 2) 23 story pictures that had no good candidate, new shots x 3 candidates (j, k, l) -> ..\image2\_cand\
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines2_r5.json %*
rem Afterwards: tell Claude, who picks and applies; then run 18_compress_for_site.bat.
pause
