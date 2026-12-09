@echo off
cd /d "%~dp0"
rem v3 only: saves into ..\image2, skips files that already exist, never touches ..\images (original version)
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_v3_story.json --out image2
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_v3_vocab_new.json --out image2
pause
