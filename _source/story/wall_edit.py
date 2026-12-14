import re
# (chapter, anchor substring, new paragraph?, [(en, zh), ...])
E = [
 ("p25", '"Frank always wanted to reside by the sea," she said.', False, [
  ('"He also used to say the hill never loses money; it only moves it downhill and buys it back cheaper."',
   '"他还常说，山上从来不亏钱，只是把钱挪到山下，再便宜地买回来。"')]),
 ("p2", "for a client with real clout: Harbour Crest Capital.", False, [
  ("One section by Pier Road was drawn in a paler colour and labelled “Phase Two”, as if the client had already decided to finish it later.",
   "靠近码头路的一段颜色画得更浅，标着「二期」，好像客户早就决定那一段以后再说。")]),
 ("p7", "The scanner beeped “Acquire”, and I turned the screen face down.", False, [
  ('Tom saw it anyway: "My father said that the last time they built a wall here, the land changed hands before the water went down."',
   'Tom 还是看见了："我父亲说过，上一次他们在这儿建墙，水还没退，地就已经换了主人。"')]),
 ("downhill", "while the estate agents' windows were full of new flats.", False, [
  ("In one window a card read “Cash for flood-damaged homes, any condition”, though there had been no flood since last year.",
   "有一扇橱窗贴着卡片：「现金收购水损房，房况不限」，可自去年以来，这里再没发过洪水。")]),
 ("p1", "I'm Julian Hale, for the record.\"", False, [
  ('Martin leaned over: "Hale kept Tidewater\'s books for ten years; a man like that never builds anything he can\'t write off."',
   'Martin 凑过来低声说："Hale 给 Tidewater 管了十年账；这种人从不建任何没法冲账的东西。"')]),
 ("p10", "a questionable figure explained only as “site preparation”.", False, [
  ("In an appendix nobody had asked for, a land-value model priced every street of Lower Harbour twice, “current” and “post-inundation”, and the profit was all in the second column.",
   "一份没人要过的附录里，有个地价模型把下港每条街都估了两次价：「现值」和「淹后」，利润全在第二列。")]),
 ("p4", "a wall with half the required steel", False, [
  ("The thinnest section, he showed her, ran along Pier Road, exactly where my scanner had written “Acquire”.",
   "他指给她看，最薄的那一段正好沿着码头路，正是我的扫描仪写着「收购」的地方。")]),
 ("p16", "ostensibly to spend time with his family.", False, [
  ("In a line nobody read, Nora noted that a new firm, Saltgrass Holdings, registered that same week at an address owned by his wife.",
   "Nora 在一行没人读的小字里提到，同一周有家叫 Saltgrass Holdings 的新公司注册了，地址是他妻子名下的房产。")]),
 ("dark", "Tidewater had tried to withhold its debts", False, [
  ("Harbour Crest's creditors did not go dark with the towers; somebody would have to balance those books, a banker told Nora, and land was all that was left to balance them with.",
   "Harbour Crest 的债主可没随塔楼一起熄灭；一位银行家对 Nora 说，总得有人把这笔账平了，而能拿来平账的，只剩下地。")]),
 ("p20", "The next week the council chose a cheap concrete wall.", False, [
  ("A citizens' group called Safe Shores had lobbied for it all week from Hale's old campaign office, and its leaflets promised the wall “by Christmas”.",
   "一个叫「安全海岸」的市民团体在 Hale 以前的竞选办公室里为它游说了一整周，传单上承诺「圣诞前建成」。"),
  ("To save money, the section by Pier Road would be finished in spring.",
   "为了省钱，码头路那一段要到春天才完工。")]),
 ("p8", "before the sea poured over the joint.", False, [
  ("It was the unfinished section by Pier Road, the one still marked “Phase Two”.",
   "决口的正是码头路那段没完工的墙，就是还标着「二期」的那一段。")]),
 ("p8", "floating in Grace's shop.", False, [
  ("By noon, men in clean boots were handing out letters on Pier Road: Saltgrass Holdings would buy any flooded house for cash, at a third of last year's price.",
   "到中午，穿着干净靴子的人在码头路上挨家发信：Saltgrass Holdings 愿意现金收购任何被淹的房子，价格只有去年的三分之一。"),
  ("Half the street signed before the floors were dry.",
   "地板还没干，半条街就签了字。")]),
 ("p19", "they'd riot if you changed it back.\"", False, [
  ('Then she lowered her voice: "Watch who owns the land behind your marsh; ours nearly went to the same people who sold us the old wall."',
   '接着她压低声音："盯紧你们盐沼后面的地归谁；我们的地，差点就落到当初卖给我们旧墙的那帮人手里。"')]),
 ("p9", "cast by Councillor Okafor.", False, [
  ("To everyone's surprise, the Crestview councillors who had mocked the marsh in December voted for it too.",
   "出乎所有人意料，十二月还在嘲笑盐沼的上城议员这次也投了赞成票。")]),
 ("p11", "It raised enough to bolster the hospital fund for three years", False, [
  ("The largest single pledge came from a land trust nobody had heard of, given “for the future of the waterfront”.",
   "最大的一笔认捐来自一个没人听说过的土地信托，备注是「为了海滨的未来」。")]),
 ("p23", "quartered oranges in paper bags.", False, [
  ("Across the water, behind the new marsh, a hoarding had gone up around the drained lots of Pier Road: “Saltgrass Waterfront, coming soon”.",
   "水对面、新盐沼后面，码头路那片排干了水的空地已经围上了围挡：「Saltgrass 海滨，即将开盘」。")]),
 ("bridge", "and for a moment the city looked the same height.", True, [
  ("Then Nora's message came, a scan of the land registry: every flooded house on Pier Road now belonged to Saltgrass Holdings, and Saltgrass belonged to Julian Hale's family trust.",
   "这时 Nora 的消息来了，是一份土地登记的扫描件：码头路每一栋被淹过的房子，现在都归 Saltgrass Holdings，而 Saltgrass 属于 Julian Hale 的家族信托。"),
  ("Behind our marsh the land was worth three times what they had paid, and with it Harbour Crest's creditors were paid in full; the books balanced to the dollar.",
   "有了我们的盐沼，那片地的价值涨到了他们买价的三倍，Harbour Crest 的债主也靠它全额收回了钱；账平得分毫不差。"),
  ("The broken wall, the cheap houses, even our green wall and the hospital that made the street desirable had all been one move, and we had played it for him.",
   "决口的墙、贱卖的房子，甚至我们的绿墙，还有让这条街变得抢手的医院，全是同一步棋，而替他走这步棋的，正是我们。")]),
 ("bridge", "and we had played it for him.", True, [
  ('Martin read it twice and gave me back the phone: "In my day they broke the dykes to flood the fields and bought the fields wet; I hoped that trick had died with my generation."',
   'Martin 看了两遍，把手机还给我："我们那时候，他们毁堤淹田，趁地还湿着就买走；我还以为这招跟我们那代人一起死了。"'),
  ('"Then the marsh was for nothing."', '"那盐沼岂不是白建了。"'),
  ('"No; the marsh still holds back the sea, and the hospital still has its lights; he owns the land, not the record."',
   '"不是；盐沼还挡着海，医院还亮着灯；他拿走的是地，不是记录。"')]),
]
import collections
by = collections.defaultdict(list)
for c, a, newp, lines in E: by[c].append((a, newp, lines))
for c, items in by.items():
    L = open(f'ch/{c}.txt', encoding='utf-8').read().split('\n')
    for a, newp, lines in items:
        idx = [i for i, l in enumerate(L) if a in l]
        assert len(idx) == 1, (c, a, idx)
        i = idx[0]
        # insert after the anchor's own line; a new paragraph goes after the anchor's whole paragraph
        j = i + 1
        if newp:
            while j < len(L) and L[j].strip() and not L[j].startswith('##'): j += 1
            add = ['##'] + [f'{e} || {z}' for e, z in lines]
        else:
            add = [f'{e} || {z}' for e, z in lines]
        L[j:j] = add
    open(f'ch/{c}.txt', 'w', encoding='utf-8').write('\n'.join(L))
print('ok')
