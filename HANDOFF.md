# Maple Harbour 项目交接文档（给下一位 AI 助手）

> 写于 2026-12-10。项目文件夹：`D:\games\celpipvocab805`（git 仓库 `niekaicheng/celpipvocab805`，用 GitHub Pages 发布）。
> 读完本文件，再读 `characters.md`、`tide_outline.md`、`clear_outline.md`，就能接手。

---

## 0. 用户与目标

- 用户 Kane，在加拿大，备考 **CELPIP，目标 CLB 7（约等于 B2）**。
- 项目是一个**记忆宫殿式英文故事**：把用户不认识的词织进一个连续的故事里，配图、双语对照、点词朗读，再加 Known / Not yet 标记。
- 故事最初围绕 29 篇 CELPIP 阅读文章（P1–P29）写成。现在有 **三条平行时间线**，难度向下兼容。

## 1. 必须遵守的偏好和禁忌

1. **和用户交流用中文；所有网页界面用英文。**
2. **禁用词：** 不要说"排列"（站读不叫系统排列），不要写"毁堤淹田"或 "broke the dykes"。说法统一用：站读 / standing reading、防洪墙 floodwall、决口 breach、二期 Phase Two。
3. **潮光线（主故事）是用户已经记熟的文本：只加不改。** 不改情节，不删句子，除非用户明确要求。
4. **难度向下兼容：** 晴港线 ≤B1，潮港线 ≤B2，潮光线不限。每章写完必须跑分级检查，超过本级的词数为 0（世界固定用词和目标词除外）。
5. **目标词：** 每个词至少出现在 2–3 个不同章节（先出场，后面再复习）。
6. **双语：** 每句英文都配一句自然的中文。
7. **配图风格：** 用户喜欢之前那种绘画风，人物要画得精致；**不要卡通风**（用户说过丑）。避免同一个人在一张图里出现两次。
8. **git：** author / committer 都是 `niekaicheng <niekaicheng@sohu.com>`。用户说"提交"才提交。用户自己执行 `git push origin main`。
9. **删除：** 用户电脑上的文件不要直接删，移到 `_to_delete/`，由用户自己删。
10. 用户偏好**自成一体的 Markdown 文件**作为学习和参考资料。

## 2. 故事世界（三条时间线）

| | 潮光线 Tidelight（主故事） | 潮港线 Tide Harbour | 晴港线 Clear Harbour |
|---|---|---|---|
| 页面 | `index.html`（32 章 + 序章、梦、尾声） | `tide.html`（序章 + 12 章） | `clear.html`（序章 + 10 章） |
| 难度 | 不限 | **≤B2（CLB 7 主线）** | **≤B1** |
| 梦里的男孩 | 跳进河里 | 停在河中央 | 掉头骑回家 |
| 1998 年 Martin | 投了让引擎扩张的一票（换取一座医院，钱不见了） | 收下了船，投了赞成 | **拒绝收买，当众说出来**，引擎以一票之差被否决 |
| 雾 / 塔楼 | 有 | 有（城市改造到一半） | 没有：天很晴，海湾自己发光 |
| 防洪墙 | 便宜的混凝土墙在二期码头路段决口；之后建成泥草墙 | 绿色泥草墙赶在风暴前建成，没有决口 | 老盐沼从没被填过，它本身就是墙 |
| Martin 的两颗骰子 | 没掷过，被潮港线带暗 | 两颗都用掉了（Okafor 那一票、Martin 自己） | 一直亮着，从没用过 |
| Frank | 已去世 | 已去世 | **还活着** |
| 结局 | 苦涩：看穿了 Hale，却改变不了 | 好，但有代价 | 安静、完整，但穷 |

**核心规则：**
- **站读（Cho 的方法）：** 不给剧本，让人站在某个位置（山、海、墙、巨兽……）上去感觉。Maya 代表天上的巨兽开口，每次只说一句话。六句话就是六块拼图，三条线都有，顺序不同。
  1. Under the brightest house, the water meets itself.
  2. One cup and three mouths, the sea's, ours and those not yet born…
  3. The one who leaves the room still holds the rope.
  4. A gate left open is also a plan.
  5. What is bought wet is sold dry.
  6. Build it anyway; the sea does not read the deeds.
- **双向感知，不联动：** 站读不受时间限制，能看到别的线的任何时刻，但改不了别的线。
  - 潮港线看到潮光线的陷阱（风暴夜决口、收购信）。
  - 潮光线看到潮港线的出路（撑住的绿墙）。
  - 晴港线看到"如果 Martin 答应了"会怎样，并把源头（Frank 的笔记本）"送"过去。
- **骰子：** 两条线共用同一对潮石骰子（量子纠缠的比喻）。涨潮时掷一颗，能让一个人在做决定的那一刻重新选一次。只能改人的选择，改不了海和过去。用掉一颗就暗一颗。
- **已经埋好的跨线伏笔：**
  - 潮光线第 24 章：Leo 左边的冷风，以及滚过地板的绿光，对应潮港线第 8 章掷第一颗骰子。
  - 潮光线里 Martin 的骰子停转一秒，对应潮港线第 11 章掷第二颗。
  - 潮光线第 23 章：Eleanor 把装着 Frank 笔记本的箱子搬上阁楼（"You keep a log; read this."），对应晴港线第 8 章 Maya 把源头送过去。
  - 潮光线第 27 章：Leo 说泥草墙的主意来自站读里瞥见的另一座城。
  - 潮光线第 32 章：Maya 看见另一座城的墙撑住了："each city saw what the other one needed."

**潮光线章节 id 和标题：** prologue=序章 | p25=1 The Villa Between Hill and Sea | p2=2 The Scarlet Gala | p7=3 | downhill=4 | p12=5 | dream2=梦二 | p1=6 | p28=7 | p15=8 | p26=9 | p14=10 | p10=11 | p13=12 | p29=13 | p22=14 | p21=15 | p17=16 | memory3=回忆三 | p4=17 | p24=18 | p27=19 | p6=20 | p16=21 | dark=22 The Towers Go Dark | vote=23 The 1998 Vote | p20=24 The Shrine Beneath the Castle | p18=25 | p5=26 Take a Third | p8=27 A Wall of Mud and Grass | p19=28 | p9=29 | p11=30 The Auction | p23=31 | bridge=32 The Bridge of Tides | epilogue=尾声

人物设定见 `index.html` 里的 BIBLE（Story Bible 面板），以及新的 **`characters.md`**（人物深度草案，**用户还没确认**）。

## 3. 文件结构

**网页（仓库根目录）：**
- `index.html`：潮光线主页面。数据都内嵌在页面里：
  - `const PASSAGES`：章节数组，字段有 id, tab, title, paragraphs, zhs, vocab[{word, meaning, ex, vimg}], shots, shotImg …
  - `ZH_VOCAB`
  - `const BIBLE`：world, chars, parts, theme, dreams, clues, en, titles_en, images。注意 `BIBLE.images.world` 的长度必须和 `BIBLE.world` 一致，否则世界观面板会崩。
- `vocab_index.html`：词汇总览，Known / Not yet 标记、点读。
- `tide.html`、`clear.html`：两条新线的阅读页。数据是 `const D = {ch, m, all}`，由 `_source/tide|clear/build_*.py` 生成，不要手改。
- `timelines_pilot.html`：三线对比试点页。**已过时**（里面的晴港线还是旧设定），待更新或删除。
- `word_check.html`：用户的筛词页（git 未跟踪）。分组为 story / b2 / b1 / nawl / a，按键 1 know、2 don't know。
- **localStorage 键：**
  - 主页面：`v3_celpip_reading_mastered_v1`、`v3_celpip_reading_unknown_v1`（键格式 `${p.id}:${word}`），其余是 `v3_maple_*`。
  - `tide.html`：`tide_marks_v1`；`clear.html`：`clear_marks_v1`（两条新线的标记跟主页面不互通）。
  - `word_check.html`：`v3_wordcheck_v1`。
- `image2/`：网站用的压缩图（`story_{章节id}_s{N}.jpg`；N ≥ 100 是新加的镜头）。`image2/_cand/` 是候选图，已 gitignore。
- `sd/`：本地 ComfyUI 配图流水线。
  - 先运行 `2_start_comfyui.bat`（服务在 127.0.0.1:8188）。
  - 用 `batch_plate.py --prompts X.json` 出图，结果写到 `X_done.json`。
  - `18_compress_for_site.bat` 负责压缩（有 60 秒修改时间规则，复制候选图时要保留时间戳）。
  - `storyboard_data.js` 是故事板数据：每章的 en/zh 句子列表，加上 shots[{k: 句子位置, f: 图片号}]。
- 文档：
  - `tide_outline.md`：潮港线大纲，含站读梳理表。
  - `clear_outline.md`：晴港线大纲。
  - `tide_harbour.md`、`clear_harbour.md`：两条新线的全文，中英对照。
  - `characters.md`：人物小传草案。

**`_source/`（本次交接新增，全部源码和数据）：**
- `story/`：潮光线源文本和构建脚本。
  - `ch/*.txt`：每章一个文件。每行格式是 `[N] English sentence || 中文`。`[N]` 是镜头图片号，没写 [N] 的行属于上一个镜头；`##` 单独一行表示分段。
  - `build.py`：检查每章的生词是否都在、镜头是否有效。
  - `assemble.py`：生成 `passages_new.json`。
  - `wall_page.py <旧的passages.json>`：把新的 PASSAGES 写进 `v3_out.html`（需要 node 做语法校验），按句子位置重映射 ZH_VOCAB 和 `vidx_data.json`，再用 `vidx_template.html` 重建 `vocab_index_out.html`。
  - `split.py`：分句工具。
- `levels/`：分级工具。
  - `lvl.py` 的 `lvl(word)` 返回级别：'1' = NGSL 前 1000（A1–A2）；'2' = 前 2809（B1）；'3' = NGSL-GR 前 5050，或 wordfreq zipf ≥ 4.2（B2）；'N' = NAWL 学术词；'4' = zipf 3.5–4.2（C1）；'5' = C2+。
  - 词表在 `levels/dl/`（NGSL、NGSL-GR、NAWL，均为 CC BY-SA）。
- `tide/`、`clear/`：两条新线的源码。
  - `ch/cNN.py`：每章一个文件，`T = (英文标题, 中文标题, 月份)`，`S = [(en, zh), …, "##", …]`。
  - `plan.json`：每章的新词（new）和复习词（rev）。
  - `chk.py`：分级检查，输出 `chk.json`。
  - `meanings.py`：生词的中文释义。
  - `build_tide.py` / `build_clear.py`：用 `*_tpl.html` 模板生成阅读页。
- `pilot/`：试点相关脚本。
- `wordlists/`：
  - `b2_dontknow_all_319.txt`：用户筛出的全部 B2 生词。
  - `b2_new_238_for_tide_part2.json`：旧版（238 词），已被 `dontknow_latest_544.json` 取代。
  - `dontknow_latest_544.txt/.json`：最新、最完整的生词表。
  - `tide_part1_plan.json`、`clear_plan.json`。
- `tmp/`：`wall_page.py` 的临时目录。

> 脚本里的路径已经改成 `D:/games/celpipvocab805/_source/...`。`story/` 下的脚本也用相对路径，**运行前先 cd 到对应目录**。
> 依赖：Python 3、`spacy` + `en_core_web_sm`、`wordfreq`、node。检查网页可以选用 playwright。
> spaCy 会把 "wed" 拆成 "we'd"，所以 clear 的脚本里加了 `nlp.tokenizer.add_special_case('wed', …)`。

## 4. 常用操作

**A. 给潮光线加句子（只加不改）：**
1. 在 `_source/story/ch/<id>.txt` 的目标行后面插一行 `English || 中文`（可参考 `tl_edit.py` 的写法）。
2. 先备份 `passages_new.json`，比如复制成 `passages_before_X.json`。
3. 运行 `python assemble.py`，然后 `python wall_page.py passages_before_X.json`。
4. 更新 `storyboard_data.js`：被改章节的 en/zh 重新生成，shots 里每个 k 按 `passages_new.json` 中 `shotImg` 到 `shots` 的对应关系重新映射（f 不变）。
5. 把 `v3_out.html` 复制为 `index.html`，`vocab_index_out.html` 复制为 `vocab_index.html`。
6. 在浏览器里打开检查：没有 JS 报错，章节能正常切换。

**B. 写或改潮港线、晴港线：**
1. 改 `ch/cNN.py`。
2. 运行 `python chk.py`。每章必须满足 targets x/x（目标词全部出现），以及 ABOVE B2（或 ABOVE B1）{}（没有超级的词）。
3. 世界固定用词写在 `chk.py` 的 `WORLD` 里（tide：fog tide dice attic marsh；clear 另外还有 bay glow sailor notebook mud），专有名词或误判的词写在 `OKW` 里。
4. 运行 `python build_*.py` 生成页面。
5. 用页面里的 `D` 数据重新生成 `*_harbour.md` 全文（目标词加粗，每章末尾列出新词和复习词）。
6. 超级词怎么处理：换成更简单的说法，不要硬加白名单。

## 5. 当前状态与待办（按优先级）

1. **人物深度（用户最新的想法）：** 用户觉得只有 Elena 比较立体，希望每个人都有旧伤或缺陷、挣扎、对环境的适应或抗拒、成长或拒绝成长。
   - 草案是 `characters.md`，里面新编了 Eleanor 的儿子溺亡、"我"的寄养经历、Nora 的错误报道、Cho 童年当翻译等。**必须先让用户确认或修改。**
   - 确认之后：潮光线每个主角在关键章加 3–5 句回忆（只加不改）；潮港线和晴港线可以改得多一些；晴港线补 Hale 儿子的动机（替家族洗刷污名）。
2. **潮港线第二部：** 接在风暴之后，大约 12 章，用 `wordlists/dontknow_latest_544.json` 里 b2 组的 **313 个未用词**（取代旧的 238 词文件），用户已同意写第二部。
   - 建议的主线：Hale 受审 / 补选（政治、法律词）；雾引起的一场怪病（chromosome、antibody、outbreak 等医学词）；人物成长（dignity、impulse、restraint、dilemma 等心理词）。
   - 先写大纲给用户确认，再逐章写。每章约 20 个新词，复习安排参考第一部（隔 2 章、隔 4 章各复习一次）。
3. **潮港线第 2 章有一处要修正：** 写成了 "Marco, her partner"，但在 BIBLE 里 **Marco 是 Elena 的弟弟、公司 CEO**（Nora 是她最老的朋友）。改成 "her younger brother Marco, the company's boss"。另外，BIBLE 里 Elena 的前夫是 Julian Hale，这一点在潮港线还没用上，可以放进第二部。
4. `timelines_pilot.html` 已过时：用三条线的新第 1 章更新它，或者问用户是否删掉。
5. **git：** 这次的改动都还没提交（`index.html`、`vocab_index.html`、`sd/storyboard_data.js`，以及新文件 tide/clear 两个页面、各个 md 文件、`characters.md`、`_source/`）。等用户说"提交"再提交。`word_check.html` 要不要提交，先问用户。
6. **之前提过、用户还没答复的事：**
   - 重画 5 张不够好的图（两张站读图里 Maya 的轮椅重复了，还有 p12_s34、p8_s27、p17_s49）。
   - 在主页面加一个指向 `word_check.html` 的链接。
   - 把"故事里的难词"那 51 个 C1 以上的词（maglev、hologram、boardwalk 等）加进潮光线的生词本，在原章节里高亮，标成 Not yet。
   - 让三个页面的 Known / Not yet 标记互通。
7. **用户筛词进度（2026-12-10 晚，B1、B2 已全部筛完）：** 共 544 个 Don't know，原文在 `_source/wordlists/dontknow_latest_544.txt`，分组数据在 `dontknow_latest_544.json`（每组都有 all 和 unused 两个列表，unused 指还没写进任何一条线的词）。
   - 故事难词 51 个（C1 以上，属于潮光线，全部未用）。
   - B2 394 个：81 个已用在潮港线第一部，**313 个未用**。这 313 个取代了之前的 238，作为潮港线第二部的词池。
   - B1 79 个：13 个已用（10 个在晴港线），**66 个未用**。可以补进晴港线（新增章节，或加进现有章节的复习），也可以放进潮港线第二部，因为 B2 线向下兼容 B1。
   - 学术词 19 个，17 个未用（coefficient、neuron、regression、mutation 等，偏学术，可放进 Patel 和怪病那条故事线）。
   - A1–A2：1 个（quadrillion，已用）。
   - 注意：313 个 B2 词如果全放进第二部，按每章约 20 个新词算，大约要 15–16 章。可以和用户商量分成第二部、第三部，或者把一部分政治、学术味很重的词放到最后。

---

## 6. 2026-12-13 更新（Claude）

- **潮港线第二部**写完：第 13–28 章，313 个 B2 + 17 个学术词全部用上（每词两次）。**晴港线第二部**：第 11–14 章，66 个 B1 词。全部章节分级检查通过（潮港 ≤B2，晴港 ≤B1）。
- **新规则（用户要求）：** 潮港线、晴港线里的人只能通过**站读**看到别的城，平时不知道其他故事线的存在。旧章节里不在站读中的跨线描写已改掉（潮港第 1、7、11、12 章和序章，晴港第 1、3、10 章）。梦里的“另外两个男孩”意象保留。
- **新人物/改名：** 潮港线第二部的诊所医生是 Rose（对应潮光线里 Daniel 的姐姐），实验室科学家是 Patel 博士（与潮光线一致）。新角色：律师 Adebayo、临时议员 Abara 太太、电台评论员 Grant Voss、Amos 兄弟、渔民 Ben、男孩 Finn、流亡富商 Varga、受托人 Kell。晴港线新角色：Santos 一家。
- 潮港第 2 章 "Marco, her partner" 已改为 Elena 的弟弟、公司老板。
- **页面：** `tide.html`、`clear.html` 现在用 index.html 的外壳生成（同样的样式和功能：朗读、图片视图、词卡标签、Story Bible、地图、Journey、Clue book、导出），另有 `tide_vocab.html`、`clear_vocab.html` 词汇总览。生成脚本在 `_source/lines/`（见其 README）。Journey 的章节锁在这两页默认关闭。旧页面里的 Known/Not yet 标记会在第一次打开新页面时自动迁移。
- 旧页面和旧全文备份在 `_to_delete/`。
- **配图（2026-12-13）：** `sd/prompts_lines.json`（215 张：潮港线 153 张、晴港线 62 张），运行 `sd/22_tide_clear.bat` 生成到 `image2/story_t{章}_s{句}.jpg`、`story_c{章}_s{句}.jpg`。镜头表在 `_source/lines/shots_tide.txt`、`shots_clear.txt`（格式：章节|句号|镜头|地点底图|人物代码|画面），改完运行 `make_prompts.py` 重新生成提示词、`build_line.py` 重新生成页面。晴港线用"晴天小镇、无塔楼、无雾"的画风，不用潮光线的城市底图。
- **词卡配图：** `sd/prompts_lines_vocab.json`（495 个新词，每词一张日常场景图）→ `image2/vocab/x_<word>.jpg`，运行 `sd/23_tide_clear_words.bat`。场景描述在 `_source/lines/words1-3.txt`（词|画面）。晴港线里 165 个旧词直接用主故事已有的图。

## 7. 2026-12-15 更新（Claude）：第三部正文

- **晴港线第三部**：第 15–18 章（`_source/clear/ch/c15–c18.py`），76 个 B1 词（Day 41–43 + Day 51）。主线：跨洋邮轮想在海湾停靠，“我”第一次被收买；结局是不建新码头，大船走了，鳕鱼留下了。新角色：地区代表 Carla Benn、盐沼专家 Hanna Berg 博士、Santos 太太的儿子 Tiago。
- **潮港线第三部**：第 29–35 章（`_source/tide/ch/c29–c35.py`），184 个词（Day 44–50 + Day 52–55）。主线：招工、Hale 受审、北上航行、免费诊所、火柴厂、秋收节、初雪。新角色：Lily（Abara 太太的孙女）、Crestview Heights。站读只在第 35 章（Maya 看见晴港）。
- 词义一律按真题里的用法（contract=合同，pitch=推销，hydro=电费 …），释义写在各线 `meanings2.py`。
- 分级检查全部通过：晴港 ≤B1，潮港 ≤B2；每个新词至少两次（下一章复习，最后一章本章内两次）。`tide/chk.py` 的 ALIAS 加了 `'quo': 'status quo'`（多词目标）；OKW 加了 lily、crestview；`clear/chk.py` OKW 加了 eleanor。
- `build_line.py`：章节数改为 tide 36、clear 19（环境变量 `PART3=0` 可回到旧章数）；TOPIC_CH 加了新章节。`bible_tide.py` / `bible_clear.py` 加了新章节标题、人物、线索。
- 页面重新生成后，镜头列表按 image2 里实际存在的图过滤（同 `lines2_pick.py apply` 的规则），CELPIP 考频表合并了 `freq_story.json` 和 `vocabularyB1-B2/_tools/freq.json`。
- **还没做：** 新章节的故事插图和 260 个新词的词卡图（页面里暂时没有图）。
- 旧页面、旧全文、旧 plan/meanings/chk 备份在 `_to_delete/before_part3_text/`。
- 2026-12-15 晚：运行了 `_source/tmp/add_tidelight_targets.js`，把只出现在 Tidelight 正文里的 51 个每日词汇补标成 Tidelight 目标词（64 个词条，带 `extra: 'dailyNN'`，只改了 index.html 的 PASSAGES，没改正文）。**注意：** 这一步没有同步到 `_source/story/passages_new.json` 和 `vocab_index.html`；以后如果用 wall_page.py 重新生成 index.html，要重新跑一次这个脚本。备份：`_to_delete/index_before_add51.html`。index.html 的 CELPIP_FREQ 也换成了故事词表 + 每日词表的合并版（补上了 scarce）。
- **第三部配图（2026-12-15 准备好，未出图）：**
  - 故事插图：镜头表追加在 `_source/lines/shots_clear2.txt`、`shots_tide2.txt`（原文 `_source/lines/shots_part3.txt`），210 张，每张 3 个候选（g/h/i）。`make_prompts2.py` 新增角色代码 b(Carla Benn) h(Hanna Berg) t(Tiago) f(Leo 父亲) l(Lily) n(Finn 妹妹) o(Hale 的律师) u(法官) s(Crestview 发言人)，新地点 t_sea/t_fort/t_island/t_north_harbour/t_arctic（不画城市）、t_rink；第 4 轮可只出指定章节：`python make_prompts2.py <项目> 3 4 c15,...,t35` → `sd/prompts_lines2_r4.json`。
  - 词卡图：`_source/lines/words4.txt`（311 个：第三部 260 个 + Tidelight 补标的 51 个）→ `make_word_prompts3.py` → `sd/prompts_lines3_vocab.json` → `image2/vocab/x_<word>.jpg`（多词用下划线，如 x_status_quo.jpg；build_line.py 已同步）。index.html 里那 51 个词的词条已加 vimg。
  - 运行：`sd/29a_part3_pilot.bat`（试跑，8 个词 + 6 张插图）→ `sd/29b_part3_pictures.bat`（全部，约 4 小时）。之后用 `lines2_pick.py` 出联系表、挑图、apply，再 `18_compress_for_site.bat`。
  - 重新生成两条线页面：`~/work/rebuild.sh`（VM 里；含镜头过滤和考频表合并）。
- **每日词汇 Day 56–60（2026-12-15）：** 用户筛出的 189 个高/中频不会词里，有 88 个只在故事里、不在每日词汇；去重合并后 86 个，按主题分成 Day 56–60（态度评价 / 工作项目 / 法律政府 / 自然健康 / 城市房产）。源文件 `_tools/src/day56–60.js`，curriculum 和 freq.json 已加；词形改为原形的：designate、restore、erect、implement；fed 按考题改为 feds（联邦政府）。备份在 `_to_delete/before_day56/`。复习页面的出处已包含 Day 56–60。
- **Day 5–60 重新编号（2026-12-15，用户要求按学习优先顺序）：** Day 1–4 不动。排序：先按这一天里有几个“用户筛出的不会的高/中频词”（unknown189），再按考频。新旧对照（旧→新）：5→13 | 6→29 | 7→58 | 8→51 | 9→34 | 10→24 | 11→17 | 12→45 | 13→37 | 14→32 | 15→55 | 16→54 | 17→16 | 18→31 | 19→26 | 20→47 | 21→46 | 22→36 | 23→53 | 24→52 | 25→48 | 26→49 | 27→56 | 28→25 | 29→35 | 30→57 | 31→27 | 32→38 | 33→59 | 34→20 | 35→33 | 36→39 | 37→50 | 38→40 | 39→60 | 40→41 | 41→11 | 42→18 | 43→28 | 44→12 | 45→10 | 46→15 | 47→14 | 48→22 | 49→21 | 50→19 | 51→43 | 52→23 | 53→44 | 54→30 | 55→42 | 56→6 | 57→9 | 58→5 | 59→7 | 60→8。对照表在 `vocabularyB1-B2/_tools/reorder_map.json`，curriculum 里每天有 `uid`（原来的天数），`engine/day.js` 的学习进度键用 uid，所以旧进度不会丢。目录页分组改为：基础 Day 1–4 / 优先 1（Day 5–9）/ 优先 2（Day 10–41）/ 优先 3（Day 42–60）。旧文件备份在 `_to_delete/before_reorder/`。**注意：** 本文件和两份大纲里更早写的 “Day 41–55” 等都是旧编号。

## 2026-12-16 · 每日单词：近义词辨析 / 易混淆词 / 固定词组
- Day 1–60 全部 725 词的词卡在「相关词」下面多了三栏（每个英文词旁 🔊 可朗读）。
- 内容源文件：`vocabularyB1-B2/_tools/enrich/enrich_NN_NN.txt`（一行一词：`word|近义 w=中文=区别;…|易混 w=中文=区别;…|词组 phrase=中文;…`）。
- 合并：`python3 _tools/enrich/parse_enrich.py _tools/enrich.json _tools/enrich/enrich_*.txt` → `_tools/enrich.json`。
- 生成：Day 5–60 用 `node _tools/build.js`（自动带上）；Day 4 再跑 `node _tools/enrich_day4.js`；Day 1–3 旧页面跑 `python3 _tools/enrich_day1_3.py`（可重复运行）。
- 显示代码在 `engine/day.js`（extraHtml、window.sayText）；Day 1–3 页面里也插了同样的代码和 `WORD_EXTRA`。
- 新增 Day 时：先在 enrich txt 里写好这些词，再按上面顺序跑。改之前的备份在 `_to_delete/before_enrich/`。

## v4 重写（2026-12-16，未提交）

- Clear 第 11–18 章、Tide 第 13–30 章按 `clear_outline_v3.md` / `tide_outline_v4.md` 重写；第一部保留。Tide 现在共 31 章（t0–t30），原 t31–t35 删除。
- 草稿在 `_source/v4/{clear,tide}/ch/`，已复制进 `_source/{clear,tide}/ch/`。旧章节、旧 plan.json、旧 bible、旧 html/md、旧图片（537 张）都在 `_to_delete/before_v4_swap/`。
- 词汇分配：`_source/lines/alloc/`；每个词在 v4 章节里至少出现两次（复习块：`_source/v4/review_*.py`）。
- Bible 由 `_source/v4/patch_bibles.py` 生成（在 `_source/lines` 下 `PYTHONPATH=. python3 ../v4/patch_bibles.py`，只能对旧 bible 跑一次）。
- `build_line.py`：tide NCH=31；TOPIC_CH 更新；ACT 列表加了第五个；world 图片只用第一部的图。
- 新章节暂时没有配图（line_shots2.json 里已清掉）。下一步：为 c11–c18、t13–t30 出新的图片提示词和 bat。
- `make_md.py` 里的路径要用 `~/work/src/lines/build_line.py`，并加 `PYTHONPATH=src/lines`。
- Clear 第 17–18 章改为"我"走出来（`_source/v4/walkout.py`；改之前的版本在 `_to_delete/before_walkout/`）：第 18 章"我"看出今年的"山上来的人"就是自己，风暴后去城里读书；第四个梦改为"骑过那棵树"。
- v4 配图：`sd/30_v4_pictures.bat`（prompts_lines2_r7.json，277 张 x 3 候选 u/v/w）。分镜写在 `_source/v4/shots_*_v4.txt`，已并入 shots_*2.txt；lines2_picks.json 里新章节的旧选择已清掉（备份在 `_to_delete/before_v4_shots/`）。跑完后用 lines2_pick.py 出联系表、挑图、apply。
- **每日词汇 Day 61–68（2026-12-17）：** 来自 14 套真题统计的"答案常用词"（Day 61–63，评价/态度形容词、办事动词、副词）和"高频词组搭配"（Day 64–68：服务办事、日常口语、be+形容词+介词、动词+介词/名词、逻辑连接）。源文件 `_tools/src/day61–68.js`，近义/易混/词组在 `_tools/enrich/enrich_61_68.txt`；考频按 14 套（Set 1–11、2021、12、13）统计后写入 freq.json；curriculum 里 prio=5，目录新增"考题专项"分组，排在基础 Day 1–4 之后。分析报告见 `D:\games\celpip\apps\celpip-practice\docs\CELPIP_14套考点分析.md`。备份在 `_to_delete/before_day61/`。
