@echo off
cd /d "%~dp0"
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_01.json --overwrite --only story_prologue_s1.jpg,story_prologue_s11.jpg,story_prologue_s15.jpg,story_25_s6.jpg,story_25_s9.jpg,story_25_s14.jpg,story_12_s4.jpg,story_12_s6.jpg,story_12_s18.jpg,story_dream2_s3.jpg,story_dream2_s7.jpg,story_dream2_s14.jpg,story_dream2_s18.jpg,story_1_s12.jpg
pause
