@echo off
cd /d "%~dp0"
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_02.json --overwrite --only story_28_s1.jpg,story_15_s1.jpg,story_13_s4.jpg,story_14_s4.jpg,story_14_s7.jpg,story_10_s8.jpg,story_26_s4.jpg,story_26_s9.jpg,story_22_s16.jpg
pause
