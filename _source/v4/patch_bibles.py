# v4 (2026-12-16): Clear 第 11–18 章、Tide 第 13–30 章重写后，更新两条线的 Story Bible。
# 在 _source/lines 下运行：python3 ../v4/patch_bibles.py
import importlib, pprint

def dump(B, path, header):
    out = [header]
    for name in ('THEME', 'TITLES', 'PARTS', 'WORLD', 'DREAMS', 'CLUES', 'CHARS'):
        out.append(f'{name} = ' + pprint.pformat(getattr(B, name), width=200, sort_dicts=False) + '\n')
    open(path, 'w', encoding='utf-8').write('\n'.join(out))

# ------------------------------------------------------------------ Tide
T = importlib.import_module('bible_tide')
T.THEME = ("一座城改到一半的时候，有人想让它停在那里。第一部，人们用两颗骰子和一道泥草墙撑过了风暴；第二、三部，“我”被一个笃定的人控制了认知，靠站读里的多数票和一本写下来的笔记，认出真相，摆脱控制。",
           "A city halfway through a change, and someone who wants it to stop there. In Part One two dice and a wall of mud and grass carry the city through the storm; in Parts Two and Three a confident man takes over the way I see things, and with a majority vote in the readings and a notebook written in ink, I see the truth and get free.")
for k in [k for k in T.TITLES if int(k[1:]) >= 13]: del T.TITLES[k]
T.TITLES.update({
't13': ("Ch. 13 · After the Water", "第 13 章 · 水退之后", "码头路的修复；Rose 的诊所挤满了人；Hale 辞职，当众夸“我”的表；收购计划的信封塞进每家门下。", "Pier Road is repaired; Rose's clinic is full; Hale resigns and praises my table in public; buyout envelopes arrive."),
't14': ("Ch. 14 · The Offer", "第 14 章 · 那份工作", "收购计划的咨询会；Leo 提出住房合作社；Hale 给“我”双倍薪水，并提前说好：“Elena 会说我坏话。”", "The buyout meeting; Leo proposes a cooperative; Hale offers me double pay and warns me first: Elena will speak badly of him."),
't15': ("Ch. 15 · The Standing Reading", "第 15 章 · 站读", "Cho 讲清站读的五条规则；“我”看见另外两个自己；事后把一切都告诉了 Hale。", "Cho explains the five rules; I see two other versions of myself, and then tell Hale everything."),
't16': ("Ch. 16 · The Model", "第 16 章 · 模型", "洪水模型；Hale 改了一个系数，说“你记错了”；一月的笔记本找不到了。", "The flood model; Hale changes one coefficient and says I remembered wrong; the January notebook is missing."),
't17': ("Ch. 17 · Two Stories", "第 17 章 · 两套说法", "Hale 对“我”和 Eleanor 各讲一套说法；“我”搬出阁楼，不再去站读。", "Hale tells Eleanor and me two different stories; I leave the attic and stop going to the readings."),
't18': ("Ch. 18 · The Second Reading", "第 18 章 · 第二次站读", "Voss 的电台；Hale 家里被污染的站读：一人主持、没人记潮；“我”跟 Maya 断了来往。", "Voss on the radio; a poisoned reading at Hale's house, one man leading and no tide written down; I cut Maya off."),
't19': ("Ch. 19 · Hot and Cold", "第 19 章 · 时冷时热", "Hale 的沉默与处分信，接着又是表扬；“我”在委员会讲模型；Elena 讲出她的婚姻。", "Hale's silence and a disciplinary letter, then praise; I present the model; Elena tells me about her marriage."),
't20': ("Ch. 20 · North by Sea", "第 20 章 · 向北航行", "Martin 开船送 Patel 博士北上；Finn 掉进海里被救起；旧帆布包里找到一月的笔记本。", "Martin sails Dr Patel north; Finn goes overboard and is pulled back; my January notebook turns up in the old canvas bag."),
't21': ("Ch. 21 · Split Brain", "第 21 章 · 脑裂", "同一晚两次站读，画面相反；Patel 来信：双核的细胞、两半的脑，靠多数而不是中心。", "Two readings on one night show opposite pictures; Patel writes of cells with two nuclei and brains that trust the many, not a centre."),
't22': ("Ch. 22 · The Protocol", "第 22 章 · 规程", "新规程：先写后说、对照记录、三个人分别去问 Hale；三个答案各不相同。Adebayo 在档案馆找到原始报告。", "A new protocol: write before speaking, check against records, ask Hale through three people; three different answers. Adebayo finds the original study."),
't23': ("Ch. 23 · Standing for Myself", "第 23 章 · 站我自己", "“我”第一次站自己；三个我里两票说“不”，第四票是一月的笔记本。", "I stand for myself for the first time; two of three versions of me say no, and the fourth vote is the January notebook."),
't24': ("Ch. 24 · First Snow", "第 24 章 · 初雪", "冰球馆里的表决：“我”当众说出模型是假的；签名到 61%，合作社赢了；旧电话不接。", "The vote in the arena: I say in public that the model is false; the street reaches 61 percent and the cooperative wins; I do not answer the old call."),
't25': ("Ch. 25 · Building", "第 25 章 · 开工", "合作社开工；每根木料都有序列号；Tom 拒绝特许经营；Finn 做出第一扇门。", "The cooperative starts building; every beam has a serial number; Tom turns down a franchise; Finn makes his first door."),
't26': ("Ch. 26 · The Return", "第 26 章 · 回头", "Hale 回国，带着道歉想把“我”拉回去；“我”睡一晚、问三个人，说了不；Finn 交出 Hale 的信封。", "Hale comes home with an apology and tries to pull me back; I sleep on it, ask three people and say no; Finn hands over Hale's envelope."),
't27': ("Ch. 27 · The Trial", "第 27 章 · 审判", "“我”在法庭上把两版数字念完，没有停；陪审团一致判 Hale 违背公职信任。", "In court I read both sets of numbers to the end without stopping; the jury finds unanimously that Hale breached the trust of his office."),
't28': ("Ch. 28 · Elena", "第 28 章 · Elena", "Elena 讲她是怎么离开的；图书馆里老火柴厂的展览；Patel 从北极回来。", "Elena tells how she left; the old match factory at the library; Patel comes back from the Arctic."),
't29': ("Ch. 29 · Moving Day", "第 29 章 · 搬家", "第一批人家搬回码头路；Rose 的健康日；Marco 站在门口，最后走了进来。", "The first families move back; Rose's health day; Marco stands at the door and finally comes in."),
't30': ("Ch. 30 · The Attic", "第 30 章 · 阁楼", "一年后又一场风暴，绿墙撑住；化装舞会；Finn 站他自己；“我”自己迈向下一块石头。", "A year later another storm, and the wall holds; a masquerade; Finn stands for himself; I step to the next stone on my own."),
})
T.PARTS = [T.PARTS[0], T.PARTS[1],
 ("转 · 被选中", "Part Two · Chosen", ['t13','t14','t15','t16','t17','t18','t19'],
  "风暴之后，市里推出收购计划。Hale 辞职、开公司，把“我”请去做洪水模型：赞美、改数字、隔离、两面说、时冷时热。站读有了规则，也第一次被人利用。",
  "After the storm the city offers a buyout. Hale resigns, starts a company and hires me to build the flood model: praise, a changed number, isolation, two stories, hot and cold. The readings get rules, and are used against us for the first time."),
 ("合 · 多数票", "Part Two · The Majority", ['t20','t21','t22','t23','t24'],
  "出海时找回一月的笔记本。两次站读结果相反，Patel 的信讲多数而不是中心。新规程、三个人分别去问、三个我投票；冰球馆里，“我”当众说出模型是假的，合作社赢了。",
  "At sea the January notebook turns up. Two readings disagree, and Patel writes of trusting the many, not a centre. A protocol, three people asking the same question, three versions of me voting; in the arena I say the model is false, and the cooperative wins."),
 ("第三部 · 余震", "Part Three · Aftershocks", ['t25','t26','t27','t28','t29','t30'],
  "重建、Hale 的回头、审判、Elena 的故事、搬家和又一场风暴。恢复不是一夜之间的事；最后“我”成了别人的一个节点，而不是替别人说话的人。",
  "Rebuilding, Hale's return, the trial, Elena's story, moving day and one more storm. Getting free does not happen overnight; in the end I become one voice among others, not the one who speaks for them."),
]
W = {w[0]: w for w in T.WORLD}
W['引擎与雾'] = ('引擎与雾', '山上的引擎从海水里抽光，卖给上城；剩下的灰色废水和雾留给下港。', 'Engines and fog', 'The engines on the hill pull light out of the sea and sell it to the upper city; the grey waste water and the fog are left to Lower Harbour.')
W['站读'] = ('站读', 'Cho 的方法：每个站进圈子的人代表一样东西，像一个集群里的节点。五条规则：画面不按顺序来，所以记潮高；代表的人会把画面掰弯；一次不算数，换人问三次、多数为准；写下来的比说出来的可靠；心里清楚时，才能站自己。', 'Standing readings', "Cho's method: each person in the circle stands for something, like a node in a cluster. Five rules: pictures arrive out of order, so write down the tide; the person standing can bend what is seen; one reading proves nothing, ask three times with different people and trust the majority; what is written is safer than what is said; only when you are clear can you stand for yourself.")
del W['唱歌病']; del W['小教堂与“港口优先”']; del W['调查与仲裁庭']
W['收购计划'] = ('收购计划', '风暴后市里的“洪水区收购计划”：出钱买下进水的房子，人搬走，地以后不再住人。没说出口的是：收来的地会交给 Hale 的 Harbourline。', 'The buyout plan', "The city's flood-zone buyout after the storm: it pays for flooded houses, the people move away, and nobody lives there again. What nobody says is that the land will go to Hale's Harbourline.")
W['住房合作社'] = ('住房合作社', 'Leo 的办法：各家一起拥有这条街，把房子架高一米半，躲在绿墙后面自己重建。条件是年底前要有六成住户签字。', 'The housing cooperative', "Leo's answer: the families own the street together, raise every house by a metre and a half and rebuild it themselves behind the green wall, if sixty percent of them sign by the end of the year.")
W['操纵的六步'] = ('操纵的六步', 'Hale 对“我”做的事：理想化、预先抹黑、改写记忆、隔离、两面说、时冷时热。对应到集群：唯一的 leader、把别的节点说成噪声、篡改日志、网络分区、拜占庭节点、时有时无的心跳。', 'Six steps of control', "What Hale does to me: praise, warning me against others in advance, rewriting my memory, isolation, telling each person a different story, and hot and cold. In a computer cluster: the only leader, other nodes called noise, a rewritten log, a network partition, a node that lies, and a heartbeat that comes and goes.")
T.WORLD = list(W.values())
T.DREAMS = [T.DREAMS[0],
 ('石头上的声音', '第 13 章：河中央四周的石头上都站着人，都在说“别动，前面危险”；走近一看，每个人都是同一张脸。', 'Voices on the stones', 'Ch. 13: people stand on every stone around me, all saying "Don\'t move, it\'s dangerous"; up close, every one of them has the same face.'),
 ('只有一扇窗的房间', '第 16 章：天气全由房东隔着门告诉“我”；他说有风暴，窗下却有孩子在太阳底下笑。', 'A room with one window', 'Ch. 16: the owner tells me the weather through the door; he says there is a storm, and under my window children are laughing in the sun.'),
 ('三根针', '第 20 章：船上指北的仪器有三根针，两根稳稳指着同一方向，“我”却整夜盯着离我最近、一直在转的那一根。', 'Three needles', 'Ch. 20: the instrument that shows north has three needles; two point the same way, and all night I watch the third, which keeps turning, because it is closest to me.'),
 ('下一块石头', '第 30 章：别的石头上已经没有人，没有声音叫“我”等，也没有声音叫“我”跳；“我”看清了水，自己迈上了下一块石头。', 'The next stone', 'Ch. 30: nobody stands on the other stones now, no voice says wait and none says jump; I look at the water and step to the next stone on my own.'),
]
T.CLUES = [c for c in T.CLUES if c[0] in ('t1', 't2')] + [
 ('t13', "I wrote the first notes by hand, in a small notebook", 't20', "一月的小本子", "第 13 章：诊所里手写的第一批记录", "第 20 章：在旧帆布包里找到，数字一个没错", "The January notebook", "Ch. 13: the first notes, written by hand at the clinic", "Ch. 20: found in the old canvas bag, every number right"),
 ('t14', "Elena will tell you bad things about me", 't19', "“Elena 会说我坏话”", "第 14 章：Hale 提前打的预防针", "第 19 章：Elena 讲出她的婚姻，说的全是“我”自己正在经历的事", "\"Elena will tell you bad things about me\"", "Ch. 14: Hale's warning in advance", "Ch. 19: Elena tells her marriage, and it is exactly what is happening to me"),
 ('t15', "Two pictures without a time mean nothing", 't21', "没有时间的画面", "第 15 章：Cho 的第一条规则", "第 21 章：Hale 的站读从不记潮高", "Pictures without a time", "Ch. 15: Cho's first rule", "Ch. 21: Hale's readings never write down the tide"),
 ('t16', "One number can change a whole model", 't24', "一个数字", "第 16 章：被改掉的系数", "第 24 章：把它放回去，码头路比山上还安全", "One number", "Ch. 16: the changed coefficient", "Ch. 24: put it back, and Pier Road is safer than the hill"),
 ('t17', "My old canvas bag was still at the bottom of the wardrobe", 't20', "旧帆布包", "第 17 章：搬走时留在衣柜底下", "第 20 章：Eleanor 把它收拾好交给了 Martin", "The old canvas bag", "Ch. 17: left at the bottom of the wardrobe", "Ch. 20: Eleanor packs it for Martin"),
 ('t21', "no part believes itself; it believes the synthesis of many", 't23', "相信许多，而不是一个", "第 21 章：Patel 信里的生物", "第 23 章：三个我投票，加上笔记本", "Trust the many", "Ch. 21: the creatures in Patel's letter", "Ch. 23: three versions of me vote, plus the notebook"),
]
C = T.CHARS
def arc(name, zh, en, chs):
    v = list(C[name])
    if len(v) == 3: C[name] = (zh, en, chs)
    else: v[2], v[5], v[6] = zh, en, chs; C[name] = tuple(v)
def keep(chs, extra): return [c for c in chs if int(c[1:]) <= 12] + extra
arc('我', "停在河中央的人。第一部第一次在委员会面前开口；第二部被 Hale 的赞美和改写过的数字控制，靠站读的多数票和一月的笔记本认出真相；第三部在法庭上把话讲完，留在阁楼。", "The one who stopped in the middle of the river. He speaks to a committee in Part One; in Part Two Hale's praise and a changed number take hold of him, and the majority in the readings and his January notebook show him the truth; in Part Three he finishes speaking in court and stays in the attic.", keep(C['我'][2], ['t13','t14','t16','t20','t23','t24','t27','t30']))
arc('Eleanor', "守着房子不卖；风暴后把厨房变成食堂。被 Hale 的“两套说法”骗过一次；第二部第一次开口求人，挨家挨户把签名凑到 61%。", "Will not sell; after the storm her kitchen becomes a canteen. Hale's two stories fool her once; in Part Two she asks people for help for the first time and gets the street to 61 percent, door by door.", keep(C['Eleanor'][2], ['t13','t17','t24','t29','t30']))
arc('Martin Brooks', "两颗骰子都用掉了，第二颗用在自己身上。第二部没有骰子了，只能用双手：把“我”拉上船，在海里救起 Finn。", "Uses both dice, the second on himself. In Part Two he has no dice left, only his hands: he takes me to sea and pulls Finn out of the water.", keep(C['Martin Brooks'][2], ['t20','t23','t26']))
arc('Elena Ruiz', "Hale 的前妻，十年前走过同一条路。第二部她是“我”最早的“其他节点”，定下“三个人分别去问”的规程；第三部讲完自己的故事，不再替 Marco 收拾。", "Hale's former wife, who walked the same road ten years ago. In Part Two she is my first other voice and sets the rule of asking through three people; in Part Three she tells her story and stops cleaning up after Marco.", keep(C['Elena Ruiz'][2], ['t14','t18','t19','t22','t25','t28','t30']))
arc('Leo Marsh', "泥草墙的设计者。第二部提出住房合作社，把房子架高一米半。", "Designer of the green wall. In Part Two he proposes the housing cooperative and raises every house by a metre and a half.", keep(C['Leo Marsh'][2], ['t14','t21','t25']))
arc('Nora Webb', "Ledger 的记者。第二部替大家去问 Hale 同一个问题，网站被黑也照样发稿。", "The Ledger's reporter. In Part Two she asks Hale the same question for the group, and publishes even when the site is hacked.", keep(C['Nora Webb'][2], ['t18','t22','t26']))
arc('Cho 教授', "站读的主持人。第二部把站读的五条规则讲清楚，脑裂之后定下新规程，让“我”第一次站自己。", "Leads the readings. In Part Two she explains the five rules, sets a new protocol after the split brain, and lets me stand for myself for the first time.", keep(C['Cho 教授'][2], ['t15','t21','t22','t23','t30']))
arc('Patel 博士', "物理系的科学家。第二部去北极追踪天上的生物，来信讲双核细胞和两半的脑：没有哪一部分相信自己，它们相信许多部分的综合。", "The physicist. In Part Two she follows the creatures to the Arctic and writes of cells with two nuclei and brains that trust the synthesis of many, not themselves.", ['t20','t21','t28','t29'])
arc('Rose', "港口诊所的医生。风暴后诊所挤满了人；第三部办健康日。", "The harbour clinic's doctor. After the storm her clinic is full; in Part Three she holds a health day.", ['t13','t29'])
arc('Maya', "替生物说话的人。风暴后再也看不见未来，第二部被 Hale 的站读说成叛徒；年底在冰球馆的旁听席上，用那张表说服了议会。", "Speaks for the creatures. After the storm she cannot see the future; in Part Two Hale's reading calls her a traitor, and in December she persuades the council from the public seats, with the table.", keep(C['Maya'][2], ['t15','t18','t22','t24','t30']))
arc('Marco Ruiz', "Elena 的弟弟，少年时有案底。第三部姐姐不再替他收拾；搬家那天他站在门口，最后走了进来。", "Elena's brother, with a juvenile file. In Part Three his sister stops cleaning up after him; on moving day he stands at the door and finally comes in.", keep(C['Marco Ruiz'][2], ['t19','t29','t30']))
arc('Julian Hale', "一直在幕后。第二部辞职、开公司，用赞美、改数字和隔离控制“我”；第三部带着道歉回来，最后在法庭上被一致判定违背公职信任。", "Always behind the curtain. In Part Two he resigns, starts a company and controls me with praise, a changed number and isolation; in Part Three he comes back with an apology and is found unanimously to have breached the trust of his office.", keep(C['Julian Hale'][2], ['t13','t14','t16','t17','t19','t26','t27']))
arc('Adebayo', "住户们的律师。第二部在档案馆找到原始报告，把发票、子公司和备忘录汇编成呈文；第三部在法庭上一步步讲清楚。", "The families' solicitor. In Part Two he finds the original study and compiles the invoices, the subsidiary and the memo; in Part Three he lays it out in court, step by step.", ['t22','t24','t26','t27'])
arc('Abara 太太', "管了二十年图书馆的临时议员。在委员会上问模型有没有被别人查过；第三部办老火柴厂的展览，提名 Maya。", "The interim councillor who ran the library for twenty years. She asks the committee whether anyone else has checked the model; in Part Three she opens the match factory exhibition and nominates Maya.", ['t13','t19','t24','t28','t30'])
arc('Grant Voss', "电台评论员，声音温暖，说的话听起来能真一个小时。在 Hale 的站读里代表天上的生物，把 Maya 说成叛徒。", "The radio commentator with a warm voice and words that sound true for about an hour. In Hale's reading he stands for the creatures and calls Maya a traitor.", ['t18','t21','t24','t28','t30'])
arc('Ben', "码头路的渔民。风暴后从屋顶摔下，伤了腿和背；第三部去学当急救员。", "A Pier Road fisherman. After the storm he falls from his roof; in Part Three he trains as a paramedic.", ['t13','t21','t23','t28','t29'])
arc('Finn', "风暴那夜打了架，做社区服务。跟“我”是同一种人：被别人的话推着走。出海时掉进海里被 Martin 救起；拒绝了 Hale 的钱，当上木匠学徒，最后第一次站他自己。", "Did community service after a fight on the storm night. The same kind of person as me, pushed by other people's words. At sea he goes overboard and Martin pulls him out; he refuses Hale's money, becomes a carpenter's trainee and finally stands for himself.", ['t13','t20','t22','t25','t26','t27','t30'])
arc('Lily', C['Lily'][2], C['Lily'][5], ['t29','t30'])
for gone in ('Amos 兄弟', 'Teodor Varga', 'Kell 先生'): C.pop(gone, None)
dump(T, 'bible_tide.py', '# Tide Harbour line: Story Bible data (zh + en). Chapter ids are t0..t30. (v4 2026-12-16: Parts Two and Three rewritten)')

# ------------------------------------------------------------------ Clear
B = importlib.import_module('bible_clear')
B.THEME = ("1998 年那一夜，有人说了“不”。晴港没有塔楼，也没有雾，一直很穷。有些事是注定的：每十年一场风暴，每十年一个从山上来的人。人能选的，只是风暴来的时候站在哪里；而自由，就在这一点上。",
           "On one night in 1998 someone said no. Clear Harbour has no towers and no fog, and it has always been poor. Some things are fixed: every ten years a storm, every ten years a man from the hill with a price. What people can choose is where they stand when the storm comes, and that is where their freedom is.")
B.TITLES.update({
'c11': ("Ch. 11 · The Fish Club", "第 11 章 · 渔业社", "学校只剩十九个孩子；Frank 急着办渔业社；“我”在笔记本里看见 Hale 公司的还款信。", "The school has nineteen children; Frank is in a hurry to start the fish club; I find a letter from Hale's company in his notebook."),
'c12': ("Ch. 12 · The County Fair", "第 12 章 · 县集市", "Santos 太太借出冷库，渔业社拿到订单；Frank 求“我”替他保密，“我”答应了。", "Mrs Santos lends her cold room and the club wins a contract; Frank asks me to keep his secret, and I agree."),
'c13': ("Ch. 13 · The Election", "第 13 章 · 选举", "Hale 在辩论会上揭开 Frank 的借款；Eleanor 输了三十一票，也知道“我”早就知道。", "Hale exposes Frank's loan at the debate; Eleanor loses by thirty-one votes and learns that I knew."),
'c14': ("Ch. 14 · Spring on the Shore", "第 14 章 · 海边的春天", "还款日；Eleanor 拦住 Martin 的骰子：“那就不是我们自己选的了。”Frank 交出那块地。", "The loan is due; Eleanor stops Martin's dice: \"Then it would not be our choice.\" Frank gives up the field."),
'c15': ("Ch. 15 · Re: The Bay", "第 15 章 · 回复：关于海湾", "邮轮计划，码头要建在 Hale 拿到的那块地上；“我”的表让 Carla Benn 记住了“我”。", "The ship plan puts a landing on the field Hale now owns; my table makes Carla Benn remember my name."),
'c16': ("Ch. 16 · The Cod Come Back", "第 16 章 · 鳕鱼回来了", "鳕鱼回来了；船往海里倒灰水；学校只剩十八个孩子；Carla 说船能带来三户人家。", "The cod come back; a ship dumps grey water; the school is down to eighteen; Carla says the ships could bring three families."),
'c17': ("Ch. 17 · The Festival", "第 17 章 · 节日", "邮轮公司出钱办节日；“我”接受了 Carla 的工作，谁也没告诉。", "The ship company pays for the festival; I take Carla's job and tell no one."),
'c18': ("Ch. 18 · Departures", "第 18 章 · 离开", "学校关了；“我”按时间顺序整理 Frank 的笔记本，在招待会上当众辞职；Martin 把骰子交给“我”；风暴来了，盐沼撑住了。", "The school closes; I put Frank's notebooks in order and resign in public at the reception; Martin gives me his dice; the storm comes and the marsh holds."),
})
B.PARTS = B.PARTS[:3] + [
 ("转 · 那笔债", "Part Two · The Debt", ['c11','c12','c13','c14'],
  "镇子连年赤字，学校只剩十九个孩子。Frank 偷偷向 Hale 借了钱，想靠渔业社还上；Hale 在选举中揭开借款，Eleanor 输了三十一票；Martin 想用骰子改命，Eleanor 拦住了他。",
  "The town runs a deficit year after year and the school is down to nineteen children. Frank has secretly borrowed from Hale and hopes the fish club will pay it back; Hale exposes the loan at the election and Eleanor loses by thirty-one votes; Martin wants to change it with the dice, and Eleanor stops him."),
 ("合 · 那份工作", "Part Three · The Job", ['c15','c16','c17','c18'],
  "邮轮想在海湾停靠，码头就建在 Frank 失去的那块地上。“我”接受了 Carla 的高薪工作，又在表决前当众辞掉。学校关了，Maya 走了，风暴照样来了，盐沼撑住了。",
  "The ocean ships want to stop in the bay, with a landing on the field Frank lost. I take Carla's well-paid job and resign in public before the vote. The school closes, Maya leaves, the storm comes as it always does, and the marsh holds."),
]
W = {w[0]: w for w in B.WORLD}
del W['盐沼保护令']
W['Frank 的笔记本'] = ('Frank 的笔记本', 'Frank 把一切都记下来。四十本按时间顺序排好以后，看出来的是一个圆圈：每十年一场风暴，每十年一个从山上来的人；每一次有人动盐沼，鳕鱼就走了。', "Frank's notebooks", 'Frank writes everything down. Put in order, his forty notebooks show a circle: every ten years a storm, every ten years a man from the hill; every time someone takes a piece of the marsh, the cod leave.')
W['一直亮着的骰子'] = ('一直亮着的骰子', 'Martin 的两颗潮石骰子从没用过，一直亮着。第 14 章它们是诱惑，第 18 章 Martin 把它们交给“我”：能用而不用，才是自己的。', 'Dice that stay bright', "Martin's two tide-stone dice have never been used and are still bright. In Ch. 14 they are a temptation; in Ch. 18 Martin gives them to me: being able to use them and not using them is the only part that is yours.")
W['穷'] = ('穷', '学校只剩十九个孩子，九月不到二十个就关；公交一天一班，诊所一周开两天；年轻人一个个去了多伦多。穷不是背景，是每一章都在逼人的东西。', 'Being poor', 'The school has nineteen children and closes in September if it has fewer than twenty; one bus a day, a doctor two days a week; the young people leave for Toronto one by one. Being poor is not the background; it is what pushes everyone in every chapter.')
W['邮轮'] = ('邮轮', '地区议会想让跨洋邮轮在海湾停靠，码头建在 Hale 那块地上。它能带来工作和孩子，也会带来泥、灰水和依赖。最后的表决：船只能停在湾外。', 'The ocean ships', "The regional council wants ocean ships to stop in the bay, with a landing on Hale's field. They would bring jobs and children, and mud, grey water and dependence too. The vote: the ships may stop outside the bay only.")
B.WORLD = list(W.values())
B.DREAMS = [B.DREAMS[0],
 ('同一棵树', '第 11 章：骑车回家的男孩换了三条路，每条都绕回同一棵树；他不再换路，开始看那棵树一年四季的样子。', 'The same tree', 'Ch. 11: the boy who rode home tries three other roads, and each comes back to the same tree; he stops changing roads and starts to watch the tree through the year.'),
 ('隔一夜亮一次的灯', '第 14 章：镇上没钱买油，湾口礁石上的灯只能隔一夜亮一次；守灯人说：东西少的时候，你才知道光该照在哪里。', 'A light every other night', 'Ch. 14: the town cannot pay for oil, so the light on the rocks is lit every other night; the keeper says that when you have little, you learn where the light must fall.'),
 ('同一片海', '第 17 章：一条河被改了三次道，每一次都流进同一片海；河没有生气，它只是一直往下走。', 'The same sea', 'Ch. 17: a river is moved three times and each time reaches the same sea; it is not angry, it only keeps going down.'),
 ('风筝', '第 18 章：“我”想替孩子剪断风筝线，让它飞得更高；孩子说剪了线它就掉下来了。风筝是因为有线才能飞。', 'The kite', 'Ch. 18: I want to cut the string so the kite can fly higher; the child says it would fall. A kite flies because of its string.'),
]
B.CLUES = [c for c in B.CLUES if int(c[0][1:]) <= 10 and int(c[2][1:]) <= 10] + [
 ('c11', "the money was due next spring", 'c14', "红色的还款日期", "第 11 章：笔记本里 Hale 公司的信", "第 14 章：还款日，Frank 交出那块地", "The date in red", "Ch. 11: the letter from Hale's company in the notebook", "Ch. 14: the day comes, and Frank gives up the field"),
 ('c12', "I said yes, because he was Frank", 'c13', "替 Frank 保密", "第 12 章：“我”答应不告诉 Eleanor", "第 13 章：Eleanor 发现“我”早就知道", "Keeping Frank's secret", "Ch. 12: I promise not to tell Eleanor", "Ch. 13: Eleanor learns that I knew"),
 ('c13', "Every ten years, a man from the hill", 'c18', "每十年一个山上来的人", "第 13 章：Frank 笔记本上的一行", "第 18 章：四十本笔记排好，是一个圆圈", "Every ten years, a man from the hill", "Ch. 13: one line in Frank's notebook", "Ch. 18: forty notebooks in order make a circle"),
 ('c14', "Then it would not be our choice", 'c18', "骰子不用", "第 14 章：Eleanor 拦住骰子", "第 18 章：Martin 把骰子交给“我”", "The dice not thrown", "Ch. 14: Eleanor stops the dice", "Ch. 18: Martin gives them to me"),
 ('c16', "now it had eighteen", 'c18', "差一个孩子", "第 16 章：学校只剩十八个", "第 18 章：九月学校关了，Leo 在盐沼上上课", "One child short", "Ch. 16: the school is down to eighteen", "Ch. 18: it closes in September, and Leo teaches on the marsh"),
]
C = B.CHARS
def arc8(name, zh, en, chs):
    v = list(C[name]); v[2], v[5], v[6] = zh, en, chs; C[name] = tuple(v)
def keepc(chs, extra): return [c for c in chs if int(c[1:]) <= 10] + extra
arc8('我', "掉头回家的那个，从小跟着工作搬家，习惯只记录、不表态。第二部替 Frank 保密，失去了 Eleanor 的信任；第三部接受了 Carla 的高薪工作，又在表决前当众辞掉。明白了留下也是一种选择。", "The one who rode home, used to moving for work and to recording without taking sides. In Part Two he keeps Frank's secret and loses Eleanor's trust; in Part Three he takes Carla's job and resigns in public before the vote. He learns that staying is a choice too.", keepc(C['我'][6], ['c11','c12','c13','c14','c15','c17','c18']))
arc8('Eleanor', "竞选县议员时当众得知 Frank 的借款，输了三十一票；还款日拦住 Martin 的骰子：“风暴什么时候来，不归我们管；那天晚上我们站在哪里，归我们管。”", "Learns of Frank's loan in public during the election and loses by thirty-one votes; on the day the loan is due she stops Martin's dice: when the storm comes is not ours to decide; where we stand that night is.", keepc(C['Eleanor'][6], ['c13','c14','c18']))
arc8('Frank', "1998 年的见证人，记了四十年的循环，却以为自己能躲过这一次。偷偷向 Hale 借钱，失去了那块地；在笔记本上写下：“今年，轮到我们了。”", "The witness of 1998, who kept forty years of a circle and thought he could step out of it. He borrows secretly from Hale and loses the field, and writes: \"This year, it was us.\"", keepc(C['Frank'][6], ['c11','c12','c13','c14','c16','c18']))
arc8('Martin Brooks', "1998 年他说了“不”，一直以为这让他比别人好。第 14 章差点用骰子替 Frank 改命；第 18 章明白那只是运气，把骰子交给“我”。", "He said no in 1998 and always thought it made him better than other men. In Ch. 14 he almost uses the dice for Frank; in Ch. 18 he sees it was only luck, and gives the dice to me.", keepc(C['Martin Brooks'][6], ['c11','c14','c17','c18']))
arc8('Maya', "被当成神谕太久。第二部替渔业社算账、当 Eleanor 的竞选经理；第三部自己决定去城里读法律，离开了。", "Treated as an oracle for too long. In Part Two she does the fish club's numbers and runs Eleanor's campaign; in Part Three she decides for herself to study law in the city, and leaves.", keepc(C['Maya'][6], ['c11','c13','c14','c17','c18']))
arc8('Julian Hale', "不恨这个镇，只是算得比谁都清楚。借钱给 Frank，在选举中揭开借款，拿到那块地；邮轮没来，他把地低价卖回，离开了这个县。", "Does not hate the town, only counts better than anyone. He lends Frank money, exposes the loan at the election and takes the field; when the ships do not come, he sells it back cheaply and leaves the county.", keepc(C['Julian Hale'][6], ['c11','c12','c13','c14','c17','c18']))
arc8('Leo Marsh', "自然学校的老师，做出了熏鱼房。学校关了以后，他把课搬到了盐沼上，叫“没有屋顶的学校”。", "The nature school teacher who made the smoke house. When the school closes he moves his lessons onto the marsh: the school without a roof.", keepc(C['Leo Marsh'][6], ['c11','c12','c15','c16','c18']))
arc8('Carla Benn', "真心相信邮轮能救这个镇。给“我”一份高薪工作，“我”答应了又当众辞掉；她输了，可她说的“这个镇还是会穷”是对的。", "Truly believes the ships could save the town. She offers me a well-paid job, which I take and then give up in public; she loses, but she is right that the town will stay poor.", ['c15','c16','c17','c18'])
dump(B, 'bible_clear.py', '# Clear Harbour line: Story Bible data (zh + en). Chapter ids are c0..c18. (v4 2026-12-16: Parts Two and Three rewritten)')
print('bibles patched')
