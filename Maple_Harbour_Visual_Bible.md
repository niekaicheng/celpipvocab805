# Maple Harbour：潮光之城 · 美术设定（Midjourney 版）

> 用途：为 29 章 + 4 段插曲生成风格统一、人物固定的配图。
> 画风：厚涂奇幻插画。工具：Midjourney V7。比例 16:9，与现有配图一致。
> 所有提示词用英文（Midjourney 对英文理解最好），中文是给你看的说明。

---

## 〇、使用流程

1. **先做风格锚图**：用下面的「全局画风」加一个简单场景（推荐潮汐桥夜景），挑一张最满意的，复制它的图片链接，以后每张图都加 `--sref <链接>`。
2. **再做人物定妆图**：每个主要人物单独生成一张（中性背景、正面半身），挑定后保存链接。画场景时用 `--oref <人物链接> --ow 100` 锁住长相。
3. **最后画场景**：提示词按顺序拼接：
   `[动作/构图] + [人物描述] + [地点描述] + [全局画风] + 参数`
4. **一张图只锁一个人**：`--oref` 一次只放一张参考图。两人以上的画面，用 `--oref` 锁主角，其他人靠文字描述（下面每个人物都有一句"短描述"，专门用于这种情况）。
5. **文件命名**：页面会优先读取 `images/story_{篇号}_s{句号}.jpg`，例如第 1 章（P25）第 3 句就是 `story_25_s3.jpg`。没有的句子会退回到整篇图 `passage_25.jpg`。

**通用参数**：`--ar 16:9 --v 7 --sref <风格锚图链接> --no text, letters, watermark, logo text`

> 文字类元素（招牌、横幅上的字）Midjourney 画不准，所以全部用 `--no text` 去掉，靠画面表达。

---

## 一、全局画风（每张图都加）

```
painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling
```

**色彩规则**

| 元素 | 颜色 | 用法 |
|---|---|---|
| 潮光 | 冷蓝白，发光 | 上城、光引擎、仪式、星潮兽 |
| 浊潮 | 灰蓝，雾状，微弱荧光 | 下城、洪水痕迹、结晶、受影响者的眼睛 |
| Harbour Crest | 绯红 | 徽章、标志、滴剂瓶、领带，全片唯一的高饱和红色 |
| 潮石 | 深墨绿，内部微光 | Martin 的骰子 |
| 人间烟火 | 暖琥珀色 | 姨妈家、门廊、嘉年华、拍卖会厨房 |

> 故事前半段冷色多、红色多；合的部分暖色逐渐变多，最后一章冷暖平衡。

---

## 二、世界观视觉规则

| 元素 | 固定描述（英文） | 说明 |
|---|---|---|
| **时代** | `contemporary Canadian coastal city with retro-futurist tidelight technology, cars and smartphones exist` | 现代城市，只有能源是奇幻的 |
| **潮光** | `tidelight, a soft blue-white glow rising from seawater and shining from inside glass` | 不是火、不是电光，是从内部透出来的光 |
| **光引擎** | `light engines: massive brass-and-glass turbines on the cliffs, glowing blue coils, steam` | 在 Crestview 山崖上 |
| **浊潮** | `the Murk: thin grey-blue fog hanging low over streets, faintly glowing waterlines on walls` | 永远贴着地面，往山下流 |
| **浊潮结晶** | `small jagged grey crystals glowing faintly blue` | 窃贼口袋、走私货 |
| **受浊潮影响的人** | `faint grey-blue glow in the eyes, tense posture` | 窃贼、抗议者、P26 主管 |
| **Harbour Crest 徽章** | `crimson crest: a stylized wave inside a shield, glowing crimson` | 不写字，只用图形 |
| **Halcyon 滴剂** | `small scarlet glass dropper bottle with a gold cap` | |
| **星潮兽** | `tide-wraiths: enormous translucent sky creatures shaped like manta rays and whales, long trailing ribbon fins, bodies made of starlight and blue light, drifting slowly` | 巨大、半透明、温和，不是怪物，不要牙齿 |

---

## 三、固定地点

每个地点一段英文描述，画场景时直接拼进提示词。

### 上城 Crestview
**L1 · Crestview 天际线**
```
Crestview on the hill: glass towers glowing blue-white from within, light engines on the cliffs, wealthy and cold, seen from the harbour at dusk
```
**L2 · Harbour Crest 大厦**
```
Harbour Crest tower: tallest glass tower in Crestview, crimson crest glowing at the top, sleek cold lobby with crimson accents
```
**L3 · 塔顶办公室**
```
Victor's office at the top of the tower: floor-to-ceiling windows over the whole city, a large brass telescope pointed down at the fog below, dark wood, crimson details
```
**L4 · Harbour Crest 设计部（P26）**
```
open-plan design floor in a glass tower, cold white light, rows of desks, tense workers, a manager's desk with a small scarlet dropper bottle
```

### 下城 Lower Harbour
**L5 · 码头与下城街道**
```
Lower Harbour: old brick warehouses, rusting cranes, narrow wet streets, grey-blue fog low on the ground, small warm windows, working-class waterfront
```
**L6 · 河湾与六号码头（P28）**
```
the old riverbend: abandoned brick warehouses with shattered windows, one collapsed warehouse (Pier Six), empty lots, river mist
```
**L7 · 全息宣传影像（P28）**
```
a huge glowing blue-white hologram rising from the fog above the riverbend, showing a beautiful future park and a giant floodwall, crowd watching below
```

### 中间地带
**L8 · Maple Street 与姨妈的别墅**
```
Maple Street halfway up the hill: a white two-storey wooden seaside villa with a wide terrace and porch, white tiles, sea view, autumn light, warm amber interior
```
**L9 · Tom 的石头小屋（P7）**
```
a small old stone cottage with a crooked chimney at the bottom of the street where the fog begins, swollen wooden door, damp cellar, a faint glowing blue waterline on the plaster walls
```
**L10 · Oakridge 与漆黑的主干道（P12, P17）**
```
Oakridge: old houses along a long sloping road, broken streetlights, one dark stretch of road with a pothole, volunteers with flashlights, night
```

### 公共机构
**L11 · 市政厅大厅（P1）**
```
city hall hearing chamber: tall old hall, tidelight lamps humming overhead, long council table, packed public gallery
```
**L12 · 法庭（P6）**
```
wood-panelled courtroom, high windows, judge's bench, witness stand, crowded public gallery
```
**L13 · 潮汐桥（P27、序章、尾声）**
```
the Bridge of Tides: an old stone-and-iron bridge between the glowing upper city and the foggy lower city, a fast loud river below, sunset
```

### 商业区
**L14 · Bayline 工程公司（P2, P3, P14, P10）**
```
Bayline Engineering: an office inside an old shipyard building, exposed brick, tall industrial windows, drafting tables, engineering drawings, warm practical light
```
**L15 · Grace 的商店与广场（P13）**
```
a small family store full of affordable goods on a town square, warm light, across the square a giant cold modern chain store with crimson accents
```
**L16 · Harbour Ledger 报社（P29）**
```
a tiny newspaper office in two rooms above a laundromat, piles of paper, an old desk covered in glossy scarlet advertisements
```

### 大学山
**L17 · 文学院（P22）**
```
old stone university faculty building, wood-panelled meeting room, students crowding in, autumn trees outside
```
**L18 · Patel 的实验室（P21）**
```
physics lab: wires, coffee cups, a brass-and-glass sensor with spinning coils, monitors showing looping blue tracks across a night sky map
```
**L19 · 大学医院（P17, P4）**
```
quiet hospital ward, soft daylight, a bed by the window, get-well tea on the table
```
**L20 · 体育馆（P24）**
```
indoor arena for wheelchair basketball, bright court lights, cheering crowd, scoreboard without readable text
```

### 城堡与城外
**L21 · Ashcombe 城堡（P20, P9, P11, P23）**
```
a medieval-style castle on a limestone ridge above the city, grey stone, courtyard, east wing
```
**L22 · 城堡下的潮之神龛（P20）**
```
an ancient underground shrine beneath the castle: carved stone, a small tomb, silver coins, faint blue tide lines converging in the floor, an old engraved inscription
```
**L23 · 北方森林与湖（P18, P5）**
```
northern Canadian forest: tall spruce, ferns, a calm lake with a loon, campfire at dusk, no city glow
```
**L24 · 海岸保护区（P8）**
```
wild northern coastline: salt marsh and dunes absorbing storm waves, a small log cabin, an old abbey across a bay, ferry
```
**L25 · 地中海海岸（P19）**
```
a sunny Mediterranean coast: research yacht, clear water over a reef glowing softly with clean tidelight, rocky mountain summit above the sea
```

### 梦境（插曲）
**D1 · 梦里的河**
```
dreamlike scene, a wide rushing river glowing faintly with light, a young man with a bicycle on the near bank, soft surreal mist
```
**D2 · 梦里的学校**
```
dreamlike night classroom by a window, then a school garden under a huge starry sky, surreal and slightly absurd
```
**D3 · 北戴河夜市（记忆）**
```
a 1990s Chinese seaside night market in summer, warm string lights, stalls selling toys and a small telescope, nostalgic soft focus
```

---

## 四、固定人物

每个人物给两段：**定妆描述**（做定妆图用，详细）和**短描述**（多人场景里，非 `--oref` 的人物用这一句）。

### 主角

**我（叙述者）**
- 中年华人男性，约 45 岁，新移民，安静、爱观察。
- 定妆：
```
character portrait of a Chinese man in his mid-40s, slim build, short black hair with grey at the temples, dark rectangular glasses, calm observant expression, navy waterproof jacket over a grey knit sweater, canvas messenger bag, neutral grey background, waist-up, front view
```
- 短描述：`a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket`
- 固定：眼镜从不摘（第 28 章摘眼镜除外）；构图上常放在画面边缘，作为旁观者。

**Eleanor 姨妈**
- 约 70 岁，在草原农场生活四十年，结实、爽朗。
- 定妆：
```
character portrait of a sturdy Canadian woman around 70, short silver hair, sun-weathered face, warm laugh lines, faded denim shirt under a cream cardigan, neutral background, waist-up
```
- 短描述：`a sturdy silver-haired woman in her 70s in a denim shirt and cream cardigan`

**Martin Brooks**
- 约 75 岁，退休海军上将，高大挺拔，带着愧疚做好事。
- 定妆：
```
character portrait of a tall upright man around 75, close-cropped white hair, neatly trimmed white beard, deep-set grey eyes, navy wool peacoat, grey scarf, holding a pair of dark green stone dice with a faint inner glow, neutral background, waist-up
```
- 短描述：`a tall white-haired man in his 70s with a trimmed white beard and a navy peacoat`
- 固定道具：潮石骰子永远在他手里或口袋里。

### Maple Street 的邻居

**Walter Hollis**
```
character portrait of a small frail man around 80, bald with a white fringe of hair, round wire glasses, tweed waistcoat over a white shirt, ink stains on his fingers, holding a battered iron box, neutral background
```
短描述：`a frail 80-year-old man with round glasses and a tweed waistcoat`

**Tom Reilly**
```
character portrait of a broad-shouldered man around 50, reddish-brown beard, flat cap, rolled-up sleeves, canteen apron, tired but kind face, neutral background
```
短描述：`a burly bearded man in a flat cap and apron`

### 商业区

**Elena Ruiz**
```
character portrait of a Latina woman around 40, dark wavy shoulder-length hair tied back, sharp focused eyes, charcoal blazer over a black turtleneck, practical boots, confident posture, neutral background
```
短描述：`a focused Latina woman in her 40s in a charcoal blazer and black turtleneck`

**Grace Lim**
```
character portrait of a Malaysian-Chinese Canadian woman around 50, short black bob, reading glasses on a beaded chain, olive cardigan, shrewd friendly smile, neutral background
```
短描述：`a shrewd 50-year-old shopkeeper with a short bob and glasses on a chain`

**Leo Marsh**
```
character portrait of a thin young man around 28, messy light brown hair, tired eyes, oversized grey hoodie, sketchbook under his arm, pencil behind his ear, neutral background
```
短描述：`a thin young designer in a grey hoodie with a sketchbook`

**Nora Webb**
```
character portrait of a Black Canadian woman around 45, natural curly hair pulled back, sharp skeptical eyes, worn tan trench coat, notebook in hand, pencil behind her ear, neutral background
```
短描述：`a skeptical Black woman in her 40s in a tan trench coat with a notebook`

### 大学山

**Professor Cho**
```
character portrait of a Korean-Canadian woman around 55, silver-streaked black bob, round tortoiseshell glasses, dark green scarf, calm steady expression, neutral background
```
短描述：`a calm Korean-Canadian professor in her 50s with a silver-streaked bob and round glasses`

**Dr. Patel**
```
character portrait of an Indian-Canadian woman around 40, long black braid, safety goggles pushed up on her head, white lab coat over a mustard sweater, curious bright eyes, holding a brass-and-glass sensor, neutral background
```
短描述：`an Indian-Canadian scientist with a long braid, lab coat and goggles on her head`

### 对立的双城

**Daniel**
- 下城长大，爬到上城。前期西装笔挺，摔伤后穿连帽衫、手腕打石膏。
```
character portrait of a man around 30, light brown skin, short dark hair, sharp tailored dark suit with a small crimson crest pin, guarded tired eyes, neutral background
```
- 康复后版本（P17 之后）：把西装换成 `grey hoodie, white cast on his right wrist`
- 短描述：`a guarded 30-year-old man with short dark hair` + 西装或连帽衫

**Maya**
- 下城长大，轮椅篮球运动员，有潮视。
```
character portrait of an athletic woman around 29, dark hair with a short undercut, strong arms, team jersey number 7, sitting in a sports wheelchair with angled wheels, fierce focused eyes with a faint blue gleam, neutral background
```
- 短描述：`an athletic woman with an undercut in a sports wheelchair`
- 固定：轮椅是她的一部分，画面里要好好画出来，不要让它变形。

**Rose**（Daniel 的姐姐）
短描述：`a pregnant woman in her mid-30s with short dark hair, holding a thermos of tea`

### 反派与配角

**Victor Ashcombe**
```
character portrait of a slim man around 60, silver hair swept back, pale skin, soft charming smile, cold eyes, long black coat with a glowing crimson crest pin on the lapel, black leather gloves, neutral background
```
短描述：`a slim silver-haired man in a black coat with a glowing crimson pin`

**市长 Gerald Pike**：`a heavy-set mayor in his 60s in a grey suit, evasive expression`

**万圣节窃贼 / NexaLink 学徒**：`a wiry young man in a dark hoodie, eyes glowing faintly grey-blue`（P19 出庭时眼睛不发光，穿不合身的西装）

**下城女歌手（P28）**：`a 17-year-old girl in a simple choir robe, singing with eyes closed`

**梦里的年轻骑车人**：`a young man on an old bicycle, seen from behind or in silhouette`（不画清楚脸）

**梦里的猴子**：`a small wild monkey with glowing grey-blue eyes, surreal dream creature`

---

## 五、章节 → 地点与人物对照

| 章 | 篇号 | 主要地点 | 主要人物（加粗 = 建议用 `--oref`） |
|---|---|---|---|
| 序章 | — | D1 | 年轻骑车人、**我** |
| 1 | P25 | L1 远景 + L8 | **我**、姨妈、Martin |
| 2 | P7 | L9 | **Tom**、我、Hollis |
| 3 | P12 | L10 | **Martin**、Hollis、窃贼 |
| 梦二 | — | D2 | **我**、猴子、星潮兽 |
| 4 | P1 | L11 | **Victor**、Martin、我、市长 |
| 5 | P28 | L6 + L7 | 人群、**Maya**（边缘）、我 |
| 6 | P15 | L8 室内（电视） | **姨妈**、我 |
| 7 | P2 | L14 | **Elena**、我 |
| 8 | P3 | L14 | **Elena**、学徒们 |
| 9 | P13 | L15 | **Grace**、我 |
| 10 | P14 | L14 | **Elena**、员工 |
| 11 | P10 | L14 夜晚 | **我**、Elena |
| 12 | P26 | L4 | **Leo**、主管 |
| 13 | P29 | L16 | **Nora**、Elena、我 |
| 14 | P22 | L17 | **Cho**、抗议学生 |
| 15 | P21 | L18 | **Patel**、我 |
| 16 | P17 | L10 → L19 | **Daniel**、我、Rose |
| 记忆三 | — | D3 | 小时候的我、父母 |
| 17 | P4 | L19 | **Daniel**、医生 |
| 18 | P24 | L20 | **Maya**、Daniel |
| 19 | P6 | L12 | **Martin**、Nora、窃贼 |
| 20 | P16 | L1（熄灯）+ L11 外 | **Martin**、Daniel、Victor |
| 21 | P20 | L22 | **Hollis**、Cho、Patel |
| 22 | P18 | L23 | **Patel**、Maya、Daniel、我 |
| 23 | P5 | L23 营火 | **Patel**、Maya、Daniel、我 |
| 24 | P8 | L24 | **Leo**、Elena、我 |
| 25 | P19 | L25 | **我**、Patel 的同事 |
| 26 | P9 | L21 庭院 | **Martin**、姨妈、Grace |
| 27 | P11 | L21 大厅 | **Maya**、Daniel、Nora、众人 |
| 28 | P23 | L21 夜晚 + 星潮兽 | 女歌手、**我** |
| 29 | P27 | L13 | **Martin**、我 |
| 尾声 | — | L13 黄昏 | **我**、年轻骑车人 |

---

## 六、一个完整的拼接示例

第 1 章，Martin 在门廊上转骰子：

```
an old admiral standing on the porch of a white seaside villa at dusk, turning a pair of dark green stone dice that glow faintly as the tide rises, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket watching from the doorway, a sturdy silver-haired woman in a cream cardigan beside him, glowing glass towers on the hill in the background, Maple Street halfway up the hill, warm amber porch light against a cold blue sky, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents --ar 16:9 --v 7 --sref <风格锚图链接> --oref <Martin定妆图链接> --ow 100 --no text, letters, watermark
```
