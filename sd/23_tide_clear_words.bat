@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Word pictures for the 495 new words of Tide Harbour and Clear Harbour (one clear everyday scene per word) -> ..\image2\vocab\x_<word>.jpg
rem Start ComfyUI first (2_start_comfyui.bat). Resumes if stopped. Redraw one: 23_tide_clear_words.bat --only vocab/x_tumor.jpg --redo
rem Afterwards run 18_compress_for_site.bat. The word cards show each picture as soon as it exists.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_lines_vocab.json %*
pause
