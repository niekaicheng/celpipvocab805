A = {
13: ("水退之后：码头路修复、Tom 的厨房当食堂、Rose 的诊所挤满受伤和生病的人、Hale 辞职",
 "casualty restoration severely instantly disposal interim resignation subsidy scramble tray flour sauce naval outbreak onset acute specimen incidence antibiotic fatal dreadful grim headache sore limb timber tile haul lorry"),
14: ("那份工作：Hale 的新公司、双倍薪水和赞美、收购计划公布",
 "resume qualification prospective corporate sector sponsor pitch premium deduction discretionary contract accommodation dime compliment courtesy wit splendid fabulous flawlessly admiration authentic municipal mandatory advisory bureaucracy bureau aide quota substandard"),
15: ("第一次站读：Cho 讲规则、看见另外两个自己",
 "utterance denote analogy paradigm conceive evoke symbolic peculiar bizarre clarity arbitrary locus induction interestingly thesis critique consecutive invariably amplitude axis equilibrium feather scent dim sacred secular doctrine utter"),
16: ("洪水模型：数据、参数被改、“你记错了”",
 "numerical quantitative variance coefficient regression computation substitution magnitude velocity diameter dense benchmark fluctuation precision peripheral overlap align gauge aggregate derivative simulation reservoir valve canal junction shaft assertion alteration"),
17: ("两面说：搬出阁楼、搬进 Hale 找的公寓、隔离",
 "dignity sentiment hostility aggression impulse restraint dilemma obsession maturity gossip wardrobe garment vest knit sew tuck strap clutch cling luggage lodge lounge rack prop hanger stack shed implicit unwittingly"),
18: ("被污染的站读：Voss 的电台、山上的说辞、Maya 被当成叛徒",
 "rhetoric propaganda commentator commentary endorsement sway vocal faction partisan cult missionary preach proclaim militant ideological fringe freak primitive tribal herd burial tribute nationalist chapel conspiracy hostage explosive abide"),
19: ("时冷时热：“我”在议会讲模型；Elena 讲她的婚姻",
 "parliamentary legislature amend enact abolish veto hierarchy subordinate concession autonomy unify inclusion racism feminist accordance validity custody parental maternal juvenile sting slam shrug spite tease mortify blush disciplinary"),
20: ("向北航行：Martin、Finn、Dr Patel，掉进海里，找回原始笔记",
 "excursion atlas arctic continental maritime elevation rocky anchor overboard garrison combustion propulsion hazardous dialect trophy novice weary yearn immerse encounter foresee subside vigorously promptly akin everlasting aboard cargo coastal"),
21: ("脑裂：两次站读画面相反；Patel 从北边寄来的信讲生物的身体",
 "chromosome enzyme membrane plasma nucleus tumor variant mutation neuron neural synthesis transplant fusion dual albeit amid whatsoever indirect marginal confrontation stagger dash batter stab lexical syntactic semantic vowel conjunction"),
22: ("新规程：Adebayo 的文件、三个人分别去问 Hale、Nora 被黑",
 "solicitor statute statutory liable prosecute judicial allegedly scrutiny disclosure memo compile invoice receipt subsidiary affiliate trustee purchaser archive submission justification anonymous circulate collaboration deliberate differentiate surveillance scout thorough hack"),
23: ("站自己：三个我投票，加上原始笔记",
 "realization optimism pragmatic spontaneous constrain exert accustom lengthy creator quest handicap orchestra cord rod hatch lid streak legendary instrumental brutal adverse corps ram bust foremost decisive contingent entail"),
24: ("初雪：市议会表决，当众说出参数被改，合作社赢了",
 "nominate nominee electoral constituency constituent slate arena chant parade petition momentum clergy assembly genuine desirable scarce drastically readily remarkably advent downfall undertaking prosperity slump incur rig divert practically"),
25: ("开工：合作社动工、估价、Tom 拒绝特许经营、Finn 当学徒",
 "carpenter lumber contractor scaffold serial manufacture merchandise brochure coordinator faculty punctuality division cabinet commence embark pave elevate inspect supervise supervision terminate trainee specialty generic appraisal franchise subscription cultivate overhaul layout"),
26: ("回头：Hale 从国外回来，带着道歉",
 "entice adore agonize indulge instill aptly vigorous patronize overhear exaggerate presume absurd chap thou pint prince coup exile frontier shuttle embassy bastard crap oak scenery defer fetch discard"),
27: ("审判",
 "lawsuit trial fraudulent penalize entitle abuse nuisance protest liberal unanimous status_quo justify merit objectively undermine institution verbal premier refute ramification discrepancy breach arguably stern critically independently tribunal caption"),
28: ("Elena：她怎么离开的；图书馆里老火柴厂的展览；Patel 回来讲生物",
 "cope ordeal alienation mercy dedication relieve profound distraction psychiatric phosphorus sulphur contaminate ignite splinter aspen matchbook emancipation censorship advocacy opinionated exaggeration converse mammal stroll vet recipient outlive outgrow terminology"),
29: ("搬家：新房子、Rose 给老人做检查、收获派对",
 "spinal arthritis cavity mastication paramedic contagion microbiome probiotic susceptibility deterioration adversely ineffective stimulate pierce syndrome prevalence antibody epidemic appall compost orchard poultry sanitation hydro inhabit plow cactus superintendent"),
30: ("阁楼：一年后的小风暴、路上的车、圣诞派对、最后一次站读",
 "windshield hood rim motorist steer overturn inflate clog grime rub rip cab artistry flip retreat salsa bouquet skater masquerade suburbia suburbanization theme curl cram marginally athletic adaptation compact dispose"),
}
old=open('tide_old.txt').read().split()
used=[w for _,(d,ws) in A.items() for w in ws.split()]
from collections import Counter
c=Counter(used)
print('dups',[w for w in c if c[w]>1])
print('missing',[w for w in old if w not in c])
print('extra',[w for w in c if w not in old])
for k,(d,ws) in A.items(): print(k,len(ws.split()))
