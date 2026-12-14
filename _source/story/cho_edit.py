import collections
E = [
 ("p22", "By Christmas, she was off the board.", False, [
  ('"Good," she told me; "now I have time for the other kind of reading, the kind we do standing up."',
   '"也好，"她对我说，"现在我有时间做另一种阅读了，站着读的那种。"')]),
 ("p4", "came out smelling faintly of scarlet sugar.", True, [
  ("That same December, with nothing left to chair, Professor Cho invited a few of us to the library basement, where she ran what she called a constellation.",
   "同一个十二月，Cho 教授已经没有会可以主持了，她邀我们几个人去图书馆地下室，做一件她称为「排列」的事。"),
  ("She placed us in the room without a script: Leo stood for the wall, I for the record, an empty chair for the hill, and Maya, at her own request, for the creatures in the sky.",
   "她不给剧本，只把我们摆在屋里：Leo 代表墙，我代表记录，一把空椅子代表山；Maya 自己要求，代表天上的巨大生物。"),
  ('"Don\'t act," Cho said; "stand still and notice what the place you stand for wants."',
   '"别演，"Cho 说，"站着别动，去感觉你代表的那个位置想要什么。"'),
  ('After a long silence the old tide pipes in the ceiling began to glow, and Maya spoke in a voice slower than her own: "Under the brightest house, the water meets itself."',
   '沉默了很久，天花板上的旧潮水管开始发光，Maya 用比平时慢的声音说："在最亮的房子底下，水和自己相遇。"'),
  ("I wrote it in my log as the first piece, without knowing what picture it belonged to.",
   "我把它当作第一块拼图记进日志，并不知道它属于哪幅图。")]),
 ("p16", "the towers a little dimmer each week.", True, [
  ("In June Cho arranged us again, and this time Elena stood for the engines, shaking.",
   "六月，Cho 又给我们做了一次排列，这次 Elena 代表引擎，站在那儿发抖。"),
  ('Maya turned toward her and said, "One cup and three mouths, the sea\'s, ours and those not yet born, and the engines drank for all three."',
   'Maya 转向她说："一只杯子，三张嘴：海的，我们的，还有没出生的人的；而引擎替三张嘴全喝了。"'),
  ("The second piece.", "第二块。")]),
 ("dark", "like a recurring dream.", True, [
  ("On the first night of the dark, Cho held a constellation by candlelight, and through the basement window the silver shapes hung low over the library.",
   "停电的第一夜，Cho 点着蜡烛做排列，地下室窗外，银色的巨影低低地悬在图书馆上空。"),
  ("Someone had to stand for Julian Hale, so Cho asked Raj, who walked to the door and stayed there with his back to us.",
   "总得有人代表 Julian Hale，Cho 让 Raj 去，他走到门口就停在那儿，背对着我们。"),
  ('"The one who leaves the room still holds the rope," Maya said, and outside every shape turned toward the hill.',
   '"离开房间的人，手里还攥着绳子，"Maya 说；窗外，所有巨影都转向了山上。'),
  ("The third piece.", "第三块。")]),
 ("p20", "a fossil shell set in the floor.", False, [
  ("Under the brightest house, the water meets itself: Cho's first piece had meant this room all along.",
   "在最亮的房子底下，水和自己相遇：Cho 的第一块拼图，原来说的一直是这间屋子。")]),
 ("p20", "the section by Pier Road would be finished in spring.", True, [
  ("That night, in Cho's basement, Leo stood for the new wall and felt a cold draught at his left side, where nothing was.",
   "那天夜里，在 Cho 的地下室，Leo 代表新墙，却觉得左边有一阵冷风，那里什么也没有。"),
  ('"A gate left open is also a plan," Maya said.', '"一扇留着没关的门，也是一个计划，"Maya 说。'),
  ("The fourth piece; I wrote “Phase Two” beside it, underlined it, and still did not see.",
   "第四块；我在旁边写下「二期」，划了线，却还是没看明白。")]),
 ("p5", '"We take a third: one for us, one for the sea, one for whoever comes after."', False, [
  ("It was Cho's second piece in other words, one cup and three mouths, and across the fire Maya looked at me.",
   "这就是 Cho 的第二块拼图，换了一种说法：一只杯子，三张嘴；隔着篝火，Maya 看了我一眼。")]),
 ("p8", "the one still marked “Phase Two”.", False, [
  ("A gate left open is also a plan, I thought, and felt sick.", "一扇留着没关的门，也是一个计划，我想着，胃里一阵发紧。")]),
 ("p8", "Half the street signed before the floors were dry.", True, [
  ("Cho came down to Pier Road in borrowed boots and arranged us right there in the mud: Tom for the houses, me for the record, Maya for the creatures.",
   "Cho 穿着借来的靴子来到码头路，就在泥地里给我们排列：Tom 代表房子，我代表记录，Maya 代表巨大生物。"),
  ('"What is bought wet is sold dry," Maya said, and the floodwater around our feet lit up like a held breath.',
   '"湿着买进的，会干着卖出，"Maya 说；我们脚边的洪水亮了起来，像屏住的一口气。'),
  ("The fifth piece.", "第五块。")]),
 ("p9", "voted for it too.", True, [
  ("Leo wanted to know whether to trust a vote like that, so Cho arranged us one last time, with Leo standing for the marsh.",
   "Leo 想知道这样的一票能不能信，于是 Cho 最后一次给我们排列，让 Leo 代表盐沼。"),
  ('"Build it anyway; the sea does not read the deeds," Maya said, and the glass sphere on Patel\'s desk glowed for a full minute.',
   '"照样建；海不看地契，"Maya 说；Patel 桌上的玻璃球亮了整整一分钟。'),
  ("The sixth piece, and the last; after that, Maya said, they had nothing more to tell us, only something to watch.",
   "第六块，也是最后一块；Maya 说，之后它们没有什么要告诉我们的了，只剩下要看着的东西。")]),
 ("bridge", "almost like telepathy.", True, [
  ("At home that night I laid Cho's six pieces side by side in my log, and for the first time they made one picture.",
   "那天夜里回到家，我把 Cho 的六块拼图在日志里一字排开，它们第一次拼成了一幅图。"),
  ("The water meeting itself under the castle, the cup with three mouths, the sea that does not read deeds: that half was the way out we had found.",
   "城堡底下与自己相遇的水、三张嘴的杯子、不看地契的海：这一半，是我们找到的出路。"),
  ("The one who left the room, the gate left open, the land bought wet: that half was Hale's move, played from the start.",
   "离开房间的人、留着没关的门、湿着买进的地：这一半，是 Hale 从一开始就下好的棋。"),
  ("The two halves fitted along one edge, the marsh, which was both our answer and his profit.",
   "两半沿着同一条边拼在一起，那条边就是盐沼：它既是我们的答案，也是他的利润。"),
  ("Above the attic window the silver shapes passed slowly, and I understood they had never told us how to win, only where to look.",
   "阁楼窗外，银色的巨影缓缓经过；我这才明白，它们从来没告诉我们怎么赢，只告诉我们该往哪儿看。")]),
]
by = collections.defaultdict(list)
for c, a, newp, lines in E: by[c].append((a, newp, lines))
for c, items in by.items():
    L = open(f'ch/{c}.txt', encoding='utf-8').read().split('\n')
    for a, newp, lines in items:
        idx = [i for i, l in enumerate(L) if a in l]
        assert len(idx) == 1, (c, a, idx)
        j = idx[0] + 1
        if newp:
            while j < len(L) and L[j].strip() and not L[j].startswith('##'): j += 1
            add = ['##'] + [f'{e} || {z}' for e, z in lines]
        else:
            add = [f'{e} || {z}' for e, z in lines]
        L[j:j] = add
    open(f'ch/{c}.txt', 'w', encoding='utf-8').write('\n'.join(L).rstrip('\n') + '\n')
print('ok')
