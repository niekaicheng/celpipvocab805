# 本地 Stable Diffusion 出图（Intel Arc 130T）

## 一次性安装

1. **先更新显卡驱动**：在 Lenovo Vantage 里更新，或者到 Intel 官网下载最新的 Arc & Iris Xe 显卡驱动。旧驱动是 Intel 显卡跑不起来最常见的原因。
2. **双击 `1_install.bat`**。它会：
   - 检查内存、D 盘空间、Python、Git
   - 把 ComfyUI 装到 `D:\AI\ComfyUI`
   - 安装 Intel 显卡版 PyTorch，并检测显卡能不能用
   - 下载 SDXL-Lightning 8-step 模型（约 6.5GB，中断了重新双击会接着下）

   第 5 步会显示 `Intel GPU 可用: True`。如果是 False，或任何一步报红字，截图发给 Claude。

## 每次出图

1. **双击 `2_start_comfyui.bat`**，等窗口里出现 `To see the GUI go to: http://127.0.0.1:8188`。这个窗口出图时要一直开着。
2. **双击 `3_generate.bat`**。它会读 `prompts_01.json`，逐张生成，存进上一级的 `images` 文件夹，文件名和页面对应。已经存在的图会自动跳过，所以随时可以关掉，下次接着跑。

## 不满意某一张

在本文件夹打开命令行，运行（换一个随机种子重画）：

```
D:\AI\ComfyUI\venv\Scripts\python.exe batch_generate.py prompts_01.json --only story_25_s17.jpg --new-seed
```

满意的种子会打印在窗口里，可以记下来。

## 说明

- 用的是 SDXL-Lightning，只需 8 步，最适合集成显卡。速度要实测，预计每张一到几分钟。
- 现在只靠文字描述保持人物一致，同一个人在不同图里可能会有差异。先跑一批看效果，再决定要不要加锁脸插件（IP-Adapter）。
- 如果报显存或内存不足，用记事本打开 `2_start_comfyui.bat`，在 `--port 8188` 后面加上 ` --lowvram`。
