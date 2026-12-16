# CELPIP CLB 7 每日词汇 · 使用与维护说明

## 怎么用
打开 `index.html`（总目录），点任意一天进入学习。Day 1–3 是原来的页面，Day 4–40 用的是同一套引擎（Day 4 由 `_tools/convert_day4.js` 从原页面转换而来，原页面保留），版式和功能与 Day 1–3 一致：

- 词汇学习（四步精讲）
- 场景短文精读（全文带读、双语带读）
- 听力盲测
- 我的造句汇总
- 导出 MP4 / MP3

学习进度保存在浏览器里，每天单独记录。

## 文件结构
| 位置 | 内容 |
|---|---|
| `engine/day.js`、`engine/day.css` | **页面功能**（所有天共用）。由 Day 3 页面拆分而来，改功能只改这里 |
| `data/dayNN.js` | **每天的内容**：DAY_META、VOCAB_DATA、PASSAGE_TITLE、PASSAGE_TITLE_ZH、PASSAGE_DATA、READING_QUIZ |
| `dayNN.html` | 很短的外壳，只负责加载上面两部分 |
| `_tools/src/dayNN.js` | 内容的**编辑源文件**，格式更简洁，修改内容从这里改 |
| `_tools/curriculum.json` | 每天的主题和词表（排期） |
| `_tools/build.js` | 由源文件生成 `data/`、`dayNN.html` 和 `index.html` |
| `_tools/check.js` | 检查每个词是否出现在例句和短文里、题目答案是否有效 |

## 修改或新增一天
1. 编辑 `_tools/src/dayNN.js`。每个词包含这些字段：
   - word、pos、ipa、zh
   - def：英文释义
   - col：搭配
   - rel：相关词
   - tip：CELPIP 提示
   - ex、exZh：例句及中文
   - forms：特殊词形，可不填

   短文写在 passage.sentences 里，题目写在 questions 里。
2. 检查：`node _tools/check.js _tools/src/dayNN.js`
3. 生成：在本文件夹运行 `node _tools/build.js`

## 排期原则
- 先学完全部 B1（Day 1–6），再学 B2（Day 7 起）。
- B2 按场景排：政府 → 工作 → 经济 → 社区 → 教育 → 交通 → 情感 → 思维 → 行动 → 健康 → 自然 → 物品 → 补充词。
- 然后学第二层的科学词和学术词，最后是故事阅读词。
- 每天不超过 20 个词；544 个生词全部有排期。
