@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem Usage: 10_gemini_redraw.bat obsolescence,inference   (no words = all 683 new words)
rem Gemini rewrites the prompts, then ComfyUI redraws only those pictures in ..\image2\vocab.
rem Old pictures are copied to ..\image2\vocab_before_gemini first. ..\images is never touched.
if "%GEMINI_API_KEY%"=="" set /p GEMINI_API_KEY=Paste your Gemini API key: 
D:\AI\ComfyUI\venv\Scripts\python.exe gemini_refine_prompts.py %* || goto end
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_v3_vocab_gemini.json --out image2 --overwrite
:end
pause
