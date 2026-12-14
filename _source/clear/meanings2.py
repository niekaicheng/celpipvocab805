RAW = """
association|n. 协会，社团；联系
practical|adj. 实际的，实用的
participant|n. 参与者
proportion|n. 比例
instruction|n. 说明，指示
ideal|adj. 理想的
compete|v. 竞争
reduction|n. 减少，降低
capable|adj. 有能力的
initiative|n. 主动性；新举措
venture|n. 冒险生意，风险投资
shareholder|n. 股东
mutual|adj. 相互的，共同的
segment|n. 部分，段
compound|n. 混合物；v. 使加剧
expenditure|n. 开支，支出
deficit|n. 赤字，亏空
exceed|v. 超过
pension|n. 养老金，退休金
veteran|n. 老手；老兵
invent|v. 发明
innovation|n. 创新，革新
county|n. 县
contest|n. 比赛，竞赛
attraction|n. 景点；吸引力
attractive|adj. 有吸引力的，好看的
hunt|n./v. 寻找；打猎
crop|n. 庄稼，作物
mature|adj. 成熟的
mount|v. 安装，固定；爬上
convert|v. 转变，改建
extension|n. 延伸，扩展部分
expansion|n. 扩张，扩大
distinction|n. 荣誉；差别
numerous|adj. 很多的
contemporary|adj. 当代的
diversity|n. 多样性
minority|n. 少数；少数族裔
racial|adj. 种族的
intense|adj. 强烈的，剧烈的
damn|int. 该死（粗话）
rid|v. 摆脱，除掉（get rid of）
depress|v. 使消沉；使降低
substitute|n. 替代品
conservative|adj./n. 保守的（人）
presidential|adj. 总统的
legislation|n. 法规，立法
justice|n. 公正，公道；司法
intention|n. 打算，意图
expose|v. 揭露，曝光
premise|n. 前提
minor|adj. 次要的，小的
acquisition|n. 收购，获得
obligation|n. 义务，责任
restriction|n. 限制
consult|v. 征求意见，咨询
parallel|adj. 平行的；相似的
constitute|v. 构成，组成
whilst|conj. 同时，当……时（英式）
allege|v. 声称，指控
presumably|adv. 大概，想必
civilian|n. 平民
sanction|v./n. 处罚，制裁
controversial|adj. 有争议的
institutional|adj. 机构的，制度的
abortion|n. 堕胎
"""
M2 = {}
for l in RAW.strip().split('\n'):
    w, m = l.split('|', 1); M2[w.strip()] = m.strip()
