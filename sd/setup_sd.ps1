$ErrorActionPreference = 'Stop'
$Root  = 'D:\AI'
$Comfy = Join-Path $Root 'ComfyUI'
$Model = Join-Path $Comfy 'models\checkpoints\sdxl_lightning_8step.safetensors'
$ModelUrl = 'https://huggingface.co/ByteDance/SDXL-Lightning/resolve/main/sdxl_lightning_8step.safetensors'

function Step($t) { Write-Host ''; Write-Host "== $t ==" -ForegroundColor Cyan }
function Fail($t) { Write-Host $t -ForegroundColor Red; exit 1 }
function Check($what) { if ($LASTEXITCODE -ne 0) { Fail "$what 失败（退出码 $LASTEXITCODE）。把上面的报错截图发给 Claude。" } }

Step '1/6 检查电脑'
$ramGB = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB)
$freeGB = [math]::Round((Get-PSDrive D).Free / 1GB)
$gpu = (Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name) -join ', '
Write-Host "内存: $ramGB GB   D盘剩余: $freeGB GB   显卡: $gpu"
if ($freeGB -lt 20) { Fail 'D 盘剩余空间不足 20GB，请先清理。' }
if ($ramGB -lt 16) { Write-Host '提醒：内存小于 16GB，集成显卡跑 SDXL 可能会很慢甚至内存不足。' -ForegroundColor Yellow }

Step '2/6 检查 Python 和 Git'
$PyExe = $null; $PyArgs = @()
foreach ($v in @('3.12','3.11','3.13','3.10')) {
  try { & py "-$v" --version *> $null; if ($LASTEXITCODE -eq 0) { $PyExe = 'py'; $PyArgs = @("-$v"); break } } catch {}
}
if (-not $PyExe) {
  try { $ver = & python --version 2>&1; if ("$ver" -match 'Python 3\.(1[0-3])') { $PyExe = 'python' } } catch {}
}
if (-not $PyExe) { Fail '没有找到 Python 3.10-3.13。请到 python.org 安装 Python 3.12（安装时勾选 Add python.exe to PATH），然后重新运行。' }
Write-Host ("Python: " + (& $PyExe @PyArgs --version))
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Fail '没有找到 Git。请到 git-scm.com 安装 Git，然后重新运行。' }

Step '3/6 下载 ComfyUI 到 D:\AI\ComfyUI'
New-Item -ItemType Directory -Force -Path $Root | Out-Null
if (-not (Test-Path (Join-Path $Comfy 'main.py'))) {
  git clone https://github.com/comfyanonymous/ComfyUI $Comfy; Check 'git clone'
} else { Write-Host '已存在，跳过。' }

Step '4/6 创建 Python 环境并安装 Intel 显卡版 PyTorch（约 2-3GB，需要几分钟）'
$VPy = Join-Path $Comfy 'venv\Scripts\python.exe'
if (-not (Test-Path $VPy)) { & $PyExe @PyArgs -m venv (Join-Path $Comfy 'venv'); Check '创建 venv' }
& $VPy -m pip install --upgrade pip; Check 'pip 升级'
& $VPy -m pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/xpu; Check '安装 PyTorch XPU'
& $VPy -m pip install -r (Join-Path $Comfy 'requirements.txt'); Check '安装 ComfyUI 依赖'
& $VPy -m pip install pillow; Check '安装 Pillow'

Step '5/6 检查显卡能否被 PyTorch 使用'
& $VPy -c "import torch; ok=torch.xpu.is_available(); print('PyTorch', torch.__version__, '| Intel GPU 可用:', ok); print(torch.xpu.get_device_name(0) if ok else '未检测到 Intel GPU')"
Check '显卡检测'

Step '6/6 下载模型 SDXL-Lightning 8-step（约 6.5GB，可断点续传）'
if (-not (Test-Path $Model) -or (Get-Item $Model).Length -lt 6GB) {
  curl.exe -L -C - --retry 5 -o $Model $ModelUrl; Check '模型下载'
} else { Write-Host '模型已存在，跳过。' }

Write-Host ''
Write-Host '安装完成！下一步：双击 2_start_comfyui.bat 启动，再双击 3_generate.bat 批量出图。' -ForegroundColor Green
