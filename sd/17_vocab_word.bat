@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Pictures for the 683 new words drawn from the word itself (one clear everyday scene per word) -> ..\image2\vocab\x_<word>.jpg
rem Resumes if stopped. The earlier story-based pictures are copied to ..\image2\_story_textonly\vocab first. The 805 original word pictures are not touched.
D:\AI\ComfyUI\venv\Scripts\python.exe batch_plate.py --prompts prompts_v3_vocab_word.json %*
pause
