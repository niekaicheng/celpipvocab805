# Maple Harbour · Midjourney 提示词（第 1 批：起 · 序章到第 4 章）

> 每张图的文件名就是页面要读取的名字，放进 `images` 文件夹即可。
> 每张图会一直显示到下一张图出现的句子为止（"覆盖"列）。
> `<STYLE_URL>`、`<MARTIN_URL>` 等占位符，换成你在 Midjourney 里挑定的图片链接。

## 第 0 步：风格锚图与定妆图（只做一次）

### 风格锚图 → `<STYLE_URL>`

```
the Bridge of Tides at dusk, an old stone-and-iron bridge between a glowing upper city of glass towers and a foggy lower city of brick warehouses, a fast river below, a lone figure on the bridge, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --no text, letters, watermark
```

挑一张你最喜欢的，之后所有图都用 `--sref` 引用它。

### 我 → `<NAR_URL>`

```
character portrait of a Chinese man in his mid-40s, slim build, short black hair with grey at the temples, dark rectangular glasses, calm observant expression, navy waterproof jacket over a grey knit sweater, canvas messenger bag, neutral light grey background, waist-up, front view, character reference sheet, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 2:3 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### Eleanor 姨妈 → `<AUNT_URL>`

```
character portrait of a sturdy Canadian woman around 70, short silver hair, sun-weathered face, warm laugh lines, faded denim shirt under a cream cardigan, neutral light grey background, waist-up, front view, character reference sheet, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 2:3 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### Martin Brooks → `<MARTIN_URL>`

```
character portrait of a tall upright man around 75, close-cropped white hair, neatly trimmed white beard, deep-set grey eyes, navy wool peacoat, grey scarf, holding a pair of dark green stone dice with a faint inner glow, neutral light grey background, waist-up, front view, character reference sheet, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 2:3 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### Tom Reilly → `<TOM_URL>`

```
character portrait of a broad-shouldered man around 50, reddish-brown beard, flat cap, rolled-up sleeves, canteen apron, tired but kind face, neutral light grey background, waist-up, front view, character reference sheet, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 2:3 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### Walter Hollis → `<HOLLIS_URL>`

```
character portrait of a small frail man around 80, bald with a white fringe of hair, round wire glasses, tweed waistcoat over a white shirt, ink stains on his fingers, holding a battered iron box, neutral light grey background, waist-up, front view, character reference sheet, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 2:3 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### Victor Ashcombe → `<VICTOR_URL>`

```
character portrait of a slim man around 60, silver hair swept back, pale skin, soft charming smile, cold eyes, long black coat with a glowing crimson crest pin on the lapel, black leather gloves, neutral light grey background, waist-up, front view, character reference sheet, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 2:3 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### 星潮兽 → `<WRAITH_URL>`（第 28 章还会用到）

```
enormous translucent sky creature shaped like a manta ray crossed with a whale, long trailing ribbon fins, body made of starlight and soft blue light, gentle and serene, no teeth, drifting against a night sky, creature design reference, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

> 定妆图用 2:3 竖构图，脸看得清楚，`--oref` 效果更稳。

> 小技巧：`--ow 100` 是默认强度。人物不像就提高到 200–300；画风被人物图带偏就降到 50。

---

## 序章 · 梦一（上）：河与自行车

共 23 句，6 张图。

### `story_prologue_s1.jpg` · 渡轮上睡着的我

覆盖：s1–s2 ｜ 首句：*On the ferry to Maple Harbour, I fell asleep and dreamed the old dream again.*

```
night ferry crossing a dark sea, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket asleep against the window seat, faint blue light on his face, empty cabin, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

### `story_prologue_s3.jpg` · 年轻人骑车出发

覆盖：s3–s5 ｜ 首句：*A young man wanted to go and look for something, though the story never said what.*

```
dreamlike, soft surreal glow, slightly blurred edges, a young man in a white shirt riding an old bicycle down an empty country road at dawn, seen from behind, open fields, a sense of searching, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_prologue_s6.jpg` · 在湍急的河边迟疑

覆盖：s6–s10 ｜ 首句：*He stopped at the edge and hesitated.*

```
dreamlike, soft surreal glow, slightly blurred edges, the young man stopped with his bicycle at the edge of a wide rushing river glowing faintly with light, hesitating, small figure against the huge roaring water, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_prologue_s11.jpg` · 我纵身跳进河里

覆盖：s11–s14 ｜ 首句：*And without a moment's hesitation, I jumped into the river.*

```
dreamlike, soft surreal glow, slightly blurred edges, a younger version of the man in his mid-20s leaping from the bank into a wide rushing glowing river, spray of light and water, the young cyclist turning away in the background, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 50 --no text, letters, watermark
```

### `story_prologue_s15.jpg` · 在对岸隔河呼喊

覆盖：s15–s20 ｜ 首句：*Then I lifted my head and saw, on the bank I had come from, the young man with his bicycle.*

```
dreamlike, soft surreal glow, slightly blurred edges, the younger man lying exhausted on the far riverbank, soaked, lifting his head to shout across the roaring river at a small figure with a bicycle on the opposite bank, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 50 --no text, letters, watermark
```

### `story_prologue_s21.jpg` · 窗上倒影已是中年，窗外城市在发光

覆盖：s21–s23 ｜ 首句：*In the dark window beside me, a face looked back, and it took me a long moment to accept that it was mine.*

```
close-up of a ferry window at night, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket looking at his own reflection in the dark glass, his face older and tired, beyond the glass a city on a hill glowing blue-white across the water, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

---

## 第 1 章 · 山与海之间的别墅（P25）

共 24 句，7 张图。

### `story_25_s1.jpg` · 两张脸的城市

覆盖：s1–s3 ｜ 首句：*Maple Harbour had two faces.*

```
establishing view of a coastal city with two faces seen from the harbour at dusk: glass towers on the hill glowing blue-white from within, light engines on the cliffs, and below by the water old brick warehouses and rusting cranes sunk in low grey-blue fog, a ferry arriving, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_25_s4.jpg` · 姨妈和半山腰的别墅

覆盖：s4–s5 ｜ 首句：*My aunt Eleanor had bought a villa on Maple Street, right in the middle.*

```
a sturdy silver-haired woman in her 70s in a denim shirt and cream cardigan standing proudly in front of a white two-storey wooden seaside villa with a wide terrace, halfway up a hill, glowing towers above and fog below, autumn afternoon light, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <AUNT_URL> --ow 100 --no text, letters, watermark
```

### `story_25_s6.jpg` · 笨手笨脚抱包裹进门

覆盖：s6–s8 ｜ 首句：*I clumsily carried the bakery's parcel through the door.*

```
a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket clumsily backing through the front door of a seaside villa carrying a large bakery parcel, a loose brass strip on the door frame, a sturdy silver-haired woman in her 70s in a denim shirt and cream cardigan laughing inside, warm amber interior, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

### `story_25_s9.jpg` · 打碎杯子、馅饼摔扁

覆盖：s9–s13 ｜ 首句：*Then I knocked a tumbler off a table with no coaster.*

```
comic moment: a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket wincing as a crystal tumbler shatters on the floor beside a bare table, through the open terrace door a raspberry pie splattered on white tiles leaving a red stripe, faded worn curtain lining in the sunlight, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

### `story_25_s14.jpg` · 甜点和狼吞虎咽的双胞胎

覆盖：s14–s16 ｜ 首句：*She served a casual plate of confectionery, all complimentary.*

```
a sturdy silver-haired woman in her 70s in a denim shirt and cream cardigan serving a casual plate of chocolate truffles, hazelnut biscuits and scones on a kitchen table, two small twin boys grabbing scones, warm cozy amber light, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <AUNT_URL> --ow 100 --no text, letters, watermark
```

### `story_25_s17.jpg` · Martin 和发光的骰子

覆盖：s17–s19 ｜ 首句：*Then our neighbour Martin Brooks arrived, a retired admiral and the quiet patron of local philanthropy.*

```
a tall white-haired man in his 70s with a trimmed white beard and a navy peacoat standing on the porch of a white villa at dusk like on the deck of a ship, turning a pair of dark green stone dice that glow faintly as the tide rises, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket watching from the doorway, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <MARTIN_URL> --ow 100 --no text, letters, watermark
```

### `story_25_s20.jpg` · "住在山上的人会忘记山下的人"

覆盖：s20–s24 ｜ 首句：*"I have a voluntary shift at the shelter in Lower Harbour, so I'll take a rain check," he said.*

```
a tall white-haired man in his 70s with a trimmed white beard and a navy peacoat on the porch pointing down the hill toward foggy dark warehouses by the water, serious expression, a sturdy silver-haired woman in her 70s in a denim shirt and cream cardigan listening, glowing towers behind them, blue dusk, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <MARTIN_URL> --ow 100 --no text, letters, watermark
```

---

## 第 2 章 · 发光的水痕（P7）

共 19 句，5 张图。

### `story_7_s1.jpg` · 街尽头雾开始的地方的小屋

覆盖：s1–s2 ｜ 首句：*That week my aunt sent me to help Tom Reilly, who lived in a stone cottage at the bottom of the street, where the fog began.*

```
a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket walking down a sloping street toward a small old stone cottage with a crooked chimney where grey-blue fog begins, swollen wooden door, late autumn, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

### `story_7_s3.jpg` · 发光的水痕和浊潮

覆盖：s3–s10 ｜ 首句：*The cellar was damp and chilly, the doorway had swollen, and the rooms were in disarray.*

```
inside a damp flooded stone cottage in disarray, boxes stacked on chairs, rugs rolled against the walls, a faint glowing blue waterline halfway up the plaster wall, a burly bearded man in a flat cap and apron pointing at it, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket looking, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <TOM_URL> --ow 100 --no text, letters, watermark
```

### `story_7_s11.jpg` · 承包商修理

覆盖：s11–s12 ｜ 首句：*The contractor cleaned the vent, replaced a fuse, and fitted durable pipes that were compatible with the old system, removing every worn out joint.*

```
a quiet contractor woman in work clothes replacing old pipes under a sink and cleaning an air vent clogged with glowing blue silt, copper pipes, tools, afternoon light through a small window, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_7_s13.jpg` · Hollis：水记得它流过的地方

覆盖：s13–s16 ｜ 首句：*His neighbour Walter Hollis, a retired surveyor, came to watch.*

```
a frail 80-year-old man with round glasses and a tweed waistcoat standing in the doorway with ink-stained fingers, tapping his temple, talking to a burly bearded man in a flat cap and apron, old rolled maps under his arm, foggy street behind, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_7_s17.jpg` · 门廊上的邻居，山上没人下来

覆盖：s17–s19 ｜ 首句：*That evening, neighbours shared warm buns and caramel on the communal porch.*

```
neighbours gathered on a shared wooden porch at dusk with warm buns and caramel sweets, amber lanterns, a sturdy silver-haired woman in her 70s in a denim shirt and cream cardigan handing out food, in the background the glowing towers on the hill, distant and cold, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <AUNT_URL> --ow 100 --no text, letters, watermark
```

---

## 第 3 章 · 万圣节的窃贼（P12）

共 23 句，6 张图。

### `story_12_s1.jpg` · 漆黑的主干道和夜盗

覆盖：s1–s3 ｜ 首句：*Before Halloween, someone began burgling homes in Oakridge, always on a dark stretch of the main artery.*

```
a long sloping residential road at night with broken streetlights, one completely dark stretch, Halloween decorations on old houses, a shadowy figure slipping between houses, glowing towers above, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_12_s4.jpg` · Hollis 追窃贼摔倒

覆盖：s4–s5 ｜ 首句：*Then a thief broke into Walter Hollis's house.*

```
night, a hooded thief with faintly glowing grey-blue eyes running from an old house carrying a battered iron box, a frail 80-year-old man with round glasses and a tweed waistcoat in pajamas falling on the front steps, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_12_s6.jpg` · 包扎和丢失的铁盒

覆盖：s6–s8 ｜ 首句：*A bump and a bulge rose on his forehead.*

```
paramedics bandaging a frail 80-year-old man with round glasses and a tweed waistcoat sitting on his steps, a bump on his forehead, an empty shelf with a dust outline where a box used to be, a sturdy silver-haired woman in her 70s in a denim shirt and cream cardigan holding his hand, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_12_s9.jpg` · Martin 组织守望行动

覆盖：s9–s15 ｜ 首句：*Martin, a retired admiral, would not brush off the residents' anger.*

```
a tall white-haired man in his 70s with a trimmed white beard and a navy peacoat standing at the front of a crowded community hall, angry residents around him, letters and a hand-drawn patrol map on the table, determined commanding posture, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <MARTIN_URL> --ow 100 --no text, letters, watermark
```

### `story_12_s16.jpg` · 抓住充满敌意的窃贼

覆盖：s16–s17 ｜ 首句：*On Halloween night, the patrol caught a young, belligerent man, and the police helped capture him.*

```
Halloween night, elderly volunteers with flashlights holding back a wiry young man in a dark hoodie with glowing grey-blue eyes, police arriving, small glowing grey crystals spilling from his pocket onto the wet road, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_12_s18.jpg` · 警探放人，Martin 转着骰子

覆盖：s18–s23 ｜ 首句：*But the next morning, a detective released him.*

```
morning outside a police station, a detective in a plain coat letting the young man in the hoodie walk free, a tall white-haired man in his 70s with a trimmed white beard and a navy peacoat on the station steps turning his glowing green stone dice, grim expression, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <MARTIN_URL> --ow 100 --no text, letters, watermark
```

---

## 插曲 · 梦二：万圣节的猴子

共 38 句，8 张图。

### `story_dream2_s3.jpg` · 学习时被猴子咬

覆盖：s3–s6 ｜ 首句：*Then a monkey jumped out of the dark and bit me.*

```
dreamlike, soft surreal glow, slightly blurred edges, Halloween night, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket studying at a desk under a lamp, a small wild monkey with glowing grey-blue eyes leaping out of the dark and biting his hand, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

### `story_dream2_s7.jpg` · 靠窗第二个位置

覆盖：s7–s10 ｜ 首句：*I looked at my seat: second from the window.*

```
dreamlike, soft surreal glow, slightly blurred edges, a classroom by a window, the second seat from the window glowing ominously, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket standing beside it thinking, the monkey crouching nearby, the empty seat as if it were the target, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

### `story_dream2_s11.jpg` · 提议放桌子当屏障，被拒绝

覆盖：s11–s13 ｜ 首句：*So I proposed putting a table in front of the seat, as a barrier.*

```
dreamlike, soft surreal glow, slightly blurred edges, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket pushing a table in front of the window seat as a barrier, a row of faceless officials behind a long desk shaking their heads, a rejected paper, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

### `story_dream2_s14.jpg` · 攻击性在人心之间传染

覆盖：s14–s17 ｜ 首句：*Then I understood that the monkey was a mutated thing, and that it could pass its anger from mind to mind.*

```
dreamlike, soft surreal glow, slightly blurred edges, the monkey staring at people in a classroom, their faces twisting with rage one after another, grey-blue light passing from mind to mind like a ripple, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_dream2_s18.jpg` · 自称警察的人：它是卧底

覆盖：s18–s25 ｜ 首句：*Then a group of men who called themselves policemen stopped me.*

```
dreamlike, soft surreal glow, slightly blurred edges, a group of men in mismatched fake police uniforms stopping a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket, one cradling the monkey protectively, absurd and unsettling, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

### `story_dream2_s26.jpg` · 猴子在花园里像鸟一样飞

覆盖：s26–s29 ｜ 首句：*Later, while everyone was busy at a night meeting, it escaped into the school garden.*

```
dreamlike, soft surreal glow, slightly blurred edges, night school garden, the monkey flying up and down like a bird between trees, people inside a lit building at a meeting, a figure creeping closer holding a ruler, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_dream2_s30.jpg` · 星光下的星潮兽

覆盖：s30–s32 ｜ 首句：*At that moment, starlight burst across the sky.*

```
dreamlike, soft surreal glow, slightly blurred edges, starlight bursting across the sky above a school, enormous translucent sky creatures shaped like manta rays and whales with long trailing ribbon fins, made of starlight and blue light, drifting freely, a tiny figure looking up, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_dream2_s33.jpg` · 醒来：它攻击的是那个位置

覆盖：s33–s38 ｜ 首句：*I woke before dawn.*

```
before dawn, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket sitting up in bed in a dark room, thoughtful, through the window the foggy lower city and a faint glowing waterline on a distant wall, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <NAR_URL> --ow 100 --no text, letters, watermark
```

---

## 第 4 章 · 塔顶的人（P1）

共 18 句，6 张图。

### `story_1_s1.jpg` · 市政厅听证会

覆盖：s1–s5 ｜ 首句：*A week later, Martin took me to a public hearing at city hall.*

```
a packed city hall hearing chamber with tidelight lamps humming overhead, a long council table, the mayor speaking, a tall white-haired man in his 70s with a trimmed white beard and a navy peacoat and a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket in the public gallery, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <MARTIN_URL> --ow 100 --no text, letters, watermark
```

### `story_1_s6.jpg` · 下城议员警告

覆盖：s6–s7 ｜ 首句：*A councillor from Lower Harbour warned that a mandated deposit and higher tolls on suburban highways would impose an unfair constraint on poor families.*

```
a sharp-eyed woman councillor standing at the council table holding up a report, warning the room, worried working-class residents behind her, tense atmosphere, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --no text, letters, watermark
```

### `story_1_s8.jpg` · Victor 入场

覆盖：s8–s9 ｜ 首句：*Then Victor Ashcombe walked in, a crimson crest glowing on his coat.*

```
a slim silver-haired man in a black coat with a glowing crimson pin entering a crowded hall through a side door, soft charming smile, a crimson crest glowing on his lapel, assistants unrolling a crimson banner with a wave-in-shield symbol, everyone turning to look, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <VICTOR_URL> --ow 100 --no text, letters, watermark
```

### `story_1_s10.jpg` · "从我的塔顶能看见每一条街"

覆盖：s10–s11 ｜ 首句：*From my tower, I can see every street down there.*

```
a slim silver-haired man in a black coat with a glowing crimson pin at the top of a glass tower looking down through a large brass telescope at the foggy lower city at night, his reflection in the window, cold blue light and crimson details, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <VICTOR_URL> --ow 100 --no text, letters, watermark
```

### `story_1_s12.jpg` · 全场欢呼，Martin 没有鼓掌

覆盖：s12–s14 ｜ 首句：*The hall cheered.*

```
the whole hall on its feet cheering and applauding, a tall white-haired man in his 70s with a trimmed white beard and a navy peacoat sitting still with his hands in his lap, unsmiling, a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket glancing at him, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <MARTIN_URL> --ow 100 --no text, letters, watermark
```

### `story_1_s15.jpg` · "没有人会白白给一座城市任何东西"

覆盖：s15–s18 ｜ 首句：*Outside, Martin said, "A man who sees every street from his tower has never walked down one.*

```
night, a tall white-haired man in his 70s with a trimmed white beard and a navy peacoat and a slim middle-aged Chinese man with dark rectangular glasses and a navy jacket walking down the steps outside city hall, Martin speaking quietly, the glowing tower on the hill behind them and the fog below, painterly fantasy illustration, thick visible brushstrokes, hand-painted textures, cinematic composition, dramatic rim lighting, muted slate and teal palette with glowing blue-white accents, rich atmosphere, graphic-novel storytelling --ar 16:9 --v 7 --sref <STYLE_URL> --oref <MARTIN_URL> --ow 100 --no text, letters, watermark
```
