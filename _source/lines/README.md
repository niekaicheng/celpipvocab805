# lines/ · 潮港线、晴港线页面生成（2026-12-13）

- `build_line.py tide|clear`：用 index.html 作为外壳，换进本线的 PASSAGES / ZH_VOCAB / VOCAB_TAGS / BIBLE / 地图章节表，生成 `tide.html`、`clear.html`，以及各自的词汇总览 `tide_vocab.html`、`clear_vocab.html`。
- `bible_tide.py` / `bible_clear.py`：两条线自己的 Story Bible（主题、四幕、人物弧线、世界观、梦、伏笔）。
- `make_md.py tide|clear`：重新生成 `*_harbour.md` 全文。`outline2.py`：第二部大纲。
- `chk1.py tide 13`：检查单章（目标词是否齐全、超级词、中文【译文|词】标记）。
- 中文标记：新章节的中文里用 `【译文|word】` 标出目标词的对应译文，生成页面时去掉，用于中文高亮。
- `idx_vocab.json` / `idx_tags.json`：从 index.html 导出的释义、例句、配图、标签（晴港线的旧词直接复用）。
- 脚本里的路径是在 Linux 虚拟机里跑的（`~/mnt/celpipvocab805`、`~/work/src`），在 Windows 上运行前要改成 `D:/games/celpipvocab805/...`。

## 2026-12-13 更新
- 三个页面（index / tide / clear）顶部都有线路切换按钮（Tidelight · Tide Harbour B2 · Clear Harbour B1），当前页高亮。按钮写在 index.html 里，所以重新生成 tide/clear 时会自动带上。
- `map_lines.py`：两条线各自的城市地图（地点名、说明、章节、Journey 路线、脚印）、世界图、附图。`build_line.py` 生成页面时会调用它。晴港线的地图用 `clear_svg.py` 去掉塔楼、引擎和雾，换成农田、教堂和盐沼。
- Story Bible：潮港线新增 Okafor、Adebayo、Abara 太太、Grant Voss、Amos 兄弟、Ben、Finn、Varga、Kell，世界观加“唱歌病”“调查与仲裁庭”“小教堂与港口优先”；晴港线新增 Tom、Santos 太太，世界观加“县集市”“盐沼保护令”。世界观配图改用本线自己的图。
