@echo off
cd /d D:\AI\ComfyUI
if not exist venv\Scripts\python.exe (
  echo ComfyUI is not installed yet. Run 1_install.bat first.
  pause
  exit /b 1
)
rem Intel iGPU: allow large allocations, keep compiled kernels between runs
set UR_L0_ENABLE_RELAXED_ALLOCATION_LIMITS=1
set SYCL_CACHE_PERSISTENT=1
rem Low-memory mode for integrated graphics (shared system RAM)
venv\Scripts\python.exe main.py --listen 127.0.0.1 --port 8188 --lowvram --use-split-cross-attention
pause
