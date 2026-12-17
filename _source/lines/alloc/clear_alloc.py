OLD="""association practical participant proportion instruction ideal compete reduction capable initiative venture shareholder mutual segment compound expenditure deficit exceed pension veteran invent innovation
county contest attraction attractive hunt crop mature mount convert extension expansion distinction numerous contemporary diversity minority racial intense damn rid depress substitute
conservative presidential legislation justice intention expose premise minor acquisition obligation restriction consult parallel constitute whilst allege presumably civilian sanction controversial institutional abortion
re promote representative reservation inspection consultation specialist mechanic fax council regional comply caution engage rationale bulletin enclose doubtful dependent supposedly
mineral nectar cod colony abundance scenic transoceanic emerge undergo reproduce eliminate utilization impart ration dump evenly arithmetic lessen origin
ceremony dedicate autograph magician animation workout teen curtain takeaway boredom tension tempt bet incredible remarkable favourable neutral performer comedian fascinate
responsible reception invitation attendee departure patrol diaper moreover typically reunification damper slide rearrange chronological fond impressionable unflattering""".split()
A = {
11: ("渔业社：赤字、学校只剩 19 个孩子、Frank 急着赚钱、Martin 投养老金",
 "association practical participant proportion instruction ideal compete reduction capable initiative venture shareholder mutual segment compound expenditure deficit pension invent innovation"),
12: ("县集市：比赛、Santos 太太和种族歧视、借冷库、拿到订单、替 Frank 保密",
 "county contest attraction attractive hunt crop mount convert extension expansion distinction numerous contemporary diversity minority racial intense damn rid substitute"),
13: ("选举：Eleanor 竞选、Hale 当众揭开借款、输了三十一票",
 "conservative presidential legislation justice intention expose premise minor consult parallel constitute whilst allege presumably civilian sanction controversial institutional abortion"),
14: ("海边的春天：还款日、Martin 的骰子、交出那块地、站读看见同一场风暴",
 "veteran exceed depress mature acquisition obligation restriction origin lessen arithmetic damper slide"),
15: ("回复：关于海湾：Carla 的邮轮计划、咨询会、检查",
 "re promote representative reservation inspection consultation specialist mechanic fax council regional comply caution engage rationale bulletin enclose doubtful dependent supposedly"),
16: ("鳕鱼回来了：盐沼、试航倒灰水、限水、学校差一个孩子",
 "mineral nectar cod colony abundance scenic transoceanic emerge undergo reproduce eliminate utilization impart ration dump evenly"),
17: ("节日：邮轮出钱办节日、Carla 的工作、“我”答应了",
 "ceremony dedicate autograph magician animation workout teen curtain takeaway boredom tension tempt bet incredible remarkable favourable neutral performer comedian fascinate"),
18: ("离开：招待会、笔记本、当众辞职、学校关了、Martin 交出骰子、风暴",
 "responsible reception invitation attendee departure patrol diaper moreover typically reunification rearrange chronological fond impressionable unflattering"),
}
from collections import Counter
c=Counter(w for _,(d,ws) in A.items() for w in ws.split())
print('dups',[w for w in c if c[w]>1],'missing',[w for w in OLD if w not in c],'extra',[w for w in c if w not in OLD])
for k,(d,ws) in A.items(): print(k,len(ws.split()))
