// =========================================================================
// CELPIP 阅读与词汇内容数据文件 (content.js)
// 包含：
//   1. PASSAGES        - 全部 29 篇英文文章、中文翻译及核心词汇表
//   2. EXTRA_SENTENCES - 词汇闯关专属非原文拓展例句库
// =========================================================================

window.CELPIP_CONTENT = window.CELPIP_CONTENT || {};

const PASSAGES = [
  {
    id: 'p1',
    translations: [
      "在快速扩张的大都市中，老化的基础设施往往难以跟上人口增长的步伐。近期，市政当局提出了一项全市范围的计划，旨在翻新主要交通走廊，并将额外税收分配给可持续的通勤方式。虽然支持者赞同这一倡议，认为更好的便利设施将促进经济繁荣并减轻交通中断，但几位市议员仍持怀疑态度。",
      "反对者声称，强制规定的押金以及郊区高速公路更高的通行费，将给日常通勤者带来不公平的经济限制。此外，初步预测显示，施工延误可能会对邻近地区的小企业造成严重破坏，导致客流量减少甚至骤降。鉴于这些异议，监管机构承诺将进行透明的审查程序。利益相关者将受邀参加下个月的公开大会，以调和不同观点，确保最终决议既可行又公平。"
    ],
    tab: 'Passage 1 · 市政与交通',
    title: 'Municipal Infrastructure & Public Transit',
    subtitle: '市政规划与公共交通（CELPIP Reading Part 3/4 风格）',
    paragraphs: [
      'In rapidly growing metropolises, aging infrastructure often struggles to keep pace with population growth. Recently, the municipality proposed a citywide plan to renovate major transit corridors and allocate additional revenue toward sustainable commuting options. While proponents applaud the initiative, arguing that better amenities will foster economic prosperity and mitigate traffic disruption, several councillors remain skeptical.',
      'Opponents claim that the mandated deposit and higher tolls on suburban highways will impose an unfair financial constraint on daily commuters. Furthermore, preliminary projections indicate that construction delays could wreak havoc on small businesses in the vicinity, causing customer foot traffic to dwindle or plunge abruptly. In light of these objections, the regulator promised a transparent review process. Stakeholders will be invited to a public convention next month to reconcile differing perspectives and ensure the final resolution is both feasible and equitable.'
    ],
    vocab: [
      { word: 'metropolises', meaning: '大城市，大都会' },
      { word: 'infrastructure', meaning: '基础设施' },
      { word: 'municipality', meaning: '市政当局，自治市' },
      { word: 'citywide', meaning: '全市范围的' },
      { word: 'renovate', meaning: '翻新，修复' },
      { word: 'allocate', meaning: '分配，拨出' },
      { word: 'revenue', meaning: '税收，财政收入' },
      { word: 'sustainable', meaning: '可持续的' },
      { word: 'proponents', meaning: '支持者，倡导者' },
      { word: 'applaud', meaning: '赞同，称赞' },
      { word: 'amenities', meaning: '便利设施' },
      { word: 'foster', meaning: '促进，培养' },
      { word: 'mitigate', meaning: '减轻，缓和' },
      { word: 'disruption', meaning: '中断，扰乱' },
      { word: 'councillors', meaning: '市议员' },
      { word: 'skeptical', meaning: '持怀疑态度的' },
      { word: 'mandated', meaning: '强制规定的' },
      { word: 'deposit', meaning: '押金，保证金' },
      { word: 'tolls', meaning: '通行费' },
      { word: 'suburban', meaning: '郊区的' },
      { word: 'impose', meaning: '强加，征收' },
      { word: 'constraint', meaning: '限制，约束' },
      { word: 'preliminary', meaning: '初步的' },
      { word: 'projections', meaning: '预测，推断' },
      { word: 'wreak havoc', meaning: '造成严重破坏' },
      { word: 'vicinity', meaning: '邻近地区，周边' },
      { word: 'dwindle', meaning: '逐渐减少' },
      { word: 'plunge', meaning: '骤降，暴跌' },
      { word: 'abruptly', meaning: '突然地' },
      { word: 'in light of', meaning: '鉴于，考虑到' },
      { word: 'objections', meaning: '反对，异议' },
      { word: 'regulator', meaning: '监管机构' },
      { word: 'transparent', meaning: '透明的，公开的' },
      { word: 'stakeholders', meaning: '利益相关者' },
      { word: 'convention', meaning: '大会，会议' },
      { word: 'reconcile', meaning: '调和，使一致' },
      { word: 'resolution', meaning: '决议，解决方案' },
      { word: 'feasible', meaning: '可行的' },
      { word: 'equitable', meaning: '公平合理的' }
    ]
  },
  {
    id: 'p2',
    translations: [
      "为了在竞争激烈的细分市场中胜过对手，企业必须不断设计创新策略，而不是依赖过时的惯例。上个季度，我们的前任将大笔盈余挥霍在奢侈的营销活动上，这些活动被证明是徒劳的，且对净盈利有害。",
      "当新任企业家接手时，她实施了一项严格的制度来整合运营并遏制过度开支。通过重新评估每一项预算支出并削减不必要的浪费，公司逐步恢复了财务纪律，为下一阶段的稳定增长打下了坚实基础。"
    ],
    tab: 'Passage 2 · 商业策略与财务',
    title: 'Business Strategy & Financial Discipline',
    subtitle: '商业策略、成本控制与财务整顿（CELPIP Reading Part 2/3 风格）',
    paragraphs: [
      'To outperform rivals in a competitive niche market, companies must constantly devise innovative tactics rather than relying on obsolete conventions. Last quarter, our predecessor squandered a significant surplus on extravagant campaigns that proved unproductive and detrimental to the bottom line.',
      'When the new entrepreneur took over, she implemented a stringent regimen to consolidate operations and curb excess spending. By re-evaluating every budget item and cutting unnecessary waste, the firm gradually restored financial discipline and built a solid foundation for its next phase of sustainable growth.'
    ],
    vocab: [
      { word: 'outperform', meaning: '胜过，表现优于' },
      { word: 'niche market', meaning: '细分市场，利基市场' },
      { word: 'devise', meaning: '设计，想出' },
      { word: 'tactics', meaning: '策略，战术' },
      { word: 'obsolete', meaning: '过时的，淘汰的' },
      { word: 'conventions', meaning: '惯例，常规' },
      { word: 'predecessor', meaning: '前任' },
      { word: 'squandered', meaning: '挥霍，浪费' },
      { word: 'surplus', meaning: '盈余，结余' },
      { word: 'extravagant', meaning: '奢侈的，铺张的' },
      { word: 'unproductive', meaning: '徒劳的，无成效的' },
      { word: 'detrimental', meaning: '有害的，不利的' },
      { word: 'bottom line', meaning: '净盈利，底线' },
      { word: 'entrepreneur', meaning: '企业家，创业者' },
      { word: 'implemented', meaning: '实施，执行' },
      { word: 'stringent', meaning: '严格的，严厉的' },
      { word: 'regimen', meaning: '制度，规范' },
      { word: 'consolidate', meaning: '整合，巩固' },
      { word: 'curb', meaning: '遏制，控制' },
      { word: 'excess', meaning: '过度的' }
    ]
  },
  {
    id: 'p3',
    translations: [
      "为了重振日常运营，新管理层指定了一支胜任的团队来监督企业内网，并招募多才多艺的学徒。管理层没有掩盖内部的不满，而是采取了自信果断又不失同情心的态度，向员工保证每位尽本分的成员都会获得公平的报酬。",
      "尽管起初有些员工不情愿地服从，但结构化的入职培训和清晰的责任制很快见了成效。六个月内，公司的团队士气与业绩双双实现反弹，超越了最初的目标，并保留了更大的市场占有率。"
    ],
    tab: 'Passage 3 · 职场团队与管理',
    title: 'Workplace Dynamics & Team Management',
    subtitle: '团队管理、入职培训与绩效反弹（CELPIP Reading Part 2/3 风格）',
    paragraphs: [
      'To revitalize daily operations, management designated a competent team to oversee the company intranet and recruit versatile apprentices. Instead of glossing over internal grievances, leaders adopted an assertive yet compassionate approach, assuring staff that every member who pulls their weight will receive fair compensation.',
      'Although some employees grudgingly complied at first, the structured orientation and clear accountability quickly paid off. Within six months, both team morale and business performance rebounded, surpassing initial targets and retaining a larger market share.'
    ],
    vocab: [
      { word: 'designated', meaning: '指定，委派' },
      { word: 'competent', meaning: '胜任的，有能力的' },
      { word: 'oversee', meaning: '监督，监管' },
      { word: 'company intranet', meaning: '企业内网' },
      { word: 'recruit', meaning: '招募，招聘' },
      { word: 'versatile', meaning: '多才多艺的，多面手的' },
      { word: 'apprentices', meaning: '学徒，实习生' },
      { word: 'glossing over', meaning: '掩盖，轻描淡写' },
      { word: 'grievances', meaning: '不满，委屈，申诉' },
      { word: 'assertive', meaning: '自信果断的' },
      { word: 'compassionate', meaning: '富有同情心的' },
      { word: 'pulls their weight', meaning: '尽本分，做好分内工作' },
      { word: 'compensation', meaning: '报酬，补偿' },
      { word: 'grudgingly complied', meaning: '不情愿地服从' },
      { word: 'orientation', meaning: '入职培训，方向' },
      { word: 'accountability', meaning: '责任制，问责' },
      { word: 'paid off', meaning: '见成效，得到回报' },
      { word: 'rebounded', meaning: '反弹，回升' },
      { word: 'surpassing', meaning: '超越' },
      { word: 'retaining', meaning: '保留，保持' },
      { word: 'market share', meaning: '市场占有率' }
    ]
  },
  {
    id: 'p4',
    translations: [
      "现代医学研究假定，长寿很大程度上取决于持续的日常习惯，而非激烈的短期干预。当人们遭受慢性疲劳或小病困扰时，医生通常会开止痛药来缓解不适；然而，单靠药物解决方案很少足以维持长期的活力。",
      "整体健康方案包含适度运动、个人卫生以及滋养细胞和呼吸功能的营养物质。例如，长期压力会提高皮质醇水平，从而损害新陈代谢效率，使身体容易受到感染。即使是轻微的损伤——如瘀伤、擦伤或划伤——也需要抗菌护理和妥善包扎，以防并发症。同时，充足的补水有助于舒缓拉伤的肌肉，并防止认知感知能力恶化。将这些预防步骤纳入考虑，对于任何努力在老年依然保持健康繁荣的人来说都是至关重要的。"
    ],
    tab: 'Passage 4 · 健康与生活',
    title: 'Health, Wellness & Daily Habits',
    subtitle: '健康、医疗与日常习惯（CELPIP Reading Part 3/4 风格）',
    paragraphs: [
      'Modern medical research posits that longevity depends heavily on consistent daily habits rather than drastic, short-term interventions. When individuals suffer from chronic fatigue or ailments, physicians often prescribe analgesics to alleviate discomfort; however, pharmaceutical solutions alone are rarely sufficient to sustain long-term vitality.',
      'A holistic approach incorporates moderate exercise, hygiene, and nutrients that nourish cellular and respiratory functions. For instance, prolonged stress elevates cortisol levels, which can impair metabolic efficiency and leave the body vulnerable to infection. Even minor injuries—such as a bruise, graze, or gash—require antiseptic care and proper bandaging to prevent complications. Meanwhile, adequate hydration helps soothe strained muscles and prevent deterioration in cognitive perception. Taking these preventive steps into account is paramount for anyone striving to thrive well into old age.'
    ],
    vocab: [
      { word: 'posits', meaning: '假定，断定' },
      { word: 'longevity', meaning: '长寿' },
      { word: 'consistent', meaning: '持续的，一贯的' },
      { word: 'drastic', meaning: '激烈的，猛烈的' },
      { word: 'interventions', meaning: '干预，介入' },
      { word: 'ailments', meaning: '小病，微恙' },
      { word: 'prescribe', meaning: '开处方' },
      { word: 'analgesics', meaning: '止痛药，镇痛剂' },
      { word: 'alleviate', meaning: '缓解，减轻' },
      { word: 'pharmaceutical', meaning: '药物的，制药的' },
      { word: 'sustain', meaning: '维持，保持' },
      { word: 'holistic', meaning: '整体的，全面的' },
      { word: 'incorporates', meaning: '包含，融入' },
      { word: 'moderate', meaning: '适度的' },
      { word: 'hygiene', meaning: '卫生' },
      { word: 'nutrients', meaning: '营养物质' },
      { word: 'nourish', meaning: '滋养' },
      { word: 'cellular', meaning: '细胞的' },
      { word: 'respiratory', meaning: '呼吸的' },
      { word: 'cortisol', meaning: '皮质醇' },
      { word: 'impair', meaning: '损害，削弱' },
      { word: 'metabolic', meaning: '新陈代谢的' },
      { word: 'vulnerable', meaning: '脆弱的，易受影响的' },
      { word: 'bruise', meaning: '瘀伤，青肿' },
      { word: 'graze', meaning: '擦伤' },
      { word: 'gash', meaning: '划伤，深伤口' },
      { word: 'antiseptic', meaning: '抗菌的，防腐的' },
      { word: 'soothe', meaning: '舒缓，缓解' },
      { word: 'strained', meaning: '拉伤的，紧张的' },
      { word: 'perception', meaning: '感知，认知' },
      { word: 'into account', meaning: '纳入考虑' },
      { word: 'paramount', meaning: '至关重要的' },
      { word: 'striving', meaning: '努力，奋斗' },
      { word: 'thrive', meaning: '茁壮成长，健康繁荣' }
    ]
  },
  {
    id: 'p5',
    translations: [
      "保护水生和陆地生态已成为一项必要的全球目标。在许多沿海领域，不断上升的热量水平和工业残骸正威胁着本土物种，将脆弱的生物推向灭绝。例如，偷猎者和栖息地碎片化已经耗尽了灵长类动物的种群数量，而化学径流则破坏了沼泽生态系统中的光合作用。",
      "为了扭转这种衰退，保护区护林员和科学家正合作根除入侵寄生虫，并补充稀缺资源。通过研究从古老地壳中挖掘出的化石和遗迹，人类学家推断出早期社区如何在不耗尽氮储备的情况下开垦肥沃的土地。如今，合成材料通常腐蚀缓慢，造成不可逆的破坏；因此，政府必须对疏忽的企业实施严厉惩罚，并提倡能够使自然栖息地保持完好无损的共生做法。"
    ],
    tab: 'Passage 5 · 生态与科学',
    title: 'Environment, Conservation & Science',
    subtitle: '生态保护与科学探索（CELPIP Reading Part 4 风格）',
    paragraphs: [
      'Preserving aquatic and terrestrial ecology has become an imperative global objective. In many coastal realms, rising thermal levels and industrial debris threaten indigenous species, pushing vulnerable organisms toward extinction. For example, poachers and habitat fragmentation have depleted primate populations, while chemical runoff disrupts photosynthesis in marsh ecosystems.',
      'To counter this decline, conservation rangers and scientists are collaborating to eradicate invasive parasites and replenish scarce resources. By studying fossils and relics excavated from ancient crusts, anthropologists infer how early communities domesticated fertile land without exhausting nitrogen reserves. Today, synthetic materials often corrode slowly, causing irreversible damage; therefore, governments must enforce strict penalties on negligent corporations and advocate for symbiotic practices that leave natural habitats intact.'
    ],
    vocab: [
      { word: 'aquatic', meaning: '水生的' },
      { word: 'terrestrial', meaning: '陆地的，陆生的' },
      { word: 'ecology', meaning: '生态' },
      { word: 'imperative', meaning: '必要的，迫切的' },
      { word: 'objective', meaning: '目标' },
      { word: 'realms', meaning: '领域，界' },
      { word: 'thermal', meaning: '热的，热量的' },
      { word: 'debris', meaning: '残骸，碎片，垃圾' },
      { word: 'indigenous', meaning: '本土的，原生的' },
      { word: 'organisms', meaning: '生物，有机体' },
      { word: 'poachers', meaning: '偷猎者' },
      { word: 'depleted', meaning: '耗尽，使枯竭' },
      { word: 'primate', meaning: '灵长类动物' },
      { word: 'photosynthesis', meaning: '光合作用' },
      { word: 'marsh', meaning: '沼泽，湿地' },
      { word: 'rangers', meaning: '护林员' },
      { word: 'eradicate', meaning: '根除，消灭' },
      { word: 'parasites', meaning: '寄生虫' },
      { word: 'replenish', meaning: '补充，重新装满' },
      { word: 'scarce', meaning: '稀缺的，匮乏的' },
      { word: 'relics', meaning: '遗迹，遗物' },
      { word: 'excavated', meaning: '挖掘，发掘' },
      { word: 'crusts', meaning: '地壳，外壳' },
      { word: 'anthropologists', meaning: '人类学家' },
      { word: 'infer', meaning: '推断，推论' },
      { word: 'domesticated', meaning: '驯化，开垦' },
      { word: 'fertile', meaning: '肥沃的' },
      { word: 'nitrogen', meaning: '氮' },
      { word: 'synthetic', meaning: '合成的，人造的' },
      { word: 'irreversible', meaning: '不可逆的' },
      { word: 'negligent', meaning: '疏忽的，失职的' },
      { word: 'advocate', meaning: '提倡，拥护' },
      { word: 'symbiotic', meaning: '共生的' },
      { word: 'intact', meaning: '完好无损的' }
    ]
  },
  {
    id: 'p6',
    translations: [
      "当一起备受瞩目的数据外泄事件曝光了机密客户记录时，公众惊骇地得知，该公司试图掩盖这一缺陷，而不是立即发出警告。不久之后，一名律师提出了正式控告，指控高管存在疏忽并违反了行业法规。在审问过程中，一名曾在此寄宿的人员和一名学徒作证称，管理层曾提供贿赂以让关键证人保持沉默，这一说法引发了激烈的争论。",
      "尽管辩方试图将这起诉讼驳回为单纯的误会，但公诉人认为正当程序要求全面追究责任。法官行使了严格的自由裁量权，警告称任何试图扭曲证据或藐视法庭命令的人都将面临严厉的惩罚。最终，陪审团拒绝宣判主要嫌疑人无罪，作出了对该公司造成毁灭性打击的裁决。评论人士赞扬了这一结果，指出权宜之计无法取代真正的正直。"
    ],
    tab: 'Passage 6 · 法律与争议',
    title: 'Legal Disputes, Ethics & Due Process',
    subtitle: '法律诉讼、职业道德与正当程序（CELPIP Reading Part 3/4 风格）',
    paragraphs: [
      'When a high-profile data breach exposed confidential client records, the public was dismayed to learn that the company had tried to conceal the defect rather than issue an immediate warning. Soon after, an attorney filed a formal accusation, alleging that executives were negligent and had violated industry regulations. During the interrogation, a former boarder and an apprentice testified that management had offered a bribe to silence a key witness, a claim that sparked intense controversy.',
      'Although the defense tried to dismiss the lawsuit as a mere misunderstanding, the prosecutor argued that due process required full accountability. The judge exercised strict discretion, warning that anyone who tried to distort evidence or defy court orders would face stiff penalties. Ultimately, the jury refused to acquit the primary suspect, handing down a verdict that served as a crushing blow to the firm. Critics applauded the outcome, noting that a band-aid solution cannot replace genuine integrity.'
    ],
    vocab: [
      { word: 'data breach', meaning: '数据外泄，数据泄露' },
      { word: 'dismayed', meaning: '惊骇的，沮丧的' },
      { word: 'conceal', meaning: '隐藏，掩盖' },
      { word: 'defect', meaning: '缺陷，漏洞' },
      { word: 'attorney', meaning: '律师' },
      { word: 'accusation', meaning: '控告，指控' },
      { word: 'negligent', meaning: '疏忽的，失职的' },
      { word: 'interrogation', meaning: '审问，讯问' },
      { word: 'boarder', meaning: '寄宿生，寄宿者' },
      { word: 'apprentice', meaning: '学徒，新手' },
      { word: 'bribe', meaning: '贿赂' },
      { word: 'controversy', meaning: '争论，争议' },
      { word: 'dismiss', meaning: '驳回，不予理会' },
      { word: 'prosecutor', meaning: '公诉人，检察官' },
      { word: 'due process', meaning: '正当程序' },
      { word: 'discretion', meaning: '自由裁量权，谨慎' },
      { word: 'distort', meaning: '扭曲，歪曲' },
      { word: 'defy', meaning: '藐视，违抗' },
      { word: 'stiff', meaning: '严厉的，沉重的' },
      { word: 'acquit', meaning: '宣判无罪' },
      { word: 'verdict', meaning: '裁决，判决' },
      { word: 'crushing blow', meaning: '毁灭性打击' },
      { word: 'band-aid solution', meaning: '权宜之计，治标不治本的办法' },
      { word: 'integrity', meaning: '正直，诚信' }
    ]
  },
  {
    id: 'p7',
    translations: [
      "搬进安静的小屋或郊区住处往往伴随着意想不到的家务。去年秋天，暴雨过后我们的地下室变得潮湿，导致木质门框膨胀，屋内一片杂乱。更糟糕的是，厨房小卖部附近出现了一只蟑螂，浴室的水龙头也开始定期漏水。我们意识到，忽视这些小问题只会让房屋进一步恶化。",
      "我们没有因维修昂贵而畏缩，而是决定系统地处理这些问题。我们雇了一位可靠耐劳的承包商，尽管早晨寒冷，他来时依然显得生机勃勃。他检查了每一个通风口和保险丝，向我们保证供暖系统与现代标准兼容。到了下午，破旧的管道更换完毕，公共门廊也一尘不染。邻居们甚至顺道送来了热乎乎的小圆面包和焦糖点心——这一体贴的举动让我们立刻有了家的感觉。"
    ],
    tab: 'Passage 7 · 社区与居家',
    title: 'Neighborhood Life & Home Maintenance',
    subtitle: '社区生活、房屋维护与邻里日常（CELPIP Reading Part 1/2 风格）',
    paragraphs: [
      'Moving into a quiet cottage or suburban dwelling often comes with unexpected chores. Last autumn, our basement became damp after heavy rains, leaving the wooden doorway swollen and in complete disarray. To make matters worse, a cockroach was spotted near the kitchen canteen, and the bathroom faucet began to leak at fixed intervals. We realized that ignoring these minor issues would only cause the property to deteriorate further.',
      'Rather than balking at the costly repairs, we decided to tackle them systematically. We hired a durable contractor who arrived looking chipper despite the chilly morning. He checked every vent and electrical fuse, assuring us that the heating system was compatible with modern standards. By afternoon, the worn out pipes were replaced, and the communal porch was spotless. Our neighbors even dropped by with warm buns and caramel treats—a thoughtful gesture that made us feel right at home.'
    ],
    vocab: [
      { word: 'cottage', meaning: '小屋，村舍' },
      { word: 'dwelling', meaning: '住处，住宅' },
      { word: 'damp', meaning: '潮湿的' },
      { word: 'doorway', meaning: '门口，门框' },
      { word: 'disarray', meaning: '杂乱，混乱' },
      { word: 'cockroach', meaning: '蟑螂' },
      { word: 'canteen', meaning: '食堂，小卖部' },
      { word: 'faucet', meaning: '水龙头' },
      { word: 'at fixed intervals', meaning: '每隔固定时间，定期' },
      { word: 'balking at', meaning: '回避，畏缩，不愿接受' },
      { word: 'costly', meaning: '昂贵的' },
      { word: 'tackle', meaning: '处理，解决' },
      { word: 'durable', meaning: '耐劳的，持久耐用的' },
      { word: 'chipper', meaning: '生机勃勃的，精神饱满的' },
      { word: 'chilly', meaning: '寒冷的，阴冷的' },
      { word: 'vent', meaning: '通风口' },
      { word: 'fuse', meaning: '保险丝，熔断器' },
      { word: 'compatible', meaning: '兼容的，相容的' },
      { word: 'worn out', meaning: '破旧的，磨损的' },
      { word: 'communal', meaning: '公共的，公用的' },
      { word: 'porch', meaning: '门廊' },
      { word: 'buns', meaning: '小圆面包' },
      { word: 'caramel', meaning: '焦糖' },
      { word: 'thoughtful', meaning: '体贴的，周到的' }
    ]
  },
  {
    id: 'p8',
    translations: [
      "去年夏天，我们徒步俱乐部决定包一辆大巴，前往偏远的沿海保护区进行周末短途郊游。配备了双筒望远镜和结实的靴子，我们在黎明前沿着狭窄的山脊开始了陡峭的攀登。当我们停下来欣赏令人惊叹的景色时，一名公园护林员提醒我们避免在任何动物洞穴或海狸水坝附近留下食物，因为人类的零食会打乱野生动物的习性。",
      "到了中午，天气变得阴冷萧条，一场突如其来的暴雨把我们淋得湿透。我们不得不猛冲进一间废弃的小木屋避雨，直到暴风雨过去。随后，我们乘渡轮穿过海湾，在一座历史悠久的修道院附近上岸。尽管长途跋涉让双腿疲惫不堪，但看到一只稀有鸟儿嘴里叼着一条亮闪闪的鱼，在海浪上方轻松滑行，一切付出都变得值得。"
    ],
    tab: 'Passage 8 · 旅行与户外',
    title: 'Outdoor Expeditions & Coastal Adventures',
    subtitle: '户外远足、自然观察与旅行体验（CELPIP Reading Part 2/3 风格）',
    paragraphs: [
      'Last summer, our hiking club decided to charter a bus for a weekend outing to a remote coastal reserve. Equipped with binoculars and sturdy boots, we began our steep ascent along a narrow ridge before dawn. As we paused to admire the breathtaking vistas, a park ranger reminded us to refrain from leaving food near any animal burrow or beaver dam, as human snacks can disrupt wildlife habits.',
      'By midday, the weather turned bleak and a sudden downpour left us completely drenched. We had to bolt for shelter inside an abandoned log cabin until the storm passed. Later, we took a ferry across the bay and walked ashore near a historic abbey. Although our legs were tired from the long trek, seeing a rare bird glide effortlessly above the waves with a bright fish in its beak made every step worthwhile.'
    ],
    vocab: [
      { word: 'charter a bus', meaning: '包一辆大巴' },
      { word: 'outing', meaning: '短途郊游，远足' },
      { word: 'binoculars', meaning: '双筒望远镜' },
      { word: 'sturdy', meaning: '结实的，坚固的' },
      { word: 'ascent', meaning: '攀登，上升' },
      { word: 'vistas', meaning: '景色，远景' },
      { word: 'refrain', meaning: '克制，避免' },
      { word: 'burrow', meaning: '（动物）洞穴' },
      { word: 'beaver', meaning: '海狸' },
      { word: 'bleak', meaning: '阴冷的，荒凉的' },
      { word: 'drenched', meaning: '湿透的' },
      { word: 'bolt', meaning: '猛冲，逃跑' },
      { word: 'log cabin', meaning: '小木屋' },
      { word: 'ferry', meaning: '渡轮' },
      { word: 'ashore', meaning: '上岸，在岸上' },
      { word: 'abbey', meaning: '修道院' },
      { word: 'trek', meaning: '长途跋涉' },
      { word: 'glide', meaning: '滑行，翱翔' },
      { word: 'beak', meaning: '鸟嘴，鸟喙' }
    ]
  },
  {
    id: 'p9',
    translations: [
      "每年秋天，这座城市都会举办一场生机勃勃的文化狂欢节，吸引数千名观众和当地小贩。在主广场上，一支才华横溢的合唱团和一位知名歌手演唱传统颂歌，而街头艺人——包括一位机智的小丑和一位技艺精湛的弓箭手——让观众被逗乐得合不拢嘴。附近，工匠们在色彩斑斓的货摊上展示着陶瓷碗、精细的肖像画和复古小饰品。",
      "在宏伟的城堡酒庄内，策展人组织了一场精心制作的展览来描绘该地区的历史。游客们可以沉思早期定居者在没有现代便利设施的情况下是如何生活的，或者在优雅的客厅里参加一场钢琴独奏会。与平凡的周末日常不同，这个一年一度的节日能引起各个年龄段人们的共鸣，提供了一种迷人而又平易近人的方式来庆祝共同的文化遗产和艺术原创性。"
    ],
    tab: 'Passage 9 · 文化与娱乐',
    title: 'Arts, Festivals & Cultural Heritage',
    subtitle: '艺术展览、节日庆典与文化传承（CELPIP Reading Part 2/4 风格）',
    paragraphs: [
      'Every autumn, the city hosts an animated cultural carnival that draws thousands of spectators and local vendors. In the main square, a talented choir and a renowned vocalist perform traditional carols, while street performers—including a witty clown and a skilled archer—keep the audience thoroughly amused. Nearby, artisans display ceramic bowls, intricate portraits, and vintage trinkets at colorful stalls.',
      'Inside the grand chateau, curators have organized an elaborate exhibition to depict the region’s history. Visitors can contemplate how early settlers lived without modern conveniences, or attend a piano recital in the elegant parlor. Unlike mundane weekend routines, this annual festival strikes a chord with people of all ages, offering a glamorous yet accessible way to celebrate shared heritage and artistic originality.'
    ],
    vocab: [
      { word: 'animated', meaning: '生机勃勃的，热闹的' },
      { word: 'carnival', meaning: '狂欢节，嘉年华' },
      { word: 'spectators', meaning: '观众' },
      { word: 'vendors', meaning: '小贩，摊贩' },
      { word: 'choir', meaning: '合唱团，唱诗班' },
      { word: 'vocalist', meaning: '歌手，歌唱家' },
      { word: 'carols', meaning: '颂歌，赞美诗' },
      { word: 'witty', meaning: '机智风趣的' },
      { word: 'clown', meaning: '小丑' },
      { word: 'archer', meaning: '弓箭手' },
      { word: 'amused', meaning: '被逗乐的' },
      { word: 'ceramic', meaning: '陶瓷的' },
      { word: 'intricate', meaning: '精细的，错综复杂的' },
      { word: 'portraits', meaning: '肖像画' },
      { word: 'trinkets', meaning: '小饰品，小玩意' },
      { word: 'stalls', meaning: '货摊，摊位' },
      { word: 'chateau', meaning: '城堡，酒庄' },
      { word: 'elaborate', meaning: '精心制作的，详尽的' },
      { word: 'depict', meaning: '描绘，刻画' },
      { word: 'contemplate', meaning: '沉思，细想' },
      { word: 'recital', meaning: '独奏会，朗诵会' },
      { word: 'parlor', meaning: '客厅，会客室' },
      { word: 'mundane', meaning: '平凡的，日常的' },
      { word: 'strikes a chord with', meaning: '引起……的共鸣' },
      { word: 'glamorous', meaning: '迷人的，富有魅力的' }
    ]
  },
  {
    id: 'p10',
    translations: [
      "在当今快节奏的办公室中，清晰的沟通对于防止困惑和保持工作动力至关重要。当主管匆忙口述指令或依赖模糊的非语言提示时，团队成员很容易感到分心或有压力。为了避免此类陷阱，管理者应当使反馈流程正式化，并鼓励开放对话，而不是让小分歧恶化成长期的疏远。",
      "与此同时，快速的技术创新继续加速我们检索和核实信息的方式。分析师必须仔细检查原始数据，因为哪怕是一个小错误也可能引发连锁反应。当同事们相互尊重地协作——不带冷嘲或自大心理去倾听时——他们就能培养出一种支持性的文化，让每个人都能出类拔萃。归根结底，将数字效率与人文关怀结合起来，才是现代组织得以繁荣兴旺的关键。"
    ],
    tab: 'Passage 10 · 科技与职场沟通',
    title: 'Modern Communication & Workplace Efficiency',
    subtitle: '现代沟通、科技应用与团队协作（CELPIP Reading Part 3/4 风格）',
    paragraphs: [
      'In today’s fast-paced offices, clear communication is crucial to prevent confusion and maintain momentum. When a supervisor dictates instructions hastily or relies on vague nonverbal cues, team members can easily feel distracted or pressured. To avoid such pitfalls, managers should formalize their feedback process and encourage open dialogue rather than letting minor disagreements fester into long-term estrangement.',
      'Meanwhile, rapid technological innovation continues to accelerate how we retrieve and verify information. Analysts must scrutinize raw data carefully, as even a small error can trigger a chain reaction. When colleagues collaborate respectfully—listening without cynicism or a big ego—they foster a supportive culture where everyone can excel. Ultimately, balancing digital efficiency with human empathy is what enables modern organizations to prosper.'
    ],
    vocab: [
      { word: 'crucial', meaning: '至关重要的' },
      { word: 'confusion', meaning: '困惑，混淆' },
      { word: 'dictates', meaning: '口述，命令，支配' },
      { word: 'hastily', meaning: '匆忙地，草率地' },
      { word: 'nonverbal', meaning: '非语言的' },
      { word: 'distracted', meaning: '分心的，注意力分散的' },
      { word: 'pressured', meaning: '有压力的，受迫的' },
      { word: 'formalize', meaning: '使正式化，规范化' },
      { word: 'estrangement', meaning: '疏远，隔阂' },
      { word: 'accelerate', meaning: '加速，促进' },
      { word: 'retrieve', meaning: '检索，找回' },
      { word: 'scrutinize', meaning: '仔细检查，审视' },
      { word: 'big ego', meaning: '自大，自我膨胀' },
      { word: 'excel', meaning: '擅长，出类拔萃' },
      { word: 'prosper', meaning: '繁荣，兴旺' }
    ]
  },
  {
    "id": "p11",
    "tab": "Passage 11 · 艺术拍卖与文化晚宴",
    "title": "The Heritage Charity Auction",
    "subtitle": "慈善拍卖、艺术鉴赏与文化招待（CELPIP Reading Part 2/3 风格）",
    "paragraphs": [
      "Every winter, an affluent historic district hosts a charity auction inside a restored ancestral hall to support youth music scholarships. Old acquaintances, gallery owners, and a visiting stage actress gather to celebrate local craftsmanship. To heighten the aesthetic appeal of the evening, organizers invite a master artisan to assemble a centerpiece display of antique silver, including a rare jeweled accessory whose ornate patterns are said to be derived from ancient trade routes across Arabia.",
      "Hospitality is treated as an essential amenity rather than an afterthought. In the kitchen, chefs slowly braise spiced lamb for hours and serve each plate with a warm sesame bun, while a jazz trio—anchored by a mellow upright bass—plays softly to bolster the festive atmosphere. Organizers anticipate a lively crowd, though a few longtime donors quietly bemoan how fast ticket prices have risen in recent years.",
      "Once the main bidding begins, the sudden arousal of friendly competition fills the room. Collectors who share a deep appreciation for heritage pieces are apt to raise their paddles repeatedly, apparently determined to win their favorite lot at any cost. When the final bid secures a record donation, the host praises the community's remarkable attainment, noting that it feels completely appropriate to help young musicians attain their dreams through shared generosity."
    ],
    "translations": [
      "每年冬天，一个富裕的历史街区都会在修复后的祖传大厅内举办慈善拍卖会，以支持青少年音乐奖学金。老熟人、画廊老板以及一位来访的舞台女演员齐聚一堂，共同致敬本土工艺。为了提升当晚的审美吸引力，主办方邀请一位资深工匠组装一组古董银器核心展台，其中包括一件稀有的珠宝配饰，其华丽纹样据说源于古代横跨阿拉伯的贸易商道。",
      "待客之道在这里被视为核心福利设施，而非可有可无的陪衬。厨房里，厨师们花数小时慢炖香料羊肉，并为每份菜肴配上一个热乎乎的芝麻小圆面包；与此同时，一支以醇厚低音提琴为基调的爵士三重奏轻柔演奏，提振了节庆氛围。主办方预料到现场会非常热闹，尽管几位老捐赠者私下里惋惜近年来门票涨价太快。",
      "主竞拍一开始，友好竞争所唤起的兴奋感便弥漫全场。对传统藏品怀有深厚鉴赏力的收藏家们往往会频频举牌，显然决心不惜任何代价拍下心仪的拍品。当最后一轮出价创下筹款纪录时，主持人盛赞社区取得的非凡成就，表示通过共同的慷慨之举帮助年轻音乐人实现梦想，再恰当不过。"
    ],
    "vocab": [
      { "word": "accessory", "meaning": "配饰，配件；从犯" },
      { "word": "acquaintances", "meaning": "熟人，泛泛之交" },
      { "word": "actress", "meaning": "女演员" },
      { "word": "aesthetic", "meaning": "审美的，美学的" },
      { "word": "affluent", "meaning": "富裕的" },
      { "word": "amenity", "meaning": "便利设施，福利服务" },
      { "word": "ancestral", "meaning": "祖传的，祖先的" },
      { "word": "anticipate", "meaning": "预料，预期" },
      { "word": "apparently", "meaning": "显然，表面上" },
      { "word": "appeal", "meaning": "吸引力；呼吁" },
      { "word": "appreciation", "meaning": "鉴赏，欣赏；增值" },
      { "word": "appropriate", "meaning": "恰当的，合适的" },
      { "word": "apt", "meaning": "易于……的，有……倾向的" },
      { "word": "arabia", "meaning": "阿拉伯" },
      { "word": "arousal", "meaning": "唤起，激发，兴奋" },
      { "word": "artisan", "meaning": "工匠，手艺人" },
      { "word": "assemble", "meaning": "组装，集合" },
      { "word": "at any cost", "meaning": "不惜任何代价" },
      { "word": "attain", "meaning": "获得，达到" },
      { "word": "attainment", "meaning": "实现，成就" },
      { "word": "auction", "meaning": "拍卖会" },
      { "word": "bass", "meaning": "低音（吉他）" },
      { "word": "be derived from", "meaning": "源于，衍生自" },
      { "word": "bemoan", "meaning": "抱怨，叹息，惋惜" },
      { "word": "bid", "meaning": "出价，竞拍" },
      { "word": "bolster", "meaning": "振奋，支持，提振" },
      { "word": "braise", "meaning": "炖，焖" },
      { "word": "bun", "meaning": "小圆面包" }
    ]
  },
  {
    "id": "p12",
    "tab": "Passage 12 · 社区治理与危机应对",
    "title": "Holding the Line in a Crisis",
    "subtitle": "社区安全、公共投票与危机应对（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "When a series of late-night break-ins unsettled Oakridge, retired naval admiral Martin Brooks refused to balk at adversity. Residents had grown frustrated after city hall's permit backlog delayed new streetlights along the neighborhood's main traffic artery, and a proposed zoning amendment headed for a community ballot sparked heated meetings. A few belligerent attendees tried to bombard committee members with rumors, while one impatient developer simply blew off safety questions and attempted to brush off residents' fears.",
      "Tensions peaked after an elderly neighbor—who was already nearly bedridden from knee surgery—spotted someone burgling a garage next door and rushed out to lock his gate. In the dark, he tripped over a curb and struck his forehead, leaving a painful bump with a visible bulge. Paramedics arrived quickly to bandage the cut; once his head was neatly bandaged, neighbors stayed by his side to assure him he would not be left alone.",
      "Refusing to let the incident become a lasting blemish on the district, Martin launched a bold neighborhood watch campaign with proper police authorization. The bulk of the volunteers—many of whom admitted they could easily burn out or be worn out after long shifts—still rotated patrols every evening. Within two weeks, their coordinated alerts helped officers capture the repeat offender, proving that steady civic action keeps every institution accountable."
    ],
    "translations": [
      "当一连串深夜入室盗窃案令橡树岭社区人心惶惶时，退休海军上将马丁·布鲁克斯拒绝在逆境面前退缩。此前，市政厅的许可审批积压推迟了社区主干道新路灯的安装，居民们早已满腹牢骚；而一项即将提交社区投票表决的拟议分区修正案，更引发了激烈的听证会。几名好斗的参会者试图用谣言连珠炮似地轰炸委员会成员，一名不耐烦的开发商则干脆无视安全质询，企图把居民的担忧敷衍过去。",
      "当一位因膝盖手术几乎卧床不起的年长邻居撞见有人正在隔壁车库入室行窃、匆忙出门锁门时，紧张局势达到顶点。黑暗中，他被路缘绊倒撞到额头，留下一个疼痛的肿块和明显的凸起。急救人员迅速赶来为他包扎伤口；额头妥善包扎好后，邻居们守在他身旁，向他保证绝不会让他独自面对。",
      "马丁不愿让这起事件成为街区的长久污点，在获得警方正式授权后，他发起了一项果敢的邻里守望行动。绝大多数志愿者——尽管许多人坦言长时间轮班很容易精疲力竭或耗尽体力——依然坚持每晚轮流巡逻。不到两周，他们协同发出的预警便帮助警方抓获了这名惯犯，证明持之以恒的公民行动能够让每个机构都切实负起责任。"
    ],
    "vocab": [
      { "word": "accountable", "meaning": "负有责任的，应作解释的" },
      { "word": "admiral", "meaning": "海军上将" },
      { "word": "adversity", "meaning": "逆境，困境" },
      { "word": "amendment", "meaning": "修正案，修订" },
      { "word": "artery", "meaning": "主干道；动脉" },
      { "word": "assure", "meaning": "向……保证，使确信" },
      { "word": "authorization", "meaning": "授权，批准" },
      { "word": "backlog", "meaning": "积压的订单/工作" },
      { "word": "balk at", "meaning": "畏缩，退缩，不愿面对" },
      { "word": "ballot", "meaning": "选票，投票表决" },
      { "word": "bandage", "meaning": "用绷带包扎；绷带" },
      { "word": "bandaged", "meaning": "包扎好的" },
      { "word": "be worn out", "meaning": "精疲力竭，耗尽；破旧" },
      { "word": "bedridden", "meaning": "卧床不起的" },
      { "word": "belligerent", "meaning": "好斗的，充满敌意的" },
      { "word": "blemish", "meaning": "污点，瑕疵" },
      { "word": "blew off", "meaning": "无视，不理会" },
      { "word": "bold", "meaning": "大胆的，果敢的" },
      { "word": "bombard", "meaning": "（用话语等）轰炸，连珠炮似地发问" },
      { "word": "brush off", "meaning": "不理会，敷衍过去" },
      { "word": "bulge", "meaning": "鼓起，凸起" },
      { "word": "bulk", "meaning": "大量，主体" },
      { "word": "bump", "meaning": "肿块，包" },
      { "word": "burgling", "meaning": "入室行窃" },
      { "word": "burn out", "meaning": "燃尽，磨灭，精疲力竭" },
      { "word": "campaign", "meaning": "行动，运动" },
      { "word": "capture", "meaning": "抓获，捕捉" }
    ]
  },
  {
    "id": "p13",
    "tab": "Passage 13 · 商业与金融市场",
    "title": "Navigating Volatile Markets",
    "subtitle": "商业策略、金融波动与市场竞争（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "In a rapidly shifting economy, no local merchant can afford to ignore a sudden market force. Last spring, tightening monetary policy and growing scarcity of commercial real estate caused operating costs and monthly utilities to climb sharply. While analysts tried to speculate on how quickly prices would fluctuate, one regional retailer watched its share price unexpectedly take a dive after a larger corporate predator entered the city.",
      "Expanding through heavy borrowing was out of the question, so the founder shrewdly decided to tighten up expenses and shore up customer loyalty instead. Rather than trying to squander an unexpected tax windfall on flashy ads, she used the remainder of her reserve to subsidize faster delivery and pay a higher commission to her top sales staff. Her strategy did not pivot on short-term discounts; it focused on building a viable service model capable of handling higher order volume.",
      "Within a year, that disciplined approach began to pay off. Even as the fierce rivalry with her main rival intensified, the company managed to penetrate two neighboring districts where sales quickly soared. Higher repeat business helped compensate for thinner margins, proving that steady execution often outlasts aggressive speculation."
    ],
    "translations": [
      "在瞬息万变的经济环境中，任何本地商人都不能忽视突如其来的市场力量。去年春天，收紧的货币政策以及商业房地产日益加剧的稀缺性，导致运营成本和每月水电费急剧攀升。正当分析师试图猜测价格波动的速度时，一家区域零售商在某个大型商业巨头进入该市后，眼睁睁看着自己的股价意外暴跌。",
      "靠大举借债来扩张根本不可能，因此创始人精明地决定收紧开支，转而巩固客户忠诚度。她没有把一笔意外的退税横财挥霍在浮夸的广告上，而是用结余资金补贴更快捷的配送服务，并向优秀销售人员支付更高的佣金。她的策略并不取决于短期折扣，而是专注于建立一种能够承载更高订单量的可行服务模式。",
      "不到一年，这种严谨的做法便开始见成效。即便与主要竞争对手之间的激烈竞争不断升级，公司依然成功打入了两个邻近区域，销售额迅速飙升。更高的复购率弥补了较薄的利润率，证明稳健的执行往往比激进的投机更经得起考验。"
    ],
    "vocab": [
      { "word": "commission", "meaning": "佣金，回扣；委任" },
      { "word": "compensate", "meaning": "补偿，弥补" },
      { "word": "fluctuate", "meaning": "起伏，波动" },
      { "word": "market force", "meaning": "市场力量" },
      { "word": "merchant", "meaning": "商人" },
      { "word": "monetary", "meaning": "货币的，财政的" },
      { "word": "out of the question", "meaning": "不可能的，根本谈不上" },
      { "word": "pay off", "meaning": "见成效，取得回报" },
      { "word": "penetrate", "meaning": "打入（市场），穿透" },
      { "word": "pivot on", "meaning": "取决于，以……为中心" },
      { "word": "predator", "meaning": "掠夺者，商业巨头" },
      { "word": "real estate", "meaning": "房地产" },
      { "word": "remainder", "meaning": "剩余部分，余款" },
      { "word": "rival", "meaning": "竞争对手" },
      { "word": "rivalry", "meaning": "竞争，对抗" },
      { "word": "scarcity", "meaning": "稀缺，短缺" },
      { "word": "share price", "meaning": "股价" },
      { "word": "shore up", "meaning": "支撑，挽救，巩固" },
      { "word": "shrewdly", "meaning": "精明地，机敏地" },
      { "word": "soared", "meaning": "飙升，猛增" },
      { "word": "speculate", "meaning": "猜测，投机" },
      { "word": "squander", "meaning": "挥霍，白费" },
      { "word": "subsidize", "meaning": "补贴，资助" },
      { "word": "take a dive", "meaning": "暴跌，一落千丈" },
      { "word": "tighten up", "meaning": "拉紧，收紧" },
      { "word": "utilities", "meaning": "水电燃气等公共事业费" },
      { "word": "viable", "meaning": "可行的，切实可行的" },
      { "word": "volume", "meaning": "规模，总量；音量" },
      { "word": "windfall", "meaning": "意外之财，横财" }
    ]
  },
  {
    "id": "p14",
    "tab": "Passage 14 · 职场管理与团队协作",
    "title": "Rebuilding Team Accountability",
    "subtitle": "职场管理、团队协作与绩效改进（CELPIP Reading Part 2/3 风格）",
    "paragraphs": [
      "When Elena stepped into her new managerial role, she noticed that morale across every cubicle was surprisingly low. Even the front-desk receptionist could sense the tension whenever departments failed to communicate. Previous leaders had tended to overlook recurring mistakes and rush through quarterly reviews, which allowed quiet incompetence to go unaddressed while dedicated staff struggled to get caught up on mounting tasks.",
      "Acting on advice from a trusted mentor, Elena decided to initiate a clearer workflow and integrate feedback from every department rather than issuing top-down orders. She met with team leads to establish one fair criterion for performance and asked them to delegate routine duties more evenly. Although one veteran analyst grudgingly complies with the new schedule at first, most colleagues began to concur that genuine cooperation worked better than silent resentment. Once everyone agreed to comply with shared deadlines and pull their weight, the whole division gained fresh impetus.",
      "During the implementation phase, Elena encouraged employees to point out bottlenecks early so management could revise unrealistic timelines and reposition resources before problems escalated. By showing visible commitment to compromise and recognizing real competence, she helped the team measure up to ambitious goals. After they reformulated their client onboarding process, the improved results were enough to prompt headquarters to proceed with a company-wide rollout."
    ],
    "translations": [
      "当埃琳娜走上新的管理岗位时，她注意到每个办公格子间里的士气都低得惊人。每当部门之间沟通不畅时，连前台接待员都能察觉到紧张气氛。前任领导往往忽视反复出现的失误，匆忙完成季度评估，这让隐性的不称职问题迟迟得不到解决，而尽职的员工却不得不疲于补上堆积如山的事务。",
      "听从了一位值得信赖的导师的建议，埃琳娜决定发起一套更清晰的工作流程并整合各部门的反馈，而不是自上而下发号施令。她与各团队负责人会面，制定了一项公平的绩效标准，并要求他们更均衡地委派日常职责。尽管一位资深分析师起初只是不情愿地顺从新日程，但大多数同事很快一致认为，真诚的协作远胜于沉默的怨气。一旦大家都愿意遵守共同的截止日期并各自尽本分，整个部门便获得了新的动力。",
      "在执行阶段，埃琳娜鼓励员工尽早指出瓶颈，以便管理层在问题升级前修订不切实际的时间表并重新调整资源。通过展现对折中方案的切实承诺并认可真正的能力，她帮助团队达到了颇具挑战性的目标。在他们重新制定客户入职流程后，显著改善的成果足以促使总部推进全公司范围的推广。"
    ],
    "vocab": [
      { "word": "commitment", "meaning": "承诺，投入" },
      { "word": "competence", "meaning": "能力，胜任" },
      { "word": "comply", "meaning": "遵从，满足 (comply with)" },
      { "word": "compromise", "meaning": "妥协，折中" },
      { "word": "concur", "meaning": "同意，意见一致" },
      { "word": "cooperation", "meaning": "合作，协作" },
      { "word": "criterion", "meaning": "标准，准则" },
      { "word": "cubicle", "meaning": "（办公室）小格子间" },
      { "word": "delegate", "meaning": "下放（权力），委派；代表" },
      { "word": "get caught up on", "meaning": "补上，恶补某事" },
      { "word": "grudgingly complies", "meaning": "不情愿地顺从" },
      { "word": "impetus", "meaning": "动力，推动力" },
      { "word": "implementation", "meaning": "执行，实施" },
      { "word": "incompetence", "meaning": "无能，不称职" },
      { "word": "initiate", "meaning": "发起，开始" },
      { "word": "integrate", "meaning": "融入，整合" },
      { "word": "managerial", "meaning": "管理上的，管理层的" },
      { "word": "measure up", "meaning": "符合标准，经得起检验" },
      { "word": "mentor", "meaning": "导师，良师益友" },
      { "word": "overlook", "meaning": "忽略，忽视" },
      { "word": "point out", "meaning": "指出" },
      { "word": "proceed", "meaning": "继续前进，推进" },
      { "word": "prompt", "meaning": "激发，促使" },
      { "word": "pull their weight", "meaning": "尽本分，全力以赴" },
      { "word": "receptionist", "meaning": "前台接待员" },
      { "word": "reformulated", "meaning": "重新制定，调整" },
      { "word": "reposition", "meaning": "重新调整位置" },
      { "word": "revise", "meaning": "修改，修订 (review 复习)" },
      { "word": "rush through", "meaning": "匆忙完成，草率处理" }
    ]
  },
  {
    "id": "p15",
    "tab": "Passage 15 · 政治、民主与公共治理",
    "title": "Debating Democratic Reform",
    "subtitle": "公共治理、民主程序与政策辩论（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "Ahead of the national census, a proposed bill to modernize electoral districts sparked heated debate across the country. A senior civil servant warned an independent advisory panel that shifting population patterns across the northern territory required clearer local jurisdiction. In response, a prominent senator and the cabinet minister for domestic affairs pledged to uphold full transparency throughout the review process.",
      "Still, critics argued that a single party should not dominate the legislative agenda. Outside parliament, thousands joined a peaceful demonstration calling on lawmakers to democratize funding rules and set a lasting democratic precedent. While a vocal republican-backed coalition pushed for a more radical overhaul, a longtime loyalist to the constitutional monarch insisted that stability had preserved national sovereignty throughout a long reign.",
      "As the vote approached, every media organ tried to spin the latest polling numbers to favor its preferred side. Each passionate supporter claimed to act as a true patriot, and fiery speeches threatened to provoke deeper divisions. Ultimately, calmer voices prevailed, and the careful enactment of bipartisan safeguards reassured citizens that their institutions remained accountable."
    ],
    "translations": [
      "在全国人口普查开始前，一项旨在推进选区现代化的拟议法案在全国引发了激烈辩论。一位资深公务员向独立顾问评审小组发出警告，指出北部领土人口分布的变化需要更清晰的本地管辖权。作为回应，一位知名参议员和内政部长承诺在整个审查过程中坚持完全透明。",
      "尽管如此，批评人士认为单一政党不应主导立法议程。议会外，数千人参加了和平示威游行，呼吁立法者使竞选资金规则更加民主化，并树立持久的民主先例。当一个声音响亮的共和党支持联盟推动更激进的全面改革时，一位长期忠于立宪君主的保皇派人士坚称，正是稳定性在漫长的统治时期守护了国家主权。",
      "随着投票临近，各大媒体喉舌都试图巧妙包装最新民调数据，以偏向各自支持的阵营。每一位热情的支持者都宣称自己是真正的爱国者，激烈的演讲几乎要挑起更深的分裂。最终，理性声音占据上风，跨党派保障机制的审慎颁布让公民相信，国家制度依然值得信赖。"
    ],
    "vocab": [
      { "word": "census", "meaning": "人口普查" },
      { "word": "civil servant", "meaning": "公务员，公职人员" },
      { "word": "democratic", "meaning": "民主的" },
      { "word": "democratize", "meaning": "使民主化" },
      { "word": "demonstration", "meaning": "示威游行；示范" },
      { "word": "domestic", "meaning": "狭隘的，内部的；国内的" },
      { "word": "dominate", "meaning": "主导，支配" },
      { "word": "enactment", "meaning": "制定，颁布" },
      { "word": "jurisdiction", "meaning": "管辖权，支配权" },
      { "word": "loyalist", "meaning": "保皇派，忠诚的支持者" },
      { "word": "minister", "meaning": "大臣，部长；牧师" },
      { "word": "monarch", "meaning": "君主，帝王" },
      { "word": "organ", "meaning": "宣传机构，喉舌；器官" },
      { "word": "panel", "meaning": "评审小组，专家组" },
      { "word": "patriot", "meaning": "爱国者" },
      { "word": "precedent", "meaning": "先例 (unprecedented 空前的)" },
      { "word": "proposed", "meaning": "提议的，拟议的" },
      { "word": "provoke", "meaning": "激起，挑起" },
      { "word": "radical", "meaning": "激进的，危险的" },
      { "word": "reign", "meaning": "盛行，占主导" },
      { "word": "republican-backed", "meaning": "共和党支持的" },
      { "word": "senator", "meaning": "参议员" },
      { "word": "sovereignty", "meaning": "主权" },
      { "word": "spin", "meaning": "（公关）包装，巧妙解释" },
      { "word": "supporter", "meaning": "支持者" },
      { "word": "territory", "meaning": "地盘，领土" },
      { "word": "transparency", "meaning": "透明度，坦诚" },
      { "word": "uphold", "meaning": "维护，坚持" }
    ]
  },
  {
    "id": "p16",
    "tab": "Passage 16 · 法律、丑闻与调查",
    "title": "Unraveling a Financial Scandal",
    "subtitle": "司法调查、职业丑闻与法律追责（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "What began as a routine audit soon uncovered a notorious investment racket that shook the entire city. Investigators realized the firm's charismatic founder was actually an impostor—a seasoned crook who had posed as a licensed advisor for years. When a vigilant police sergeant flagged the suspicious incident, the feds stepped in to launch a formal inquest into the growing scandal.",
      "Before long, former employees came forward to describe reckless accounting, blatant negligence, and a culture of workplace harassment. One manager admitted he had been neglectful when signing off on client transfers, while executives tried to hush over complaints and withhold key spreadsheets. When an auditor dared to confront the director, the company threatened to sue him for slander, hoping expensive litigation would silence the truth.",
      "That tactic backfired once a junior partner decided to confess and provide a detailed verbal account of how the firm continued to violate federal rules. Facing the clear implication of criminal charges, regulators did not settle for a mild reprimand; they moved quickly to revoke the company's license. The severe repercussion left the main villain behind the scheme—and every key suspect involved—in serious legal jeopardy."
    ],
    "translations": [
      "原本只是一次例行审计，却很快揭开了一桩震动全城的臭名昭著的投资骗局。调查人员发现，该公司魅力十足的创始人其实是个冒名顶替者——一个多年来冒充持牌顾问的老练骗子。当一位警觉的警官上报这一可疑事件后，联邦探员随即介入，对不断发酵的丑闻展开正式调查。",
      "没过多久，前员工们纷纷站出来，揭露公司鲁莽的财务操作、公然的失职以及职场骚扰风气。一名经理承认自己在签批客户转账时粗心大意，而高管们则试图压下投诉并隐瞒关键财务表格。当一名审计员敢于与主管对质时，公司甚至威胁要起诉他诽谤，企图用昂贵的诉讼掩盖真相。",
      "然而，一旦一位初级合伙人决定坦白，并就公司持续违反联邦法规的行为提供详细的口头说明，这种策略便彻底适得其反。面对明显的刑事指控牵连，监管机构没有止步于轻微训斥，而是迅速吊销了该公司的牌照。严厉的后果使幕后主谋以及每一名关键嫌疑人都陷入了严重的法律危机。"
    ],
    "vocab": [
      { "word": "confess", "meaning": "承认，坦白" },
      { "word": "confront", "meaning": "面对，与……对质" },
      { "word": "crook", "meaning": "骗子，恶棍" },
      { "word": "feds", "meaning": "联邦探员/政府人员" },
      { "word": "harassment", "meaning": "骚扰，侵扰" },
      { "word": "hush over", "meaning": "掩盖，压下（消息）" },
      { "word": "implication", "meaning": "含义，启示，牵连" },
      { "word": "impostor", "meaning": "冒名顶替者，骗子" },
      { "word": "incident", "meaning": "事件" },
      { "word": "inquest", "meaning": "调查，探究" },
      { "word": "jeopardy", "meaning": "危险，境地" },
      { "word": "litigation", "meaning": "诉讼，打官司" },
      { "word": "neglectful", "meaning": "疏忽的，粗心大意的" },
      { "word": "negligence", "meaning": "疏忽，失职" },
      { "word": "notorious", "meaning": "臭名昭著的" },
      { "word": "racket", "meaning": "非法勾当，骗局；球拍" },
      { "word": "reckless", "meaning": "鲁莽的，轻率的" },
      { "word": "repercussion", "meaning": "不良后果，反响" },
      { "word": "reprimand", "meaning": "训斥，申斥" },
      { "word": "revoke", "meaning": "撤回，取消" },
      { "word": "scandal", "meaning": "丑闻，风波" },
      { "word": "sergeant", "meaning": "中士，警官" },
      { "word": "slander", "meaning": "诽谤，中伤" },
      { "word": "sue", "meaning": "起诉，控告" },
      { "word": "suspect", "meaning": "怀疑，猜想" },
      { "word": "verbal account", "meaning": "口头说明 (written account 书面说明)" },
      { "word": "villain", "meaning": "反派，恶人" },
      { "word": "violate", "meaning": "违反，违背" },
      { "word": "withhold", "meaning": "隐瞒，扣留" }
    ]
  },
  {
    "id": "p17",
    "tab": "Passage 17 · 医疗、健康与身心护理",
    "title": "Recovery Beyond the Clinic",
    "subtitle": "临床护理、康复治疗与日常保健（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "After a severe bicycle fall left him with a mild concussion and a hairline wrist fracture, Daniel felt too groggy to stand and nearly began to vomit on the roadside. At the hospital, doctors checked his sensory reflexes carefully after a brief muscle spasm convulsed his shoulder. Because blurred vision lingered, an optometrist first tested his focus before referring him to an ophthalmologist to rule out deeper retinal injury.",
      "Recovery also meant dealing with digestive side effects from pain medication, which left his intestine sluggish and caused his abdomen to distend uncomfortably. Nurses explained that hospitals reserve invasive treatments like enemas for acute blockages, recommending instead that he hydrate regularly and eat fortified broths. To ease the itchy skin around his cast, a pharmacist suggested a gentle herbal salve with a faint odour, which Daniel slathered on twice a day.",
      "Chronic stress and poor rest can plague any patient and turn recovery into a harrow ordeal of avoidable misery. During her second trimester, Daniel's sister—who was also researching nutrition for long-term fertility—brought him mild ginseng tea as a therapeutic ritual and joked that he looked less like a ghastly corpse once he finally trimmed his hair and got a clean manicure."
    ],
    "translations": [
      "一次严重的自行车摔伤让丹尼尔出现了轻微脑震荡和手腕骨裂，他感到头晕无力，几乎在路边呕吐。到达医院后，在肩部肌肉短暂抽搐之后，医生仔细检查了他的感官反射。由于视力模糊持续不退，一名验光师先为他检测了聚焦能力，随后将他转诊给眼科医生，以排除更深层的视网膜损伤。",
      "康复过程还伴随着止痛药带来的消化道副作用，导致他的肠道蠕动变慢、腹部不适地发胀。护士解释说，医院通常只将灌肠这类侵入性手段留给急性梗阻，建议他改为规律补水并饮用强化营养汤。为了缓解石膏周围发痒的皮肤，药剂师推荐了一种气味清淡的温和草本药膏，丹尼尔每天厚厚地涂抹两次。",
      "长期压力和休息不足会困扰任何病人，把康复变成一段本可避免的折磨与痛苦。丹尼尔的姐姐正处于怀孕的第二个三个月，同时也一直在研究有助于长期生育健康的营养学；她为丹尼尔送来温和的人参茶作为有益身心的调理习惯，并开玩笑说，等他终于理完发、做好干净的手部修甲后，看起来总算不像一具脸色惨白的僵尸了。"
    ],
    "vocab": [
      { "word": "concussion", "meaning": "脑震荡" },
      { "word": "convulsed", "meaning": "抽搐，颤抖" },
      { "word": "corpse", "meaning": "残骸，尸体" },
      { "word": "distend", "meaning": "膨胀，舒展（此处指情绪缓和）" },
      { "word": "enemas", "meaning": "灌肠（文中喻指激进的清理手段）" },
      { "word": "fertility", "meaning": "生育力，精力充沛" },
      { "word": "fortified", "meaning": "强化营养的；加固的" },
      { "word": "fracture", "meaning": "骨折，断裂" },
      { "word": "ghastly", "meaning": "惨白的，吓人的" },
      { "word": "ginseng", "meaning": "人参" },
      { "word": "groggy", "meaning": "头晕无力的，昏昏沉沉的" },
      { "word": "harrow", "meaning": "令人痛苦的，折磨人的" },
      { "word": "hydrate", "meaning": "滋润，注入活力；补水" },
      { "word": "intestine", "meaning": "内部的，细微的（原义：肠子）" },
      { "word": "itchy", "meaning": "令人不安的，渴望的，发痒的" },
      { "word": "manicure", "meaning": "美甲，修指甲 (pedicure 足疗)" },
      { "word": "mild", "meaning": "温和的，轻微的" },
      { "word": "misery", "meaning": "痛苦，悲惨" },
      { "word": "odour", "meaning": "气味，异味" },
      { "word": "ophthalmologist", "meaning": "眼科医生" },
      { "word": "optometrist", "meaning": "验光师" },
      { "word": "plague", "meaning": "瘟疫，困扰" },
      { "word": "salve", "meaning": "药膏，软膏" },
      { "word": "sensory", "meaning": "感官的，感觉的" },
      { "word": "slathered", "meaning": "厚厚地涂抹" },
      { "word": "therapeutic", "meaning": "有治愈作用的，有益身心的" },
      { "word": "trimester", "meaning": "三个月（一季度）" },
      { "word": "vomit", "meaning": "呕吐" }
    ]
  },
  {
    "id": "p18",
    "tab": "Passage 18 · 自然生态与野生动物",
    "title": "Guardians of the Northern Woods",
    "subtitle": "生态保护、森林植被与野生动物观察（CELPIP Reading Part 4 风格）",
    "paragraphs": [
      "In northern provincial parks, wildlife conservation requires understanding how species evolve alongside changing climates. Even when summer temperatures rise above thirty degrees Celsius, shaded valleys filled with dense foliage, tall spruce trees, and damp patches of wild fern help conserve soil moisture. Along sunny meadows, wild lavender and sticky pine resin attract pollinators while fallen branches lie strewn across the forest floor.",
      "Field biologists often scour remote trails to monitor how local animals rear offspring during dry seasons when a minor famine of berries forces creatures to subsist on bark and roots. Near a rocky den, researchers recently spotted a shy porcupine—a prickly rodent whose sharp spikes easily frighten off a curious hound, even though the animal itself is largely harmless if left alone.",
      "Down by the lake, a solitary loon dove beneath the surface while biologists checked nearby marshlands for foul standing water that can breed disease. Nearby, an ant mound teemed with activity, reminding visitors that every creature—from woodland mammals to deep-sea squid—plays a role in keeping fragile food webs from going extinct."
    ],
    "translations": [
      "在北方省立公园里，野生动物保护需要了解物种如何随着气候变化而演变。即便夏季气温升至摄氏 30 度以上，布满茂密枝叶、高大云杉树和潮湿野生蕨类植物的阴凉山谷依然有助于涵养土壤水分。在阳光充足的草地上，野生薰衣草和黏稠的松树树脂吸引着传粉昆虫，而枯枝则自然散落在林间地面上。",
      "野外生物学家经常彻底巡查偏远步道，监测当地动物在干旱季节如何抚养后代——此时浆果歉收的小型饥荒会迫使动物依靠树皮和树根维持生存。在一处岩石洞穴附近，研究人员最近发现了一只害羞的豪猪——这种浑身带刺的啮齿动物凭尖刺就能轻松吓跑好奇的猎犬，尽管只要不被打扰，它本身基本无害。",
      "在湖边，一只孤单的潜鸟潜入水面之下，生物学家则检查附近的湿地是否有容易滋生病菌的污浊死水。不远处，一个蚁丘正生机勃勃地运转着，提醒着访客：从林地哺乳动物到深海鱿鱼，每一种生物都在守护脆弱的食物网免于灭绝。"
    ],
    "vocab": [
      { "word": "celsius", "meaning": "摄氏度（℃）" },
      { "word": "conservation", "meaning": "节约，保护" },
      { "word": "conserve", "meaning": "保存，节约" },
      { "word": "den", "meaning": "兽穴，巢穴" },
      { "word": "evolve", "meaning": "演变，进化" },
      { "word": "extinct", "meaning": "灭绝的" },
      { "word": "famine", "meaning": "饥荒" },
      { "word": "fern", "meaning": "蕨类植物" },
      { "word": "foliage", "meaning": "枝叶，植被" },
      { "word": "foul", "meaning": "恶劣的，肮脏的" },
      { "word": "frighten off", "meaning": "吓跑" },
      { "word": "harmless", "meaning": "无害的" },
      { "word": "hound", "meaning": "猎犬，无耻之徒" },
      { "word": "lavender", "meaning": "薰衣草" },
      { "word": "loon", "meaning": "蠢人，傻瓜（原义：潜鸟）" },
      { "word": "mound", "meaning": "土堆，小丘" },
      { "word": "porcupine", "meaning": "豪猪" },
      { "word": "rear offspring", "meaning": "抚养后代" },
      { "word": "resin", "meaning": "树脂" },
      { "word": "rodent", "meaning": "啮齿动物（如老鼠）" },
      { "word": "scour", "meaning": "彻底搜查，巡视" },
      { "word": "spikes", "meaning": "尖刺（海胆刺等）" },
      { "word": "spruce", "meaning": "云杉树" },
      { "word": "squid", "meaning": "鱿鱼" },
      { "word": "standing water", "meaning": "死水，积水" },
      { "word": "strewn across", "meaning": "散落，铺满" },
      { "word": "subsist", "meaning": "维持生活，依靠……生存" },
      { "word": "wild", "meaning": "狂野的，失控的" }
    ]
  },
  {
    "id": "p19",
    "tab": "Passage 19 · 海洋探险与户外远征",
    "title": "From Coastal Voyages to Mountain Ridges",
    "subtitle": "航海探险、陆路远征与户外安全（CELPIP Reading Part 2/3 风格）",
    "paragraphs": [
      "Last autumn, our marine research team joined an extensive expedition voyaging across the Mediterranean aboard a sturdy yacht. Before leaving port, we watched local workers unload freight from an old rail wagon while passengers queued to get off a coastal tram nearby. Once the sails rose up the mast, the captain eased open the throttle, letting the engine's steady torque thrust forward through choppy swells without risking a collision with drifting timber—a common harbor hazard.",
      "Two days later, we anchored in close proximity to a sheltered reef to conduct scuba surveys. As I prepared to submerge, a sudden swell threatened to strand our small inflatable boat against the rocks. Back on land, our inland caravan drove across sprawling plains that stretch over hundreds of kilometers, giving us a vivid sense of the true extent of the coastal watershed.",
      "The final leg required a steep hike toward a windswept summit. Because loose gravel made it easy to slip or take a nasty tumble, our guide taught us to maintain a balanced stride and even crawl across one narrow stone ledge. From the peak, watching the shoreline stretch into the mist made every rugged mile worthwhile."
    ],
    "translations": [
      "去年秋天，我们的海洋研究团队乘坐一艘结实的游艇，参加了一次穿越地中海的漫长航行探险。离港前，我们看到当地工人从一节旧铁路货车上卸下货物，附近还有乘客排队从沿海有轨电车上下来。船帆升上桅杆后，船长缓缓推开油门，让引擎平稳的扭矩推动船只迎着波涛向前推进，同时避免与漂浮原木发生碰撞——那是港口常见的安全隐患。",
      "两天后，我们在紧邻一处避风礁石的位置抛锚，开展水肺潜水调查。正当我准备潜入水中时，一阵突如其来的涌浪差点把我们的小充气艇搁浅在礁石上。回到陆地后，我们的内陆车队穿越了跨越数百公里的辽阔平原，让我们真切体会到这片沿海流域的广袤范围。",
      "最后一段行程需要陡峭攀登至风势强劲的山顶。由于松散碎石很容易让人滑倒或重重摔跤，向导教我们保持稳健的步伐，甚至在一段狭窄石壁上匍匐爬行。站在山顶，望着海岸线一路延伸进薄雾之中，之前走过的每一英里坎坷路途都变得无比值得。"
    ],
    "vocab": [
      { "word": "caravan", "meaning": "旅行队，商队" },
      { "word": "collision", "meaning": "碰撞，相撞" },
      { "word": "crawl", "meaning": "爬行，钻进" },
      { "word": "expedition", "meaning": "探险，远征" },
      { "word": "extensive", "meaning": "漫长的，广泛的" },
      { "word": "extent", "meaning": "长度，范围，程度" },
      { "word": "freight", "meaning": "货物，货运" },
      { "word": "get off", "meaning": "离开（沙发），动身" },
      { "word": "hazard", "meaning": "危险，隐患" },
      { "word": "mast", "meaning": "船桅，桅杆" },
      { "word": "mediterranean", "meaning": "地中海的" },
      { "word": "proximity", "meaning": "接近，紧密（in close proximity）" },
      { "word": "scuba", "meaning": "水肺潜水" },
      { "word": "slip", "meaning": "溜走，滑行" },
      { "word": "sprawling", "meaning": "辽阔延伸的，蔓延的" },
      { "word": "strand", "meaning": "使搁浅，使陷入困境" },
      { "word": "stretch", "meaning": "延伸，拓展" },
      { "word": "stretch over", "meaning": "跨越，覆盖" },
      { "word": "stride", "meaning": "大步走，步伐" },
      { "word": "submerge", "meaning": "浸没，抑制（疑虑）" },
      { "word": "summit", "meaning": "顶峰，顶点" },
      { "word": "throttle", "meaning": "油门，节流阀" },
      { "word": "thrust forward", "meaning": "猛冲，向前推进" },
      { "word": "torque", "meaning": "扭矩，转矩" },
      { "word": "tram", "meaning": "有轨电车" },
      { "word": "tumble", "meaning": "跌倒，摔跤" },
      { "word": "voyaging", "meaning": "航行" },
      { "word": "wagon", "meaning": "马车，货车" },
      { "word": "yacht", "meaning": "游艇" }
    ]
  },
  {
    "id": "p20",
    "tab": "Passage 20 · 历史遗迹与考古探索",
    "title": "Preserving Forgotten Heritage",
    "subtitle": "历史建筑、考古发掘与文化传承（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "Perched on a limestone ridge, the medieval castle and its surrounding estate once symbolized the prestige of a renowned noble family. After centuries of slow decay and architectural obsolescence, the grand mansion was recently restored by historians eager to spark a local cultural renaissance. Inside a quiet courtyard, archaeologists uncovered a weathered stone fragment bearing an obscure inscription that craftsmen had taken weeks to engrave.",
      "Excavations beneath the eastern wing revealed a mysterious burial tomb alongside a small shrine erected long before the regional conquest. Among the artifacts lay several silver coins in mint condition, each showing a revered ruler on its obverse face. Nearby stood the ruins of an older temple where an ancient tribe once gathered to perform a seasonal rite and a harvest ritual.",
      "Although local myth and village superstition long kept curious visitors away, scholars now treat the site with deep reverence. Every notable discovery reminds modern communities that preserving tangible history protects stories that might otherwise vanish forever."
    ],
    "translations": [
      "矗立在石灰岩山脊上的中世纪城堡及其周边庄园，曾象征着一个享有盛誉的贵族家族的威望。历经数个世纪的缓慢衰退与建筑荒废，这座宏伟宅邸最近在渴望推动当地文化复兴的历史学家努力下得以修复。在一处安静庭院中，考古学家发掘出一块风化的石块碎片，上面刻着工匠耗时数周雕刻的晦涩铭文。",
      "东翼地下的发掘工作揭示了一座神秘墓葬，旁边还有一座早在区域征服之前就已建起的小型神庙。出土文物中包括几枚品相崭新完美的银币，正面均印有一位受尊敬统治者的头像。不远处是一座更古老神殿的遗址，某个古代部落曾聚集于此举行季节性礼仪与丰收仪式。",
      "尽管当地神话和乡村迷信长期让好奇的游客望而却步，但学者们如今对这处遗址怀有深深的崇敬。每一项显著发现都在提醒现代社区：保护有形的历史遗迹，就是守护那些原本可能永远消逝的故事。"
    ],
    "vocab": [
      { "word": "castle", "meaning": "城堡" },
      { "word": "conquest", "meaning": "征服，战胜" },
      { "word": "decay", "meaning": "衰退，下滑" },
      { "word": "engrave", "meaning": "铭记，雕刻" },
      { "word": "erected", "meaning": "建立，架起" },
      { "word": "estate", "meaning": "庄园，校区地产" },
      { "word": "fragment", "meaning": "碎片，片段" },
      { "word": "mansion", "meaning": "宅邸，公馆" },
      { "word": "medieval", "meaning": "中世纪的" },
      { "word": "mint", "meaning": "崭新完美的（in mint condition）" },
      { "word": "mysterious", "meaning": "神秘的" },
      { "word": "myth", "meaning": "神话，虚构的故事" },
      { "word": "notable", "meaning": "显著的，著名的" },
      { "word": "obscure", "meaning": "晦涩难懂的，模糊的" },
      { "word": "obsolescence", "meaning": "荒废，过时，淘汰" },
      { "word": "obverse", "meaning": "（硬币或奖章的）正面 (reverse 反面)" },
      { "word": "prestige", "meaning": "声望，威信" },
      { "word": "renaissance", "meaning": "复兴，复苏" },
      { "word": "renowned", "meaning": "著名的，享有盛誉的" },
      { "word": "restored", "meaning": "翻新的，修复的" },
      { "word": "revered", "meaning": "受尊敬的" },
      { "word": "reverence", "meaning": "敬意，崇敬" },
      { "word": "rite", "meaning": "仪式，礼仪" },
      { "word": "ritual", "meaning": "习惯，仪式" },
      { "word": "shrine", "meaning": "神庙，圣地" },
      { "word": "superstition", "meaning": "迷信" },
      { "word": "temple", "meaning": "寺庙，神殿" },
      { "word": "tomb", "meaning": "坟墓，埋葬地" },
      { "word": "tribe", "meaning": "团伙，部落" }
    ]
  },
  {
    "id": "p21",
    "tab": "Passage 21 · 科学与技术创新",
    "title": "From Hypothesis to Breakthrough",
    "subtitle": "科研方法、实验验证与技术创新（CELPIP Reading Part 4 风格）",
    "paragraphs": [
      "Before a laboratory applies for a patent, researchers must prove that their prototype demonstrates genuine originality rather than a mere imitation of existing devices. In Dr. Patel's physics lab, developing a compact space-weather sensor required deep expertise and an unprecedented willingness to challenge every flawed assumption. Even a single hypothetical error in a core equation could ruin months of work.",
      "To test her hypothesis, the team measured how trace levels of radioactivity and heated mercury vapor react to bursts of radiation simulating a passing meteor. At each timed interval, sensors recorded a precise sequence of readings to check whether changes in one chemical substance would correspond to shifts in magnetic output. The strong statistical correlation electrified the entire research group, opening a new dimension in planetary exploration across the vast universe—a field whose questions seem to stretch toward infinity.",
      "Of course, translating theory into hardware involves humble tasks as well: sealing circuits with conductive paste, checking the exact insertion of each micro-coil, and running safe ignition tests without using any living guinea pig as a test subject. Because external interference can distort intrinsic signals, careful calibration remains a staple of reliable science."
    ],
    "translations": [
      "在实验室申请专利之前，研究人员必须证明他们的样机具备真正的独创性，而不仅仅是对现有设备的模仿。在帕特尔博士的物理实验室里，研发紧凑型空间天气传感器不仅需要深厚的专业知识，还需要前所未有的勇气去质疑每一个有缺陷的假设。哪怕核心公式中出现一个假想误差，都可能毁掉数月心血。",
      "为了检验她的假设，团队测量了微量放射性和加热后的水银蒸气在模拟流星掠过的辐射脉冲下的反应。在每个设定时间间隔内，传感器都会记录精确的数据序列，以验证某种化学物质的变化是否与磁输出波动相呼应。显著的统计相关性令整个研究团队振奋不已，为广阔宇宙中的行星探索开辟了新维度——这一领域的未知仿佛延伸向无限。",
      "当然，把理论转化为硬件同样少不了朴实细致的工作：用导电浆糊密封电路、核查每个微线圈的精准插入，并在不使用任何活体试验品的情况下开展安全点火测试。由于外部干扰会扭曲内在信号，严谨校准始终是可靠科研不可或缺的基础。"
    ],
    "vocab": [
      { "word": "correlation", "meaning": "关联，相关性" },
      { "word": "correspond", "meaning": "相呼应，相符合" },
      { "word": "dimension", "meaning": "维度，方面" },
      { "word": "electrified", "meaning": "使振奋，使激动；通电" },
      { "word": "equation", "meaning": "公式，等式" },
      { "word": "expertise", "meaning": "专业知识，专长" },
      { "word": "external", "meaning": "外部的，外在的" },
      { "word": "flawed", "meaning": "有缺陷的 (反义: flawlessly 完美地)" },
      { "word": "guinea", "meaning": "试验品 (guinea pig 小白鼠)" },
      { "word": "hypothesis", "meaning": "假设，猜想" },
      { "word": "hypothetical", "meaning": "假设的，假想的" },
      { "word": "ignition", "meaning": "启动，点燃" },
      { "word": "imitation", "meaning": "模仿，仿制品" },
      { "word": "infinity", "meaning": "无限，永远" },
      { "word": "insertion", "meaning": "投入，插入，注入" },
      { "word": "interval", "meaning": "间隔，周期" },
      { "word": "intrinsic", "meaning": "内在的，固有的" },
      { "word": "mercury", "meaning": "水银，汞" },
      { "word": "meteor", "meaning": "流星" },
      { "word": "originality", "meaning": "原创性，独创性" },
      { "word": "paste", "meaning": "粘合，拼合；浆糊" },
      { "word": "patent", "meaning": "专利，专利权" },
      { "word": "prototype", "meaning": "原型，样机" },
      { "word": "radioactivity", "meaning": "放射性" },
      { "word": "sequence", "meaning": "一组，一连串，序列" },
      { "word": "staple", "meaning": "钉书钉；常见物" },
      { "word": "substance", "meaning": "实质，精髓，物质" },
      { "word": "universe", "meaning": "全领域，宇宙" },
      { "word": "unprecedented", "meaning": "前所未有的，空前的" }
    ]
  },
  {
    "id": "p22",
    "tab": "Passage 22 · 教育、校园与社会公平",
    "title": "Opening Doors on Campus",
    "subtitle": "高等教育、学术公平与校园改革（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "When Professor Cho became dean of arts, she vowed that every eligible student—not only graduates of elite private schools—would feel welcome in her faculty. Too often, lingering prejudices and subtle assumptions of superiority made first-generation undergraduates feel out of place in introductory seminars. She reminded colleagues that true educational equity does not equate lower standards with inclusion; instead, it ensures that background never serves as an excuse to discriminate or deprive talented learners of mentorship.",
      "In her opening lecture on modern feminism and digital literacy, one respected instructor showed how being truly literate means questioning the sources from which our ideas derive. When a heated campus dispute broke out over scholarship rules, a small group of disruptive protesters attempted to shout down speakers. Some critics looked on with disdain and urged administrators to have the students immediately expelled, arguing that any softer stance was out of question.",
      "Rather than choose to disregard student concerns—a tactic widely despised on campus—the dean invited representatives into open dialogue. That steady endeavor—or endeavour, as the university's historic charter still spelled it—helped dissolve tensions and led to a peaceful dispersal of the crowd. By engaging in respectful debate, both faculty and students showed what a fair community should deem essential."
    ],
    "translations": [
      "当乔教授出任文学院院长时，她立志让每一位符合资格的学生——而不仅仅是精英私立学校的毕业生——都在学院里感到受欢迎。过去，残存的偏见与隐约的优越感常常让第一代大学生在入门研讨课上感到格格不入。她提醒同事们，真正的教育公平绝不是把包容等同于降低标准，而是确保家庭背景永远不会成为歧视或剥夺优秀学生指导机会的借口。",
      "在一堂关于现代女权主义与数字素养的开篇讲座中，一位受人尊敬的讲师指出，真正有文化素养意味着审视我们观念的来源。当校园因奖学金规则爆发激烈争议时，一小群扰乱秩序的抗议者试图打断演讲。一些批评者带着轻蔑旁观，敦促校方立即将闹事学生开除，声称采取任何温和立场都毫无疑问不可接受。",
      "院长没有选择漠视学生诉求——那种做法在校园里历来备受反感——而是邀请学生代表展开公开对话。这份持之以恒的努力（正如大学古老宪章中仍沿用的英式拼写那样）化解了紧张局势，促成了人群的和平散去。通过参与相互尊重的辩论，师生共同展现了公平社区应当视为核心的价值。"
    ],
    "vocab": [
      { "word": "dean", "meaning": "院长，教务长" },
      { "word": "deem", "meaning": "认为，视为" },
      { "word": "deprive", "meaning": "剥夺，使丧失" },
      { "word": "derive", "meaning": "源于，出自" },
      { "word": "despised", "meaning": "受鄙视的，令人反感的" },
      { "word": "discriminate", "meaning": "歧视，区别对待" },
      { "word": "disdain", "meaning": "蔑视，轻蔑" },
      { "word": "dispersal", "meaning": "疏散，散去" },
      { "word": "dispute", "meaning": "争议，争端" },
      { "word": "disregard", "meaning": "忽视，漠视" },
      { "word": "disruptive", "meaning": "破坏性的，扰乱秩序的" },
      { "word": "dissolve", "meaning": "消除，化解；溶解" },
      { "word": "eligible", "meaning": "有资格的，值得的" },
      { "word": "elite", "meaning": "精英" },
      { "word": "endeavor", "meaning": "努力，尽力（美式）" },
      { "word": "endeavour", "meaning": "努力，尽力（英式）" },
      { "word": "engaging in", "meaning": "参与，从事" },
      { "word": "equate", "meaning": "等同，相提并论" },
      { "word": "equity", "meaning": "公平，公正" },
      { "word": "expelled", "meaning": "开除，驱逐" },
      { "word": "feminism", "meaning": "女权主义" },
      { "word": "instructor", "meaning": "指导员，教练" },
      { "word": "introductory", "meaning": "入门的，初步的" },
      { "word": "literacy", "meaning": "文化素养，文采，读写能力" },
      { "word": "literate", "meaning": "有文化的，识字的" },
      { "word": "out of question", "meaning": "毫无疑问（作状语）" },
      { "word": "prejudices", "meaning": "偏见，成见" },
      { "word": "superiority", "meaning": "优越感，优势" }
    ]
  },
  {
    "id": "p23",
    "tab": "Passage 23 · 娱乐、媒体与艺术文化",
    "title": "Spotlight on the Festival Stage",
    "subtitle": "演艺文化、媒体评论与艺术鉴赏（CELPIP Reading Part 2/4 风格）",
    "paragraphs": [
      "Every spring, millions tune in to watch Eurovision and other international broadcasts, eager to see which rising celebrity will steal the spotlight. Last weekend's gala promised a spectacular visual spectacle, blending a traditional Viennese waltz with an unexpectedly haunting solo played on a bamboo flute. Blending folk melodies with modern staging created a distinct, distinctive sound that stood out from the monotonous pop formulas dominating the same genre.",
      "Of course, not every media outlet responded with praise. One notoriously cynical critic—writing for a tabloid with massive daily circulation—dismissed the opening act as harmless fluff with sharp sarcasm, insisting the staging was mediocre once the initial novelty wore off. Yet audiences saw a far more compelling narrative unfold onstage: the dancers managed to portray themes of home and migration with stunning grace and elegant restraint.",
      "Even a guest host known for his dry quip had to pause as the mesmeric finale drew a standing ovation. Fans began to gush over the lead singer online, quickly choosing to dub her the breakout voice of the decade. Far from being overshadowed by bigger stars, her heartfelt performance managed to strike a chord with viewers everywhere, sending her popularity soaring overnight."
    ],
    "translations": [
      "每年春天，数百万人都会收看欧洲歌唱大赛等国际盛事，迫切想看看哪位新晋名人会成为全场焦点。上周末的盛典呈现了一场壮观的视觉奇观，将传统的维也纳华尔兹与一段意想不到、扣人心弦的竹笛独奏融为一体。把民间旋律与现代舞美结合，造就了一种鲜明而独特的声音，在同一流派千篇一律的流行套路中脱颖而出。",
      "当然，并非每家媒体渠道都一致叫好。一位素以愤世嫉俗著称的评论家在一家日发行量巨大的小报上，用尖锐的挖苦将开场表演贬为无关痛痒的消遣，坚称一旦最初的新鲜感褪去，舞台编排其实相当平庸。然而，观众却在舞台上看到了远为引人入胜的叙事：舞者们以令人惊叹的优雅与克制，生动刻画了家园与迁徙的主题。",
      "就连一向爱打趣的客座主持人在令人着迷的压轴演出赢得全场起立鼓掌时也陷入了沉思。粉丝们在网上滔滔不绝地赞美主唱，迅速将她誉为十年来最具突破性的嗓音。她真挚的演绎不仅没有被大牌明星掩盖光芒，反而深深引起了各地观众的共鸣，令她的知名度一夜飙升。"
    ],
    "vocab": [
      { "word": "celebrity", "meaning": "名人" },
      { "word": "circulation", "meaning": "传阅，发行，传播" },
      { "word": "compelling", "meaning": "引人入胜的，令人信服的" },
      { "word": "critic", "meaning": "批评家，爱挑剔的人" },
      { "word": "cynical", "meaning": "愤世嫉俗的，冷嘲的" },
      { "word": "distinct", "meaning": "明显的，独特的" },
      { "word": "distinctive", "meaning": "有特色的，独特的" },
      { "word": "dub", "meaning": "命名，起绰号" },
      { "word": "elegant", "meaning": "优雅的，大方的" },
      { "word": "eurovision", "meaning": "欧洲歌唱大赛" },
      { "word": "fluff", "meaning": "无足轻重的消遣，绒毛" },
      { "word": "flute", "meaning": "长笛" },
      { "word": "genre", "meaning": "流派，体裁，类型" },
      { "word": "gush over", "meaning": "大肆吹捧，滔滔不绝地赞美" },
      { "word": "mediocre", "meaning": "平庸的，普通的" },
      { "word": "mesmeric", "meaning": "迷人的，令人着迷的" },
      { "word": "monotonous", "meaning": "单调乏味的" },
      { "word": "narrative", "meaning": "记述，故事，叙事" },
      { "word": "novelty", "meaning": "新奇，新鲜感" },
      { "word": "outlet", "meaning": "传播渠道，出口" },
      { "word": "overshadowed by", "meaning": "被……掩盖光芒，因……而黯然失色" },
      { "word": "popularity", "meaning": "知名度，流行" },
      { "word": "portray", "meaning": "描绘，展现" },
      { "word": "quip", "meaning": "打趣，俏皮地说" },
      { "word": "sarcasm", "meaning": "讽刺，挖苦" },
      { "word": "spectacle", "meaning": "奇观，作秀场面" },
      { "word": "spectacular", "meaning": "壮观的，惊人的" },
      { "word": "strike a chord with", "meaning": "引起……的共鸣" },
      { "word": "stunning", "meaning": "极美的，令人惊叹的" },
      { "word": "waltz", "meaning": "华尔兹舞" }
    ]
  },
  {
    "id": "p24",
    "tab": "Passage 24 · 体育竞技与个人突破",
    "title": "The Road to the Podium",
    "subtitle": "竞技体育、长期坚持与自我突破（CELPIP Reading Part 2/3 风格）",
    "paragraphs": [
      "What started as a weekend leisure pursuit soon became Maya's driving passion after she joined an adaptive wheelchair basketball league. Preparing for the national tournament—and eventually hoping to qualify for the Paralympics—meant enduring a constant physical grind that could make weaker competitors dread early-morning drills. Yet by virtue of disciplined coaching and a robust training plan, she refused to let her focus fade.",
      "In the semifinal, her team faced an overwhelming favorite led by a former world medallist. Early on, a strict referee called two quick fouls, leaving Maya's squad desperate to dodge another turnover. Rather than concede defeat when the scoreboard tilted against them, the players chose to intensify their defense and reinforce each other's positioning, eager to prove they belonged on the big stage.",
      "During the final quarter, Maya's tempered composure helped her persist through exhaustion and hit the decisive basket that helped knock out the defending champions. Overjoyed teammates lifted her in celebration, thrilled by the extraordinary comeback. Beyond earning long-overdue recognition, her performance offered a bright prospect for younger athletes, continuing to show the way for anyone determined to flourish against the odds."
    ],
    "translations": [
      "最初只是一项周末休闲活动，但在加入轮椅篮球适应性联赛后，很快成为玛雅全情投入的热爱。备战全国锦标赛——并最终争取晋级残奥会——意味着要承受持续不断的体能磨砺，足以让意志薄弱的对手畏惧清晨训练。然而，凭借严谨的指导和强健的训练方案，她从未让自己的专注力消退。",
      "半决赛中，她的球队遭遇了一支由前世界奖牌得主领衔的压倒性夺冠热门。开局不久，严格的裁判便吹罚了两次犯规，令玛雅的队伍急切地想避免再次失误。当比分落后时，队员们没有认输，而是选择加强防守、巩固彼此站位，渴望证明自己配得上大赛舞台。",
      "最后一节，玛雅沉着克制的心态帮助她顶住疲惫，投进关键一球，成功淘汰卫冕冠军。欣喜若狂的队友们将她高高举起，为这场非凡的逆转欢呼。除了赢得迟来的认可，她的表现也为年轻运动员带来了光明前景，继续为所有决心逆境绽放的人指明方向。"
    ],
    "vocab": [
      { "word": "concede", "meaning": "承认，让步" },
      { "word": "constant", "meaning": "持续不断的" },
      { "word": "desperate", "meaning": "急切的，不顾一切的；绝望的" },
      { "word": "dodge", "meaning": "躲避，闪避" },
      { "word": "dread", "meaning": "畏惧，惊恐" },
      { "word": "eager", "meaning": "渴望的，热切的" },
      { "word": "extraordinary", "meaning": "非凡的，惊人的" },
      { "word": "fade", "meaning": "消退，褪色" },
      { "word": "flourish", "meaning": "大显身手，茁壮成长" },
      { "word": "grind", "meaning": "磨灭，折磨" },
      { "word": "intensify", "meaning": "加强，强化" },
      { "word": "knock out", "meaning": "摧毁，击倒" },
      { "word": "league", "meaning": "联盟，协会" },
      { "word": "leisure pursuit", "meaning": "休闲活动，消遣" },
      { "word": "medallist", "meaning": "奖牌获得者" },
      { "word": "overjoyed", "meaning": "欣喜若狂的" },
      { "word": "overwhelming", "meaning": "压倒性的，势不可挡的" },
      { "word": "paralympics", "meaning": "残奥会" },
      { "word": "persist", "meaning": "坚持不懈 (adj. persistent)" },
      { "word": "prospect", "meaning": "前景，展望" },
      { "word": "recognition", "meaning": "认可，赞誉" },
      { "word": "referee", "meaning": "裁判" },
      { "word": "reinforce", "meaning": "加强，巩固" },
      { "word": "robust", "meaning": "结实耐用的，强健的" },
      { "word": "show the way", "meaning": "指明方向，带路" },
      { "word": "tempered", "meaning": "克制的，温和的" },
      { "word": "tournament", "meaning": "锦标赛，比赛" },
      { "word": "virtue of", "meaning": "凭借，由于 (by virtue of)" }
    ]
  },
  {
    "id": "p25",
    "tab": "Passage 25 · 居家生活与社区日常",
    "title": "Hospitality on Maple Street",
    "subtitle": "居家日常、美食招待与社区互助（CELPIP Reading Part 1/2 风格）",
    "paragraphs": [
      "Although my aunt used to reside on a quiet rural ranch, she recently moved into a sunny coastal villa whose modest residence requires far less seasonal maintenance. Last Saturday, while helping her unpack a heavy parcel from the bakery, I noticed the wornout curtain lining needed replacing and a loose brass strip along the doorway gave off a rasping rattle whenever the wind blew. I clumsily bumped the coffee table, knocking a glass tumbler off its cork coaster—luckily it missed the rug, though a berry tart landed with a messy splat on the patio tiles.",
      "After we chucked the ruined pastry into the compost, my aunt laughed and insisted it was no let down at all. She brought out fresh boxes of artisanal confectionery, each piece marked with a delicate cocoa stripe and rich hazelnut flavour. Everything was complimentary—practically on the house, she joked—so guests felt free to gobble the warm scones and even go back for seconds during our casual afternoon gathering.",
      "Before leaving, our neighbor stopped by to say he had to take a rain check on dinner because he was heading to a voluntary community fundraiser. As a longtime patron of local philanthropy, he reminded us that small everyday kindnesses—and deciding to invite the whole block over—are always a good call."
    ],
    "translations": [
      "虽然姨妈过去住在一处安静的乡间牧场，但她最近搬进了一栋阳光充足的海滨别墅，这处大小适中的居所所需的季节性维护要少得多。上周六，帮她拆开一个来自烘焙坊的沉重包裹时，我注意到破旧的窗帘内衬需要更换，门口一条松动的黄铜饰条每逢起风就会发出刺耳的咔哒声。我笨拙地撞到了茶几，把一只平底玻璃杯从软木杯垫上碰落——幸好没弄脏地毯，不过一块浆果塔啪嗒一声摔扁在了露台地砖上。",
      "把摔坏的点心扔进堆肥桶后，姨妈大笑着说这根本不算扫兴。她端出几盒新鲜的手工糖果糕点，每一块都点缀着精致的可可条纹，散发着浓郁的榛子风味。她打趣说今天一切免费——全由主人请客——于是客人们在轻松随意的午后聚会中尽情狼吞虎咽热烤饼，甚至还再来了一份。",
      "临走前，邻居顺道过来打招呼，说晚餐只能改期，因为他要去参加一场自愿性质的社区筹款活动。作为当地公益事业的长期赞助人，他提醒我们，日常点滴的善意——以及决定邀请整条街邻里相聚——永远都是明智的决定。"
    ],
    "vocab": [
      { "word": "casual", "meaning": "随意的，休闲的" },
      { "word": "chucked", "meaning": "扔掉，抛弃" },
      { "word": "clumsily", "meaning": "笨拙地" },
      { "word": "coaster", "meaning": "杯垫" },
      { "word": "complimentary", "meaning": "免费的，赠送的" },
      { "word": "confectionery", "meaning": "甜食，糖果糕点" },
      { "word": "flavour", "meaning": "风味，味道" },
      { "word": "for seconds", "meaning": "再来一份（食物）" },
      { "word": "gobble", "meaning": "狼吞虎咽" },
      { "word": "good call", "meaning": "明智的决定，好主意" },
      { "word": "let down", "meaning": "令人失望的事，扫兴" },
      { "word": "lining", "meaning": "内衬，衬里" },
      { "word": "maintenance", "meaning": "维护，保养" },
      { "word": "on the house", "meaning": "免费的，由店家/主人请客" },
      { "word": "parcel", "meaning": "一份，一点；包裹" },
      { "word": "patron", "meaning": "赞助人，顾客" },
      { "word": "philanthropy", "meaning": "慈善事业，公益基金会" },
      { "word": "ranch", "meaning": "大农场，牧场" },
      { "word": "rasping", "meaning": "刺耳的，沙哑的" },
      { "word": "rattle", "meaning": "咔哒声，咯咯响" },
      { "word": "reside", "meaning": "居住" },
      { "word": "residence", "meaning": "住宅，居所" },
      { "word": "splat", "meaning": "啪嗒摔扁（拟声词）" },
      { "word": "strip", "meaning": "条，带" },
      { "word": "stripe", "meaning": "条纹" },
      { "word": "take a rain check", "meaning": "改期，下次再说" },
      { "word": "tumbler", "meaning": "平底玻璃杯" },
      { "word": "villa", "meaning": "别墅" },
      { "word": "voluntary", "meaning": "自愿的，主动的" },
      { "word": "wornout", "meaning": "磨损的，破旧的" }
    ]
  },
  {
    "id": "p26",
    "tab": "Passage 26 · 人际冲突与态度博弈",
    "title": "Handling Conflict Without Escalation",
    "subtitle": "人际沟通、职场摩擦与情绪化解（CELPIP Reading Part 2/3 风格）",
    "paragraphs": [
      "In high-pressure workplaces, minor disagreements can quickly turn into contentious debates when colleagues stop listening. Last month, a newly appointed supervisor began to chide junior designers harshly during open meetings, using coarse remarks that felt like a verbal slap in the face. Rather than offering helpful guidance, his intimidating tone and spiteful jokes seemed designed to insult anyone who questioned his view—behavior that made even patient teammates quietly loathe and resent Monday briefings.",
      "Soon, workplace friction deepened. Some employees grew gloomy and gloomily withdrew into passive silence, while a pessimistic veteran began to grumble in the break room and scoff at every management email as a lame excuse. When a manipulative manager tried to gloss over the complaints and slant the survey summary to hide the hostile climate, her polished report flatly contradicts what staff experienced daily. Even usually indifferent coworkers could no longer resist speaking up, though a few chose to shun office politics altogether.",
      "Things reached a tipping point when one stressed coordinator became nearly hysterical after a surprise deadline seemed to startle the entire floor—she joked that urgent memos seemed to stalk her day and night. Ultimately, human resources intervened, proving that dismissing valid concerns as dumb or reacting with harsh defensiveness never solves conflict."
    ],
    "translations": [
      "在高压职场环境中，一旦同事们不再倾听，微小的分歧就会迅速演变成充满争议的争论。上个月，一位新上任的主管开始在公开会议上毫不留情地斥责初级设计师，粗俗的言辞宛如当众打脸。他的语气令人生畏，充满恶意的玩笑非但没有提供有益指导，反而像是在侮辱任何质疑他观点的人——这种做法让一向耐心的队友也暗自厌恶并怨恨周一例会。",
      "很快，职场摩擦进一步加深。一些员工情绪低落，阴沉地退回到消极沉默中，而一位悲观的老员工则开始在茶水间发牢骚，把每一封管理层邮件都嗤笑为站不住脚的借口。当一位控制欲强的经理试图轻描淡写地掩盖投诉，并刻意歪曲调查摘要以隐藏充满敌意的氛围时，她粉饰一新的报告与员工的日常体验完全相矛盾。就连平时漠不关心的同事也再也忍不住站出来发声，尽管少数人仍选择彻底回避办公室政治。",
      "当一项突如其来的截止日期惊吓到整个楼层，一名压力过大的协调员几乎情绪失控时，事态达到了临界点——她苦笑着说，紧急备忘录仿佛日夜跟踪着自己。最终，人力资源部介入调解，证明把合理诉求斥为愚蠢或采取严厉防御态度永远无法解决冲突。"
    ],
    "vocab": [
      { "word": "chide", "meaning": "责备，斥责" },
      { "word": "coarse", "meaning": "粗俗的，粗糙的" },
      { "word": "contentious", "meaning": "引起争议的，有异议的" },
      { "word": "contradicts", "meaning": "与……相矛盾，抵触" },
      { "word": "dumb", "meaning": "愚蠢的；哑的" },
      { "word": "friction", "meaning": "摩擦，矛盾" },
      { "word": "gloomily", "meaning": "阴沉地，沮丧地" },
      { "word": "gloss over", "meaning": "掩饰，轻描淡写" },
      { "word": "grumble", "meaning": "抱怨，发牢骚" },
      { "word": "harsh", "meaning": "严厉的，残酷的" },
      { "word": "harshly", "meaning": "严厉地，毫不留情地" },
      { "word": "hostile", "meaning": "敌对的，充满敌意的" },
      { "word": "hysterical", "meaning": "歇斯底里的，情绪失控的" },
      { "word": "indifferent", "meaning": "冷漠的，不关心的" },
      { "word": "insult", "meaning": "侮辱，轻视" },
      { "word": "intimidating", "meaning": "令人生畏的，吓人的" },
      { "word": "lame", "meaning": "站不住脚的，拙劣的" },
      { "word": "loathe", "meaning": "厌恶，讨厌" },
      { "word": "manipulative", "meaning": "操纵他人的，控制欲强的" },
      { "word": "passive", "meaning": "被动的，消极的" },
      { "word": "pessimistic", "meaning": "悲观的 (n. pessimism)" },
      { "word": "resent", "meaning": "怨恨，愤恨" },
      { "word": "resist", "meaning": "抵制，抗拒" },
      { "word": "scoff", "meaning": "嘲笑，嗤笑" },
      { "word": "shun", "meaning": "回避，避开" },
      { "word": "slant", "meaning": "歪曲，使带有倾向性" },
      { "word": "slap", "meaning": "打击，掌掴" },
      { "word": "spiteful", "meaning": "怀恨的，恶意的" },
      { "word": "stalk", "meaning": "跟踪，潜近" },
      { "word": "startle", "meaning": "使惊吓" }
    ]
  },
  {
    "id": "p27",
    "tab": "Passage 27 · 决策思维与人生哲理",
    "title": "The Art of Measured Judgment",
    "subtitle": "理性决策、自我克制与人生反思（CELPIP Reading Part 4 风格）",
    "paragraphs": [
      "In a culture obsessed with instant gratification, cultivating a contemplative mind requires deliberate practice. People who act impulsively or spend irresponsibly often chase every passing whim, treating major life choices like rolling dice with the devil. Whether the temptation is greedy ambition, a stubborn personal vice, or reckless pleasure—like ancient fables warning against rulers who squander power to feast and fornicate—ignoring long-term consequences can quickly prolong avoidable regret.",
      "Thoughtful decision-makers take a calmer, more equable approach. Rather than relying on wishful telepathy or blindly following a first inclination, they pause to weigh the pros and cons carefully. They stay wary of each hidden pitfall and take into account how unanticipated shifts might alter their plans. Even when others urge them to heed the ranking of prestige above substance, wise leaders prefer to heed honest feedback and purge outdated assumptions.",
      "Of course, to err is human, and occasional setbacks are inevitable—nobody can solve every puzzle in advance. Still, trusting well-tested instinct alongside genuine compassion helps clarify any confusing notion. As many seasoned mentors reckon, steady reflection rarely guarantees perfection, yet it consistently guides us toward choices we can live with peacefully."
    ],
    "translations": [
      "在一个沉迷于即时满足感的文化里，培养爱思考的心态需要刻意练习。冲动行事或不负责任地挥霍的人往往追逐每一个短暂念头，把重大人生选择当成与魔鬼掷骰子。无论诱惑是贪婪的野心、顽固的个人恶习，还是毫无节制的放纵——就像古老寓言警示那些挥霍权力、纵情声色的统治者一样——忽视长远后果只会迅速延长本可避免的悔恨。",
      "深思熟虑的决策者则采取更从容平和的态度。他们不寄希望于一厢情愿的心灵感应，也不盲从第一直觉倾向，而是停下来仔细权衡利弊。他们对每一个隐蔽陷阱保持警觉，并将意想不到的变数纳入考虑。即便旁人催促他们看重地位头衔胜过实质内容，明智的领导者仍更愿意听取坦诚反馈，清除过时的成见。",
      "当然，人非圣贤孰能无错，偶尔的挫折不可避免——没有人能提前解开所有难题。不过，在信赖历经检验的直觉的同时怀抱真诚的同情心，有助于厘清任何令人困惑的观念。正如许多经验丰富的导师所认为的，沉稳反思虽不能保证完美，却总能引领我们做出问心无愧的选择。"
    ],
    "vocab": [
      { "word": "compassion", "meaning": "同情，怜悯" },
      { "word": "cons", "meaning": "弊端，缺点 (pros and cons 利弊)" },
      { "word": "contemplative", "meaning": "沉思的，爱思考的" },
      { "word": "devil", "meaning": "魔鬼" },
      { "word": "dice", "meaning": "骰子" },
      { "word": "equable", "meaning": "温和的，平和的" },
      { "word": "err", "meaning": "犯错，出差错" },
      { "word": "fornicate", "meaning": "放纵狂欢（原义：私通）" },
      { "word": "gratification", "meaning": "满足感" },
      { "word": "greedy", "meaning": "贪心的，渴望的" },
      { "word": "heed", "meaning": "注意，听从" },
      { "word": "heed the ranking", "meaning": "看重地位/头衔" },
      { "word": "impulsively", "meaning": "冲动地" },
      { "word": "inclination", "meaning": "倾向，直觉，意愿" },
      { "word": "inevitable", "meaning": "不可避免的" },
      { "word": "instinct", "meaning": "直觉，本能" },
      { "word": "irresponsibly", "meaning": "不负责任地" },
      { "word": "notion", "meaning": "观念，想法" },
      { "word": "obsessed", "meaning": "着迷的，沉迷的" },
      { "word": "pitfall", "meaning": "陷阱，隐患" },
      { "word": "prolong", "meaning": "延长，延续" },
      { "word": "purge", "meaning": "清除，消除" },
      { "word": "puzzle", "meaning": "疑惑，难题" },
      { "word": "reckon", "meaning": "认为，料想" },
      { "word": "take into account", "meaning": "把……纳入考虑" },
      { "word": "telepathy", "meaning": "心灵感应" },
      { "word": "unanticipated", "meaning": "意想不到的，未预料到的" },
      { "word": "vice", "meaning": "恶习，不良嗜好" },
      { "word": "wary", "meaning": "谨慎的，警觉的" }
    ]
  },
  {
    "id": "p28",
    "tab": "Passage 28 · 城市变迁与生活观察",
    "title": "Reshaping the Waterfront District",
    "subtitle": "城市更新、公共空间与社区发展（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "Situated along the riverbend, the newly redesigned waterfront parks comprise three interconnected zones that complement the city's historic brick warehouses. For decades, residents watched the old industrial strip slowly deteriorate as heavy freight moved elsewhere, leaving behind shattered glass, empty lots, and an ominous sense of neglect. Whenever recent winter storms caused river levels to surge, destructive flooding would recur, creating a major obstacle for small shops trying to stay open.",
      "To reverse that decline, municipal planners launched an ambitious renewal scheme designed to extend the pedestrian boardwalk and add spacious plazas with improved evening security. Although building a gigantic floodwall required immense public investment, engineers noted that strong infrastructure must precede private development. Today, families and cyclists are the predominant visitors, and outdoor concerts frequently coincide with weekend farmers' markets.",
      "A myriad of native trees now line the paths, helping diminish summer heat while giving migratory birds a quiet refuge before the forthcoming autumn migration. Community volunteers who act as the park's informal guardian group believe these permanent upgrades will remain prevalent models for neighboring cities—provided local councils possess the patience to address problematic crowding before rumors of budget cuts scatter public support and make debates revolve around short-term politics."
    ],
    "translations": [
      "坐落于河湾沿岸的新规划滨水公园由三个相互连通的区域组成，与城市历史悠久的红砖仓库相得益彰。几十年来，随着重型货运迁往他处，居民们眼看着老工业带日渐衰退，只留下破碎的玻璃、空置地块和令人不安的荒凉感。每当近期冬季暴风雪导致河水暴涨，破坏性洪水便会再次发生，给努力维持营业的小商户造成巨大障碍。",
      "为扭转颓势，市政规划师启动了一项雄心勃勃的更新方案，旨在延伸步行木栈道，并增设宽敞广场及更完善的夜间安保。尽管修建巨型防洪堤需要庞大的公共投入，但工程师指出，坚固的基础设施必须先行于商业开发。如今，家庭和骑行者成为主要访客，露天音乐会也常与周末农夫市集同步举行。",
      "无数本土树木如今排列在步道两旁，既有助于缓解夏季酷热，又在即将到来的秋季迁徙前为候鸟提供静谧栖息地。充当公园非正式守护者的社区志愿者相信，只要地方议会拥有足够的耐心去解决令人头疼的拥挤问题——不让削减预算的传言打散公众支持、使讨论沦为围绕短期政治的争执——这些永久性改造就将成为周边城市普遍效仿的典范。"
    ],
    "vocab": [
      { "word": "coincide", "meaning": "一致，吻合，同时发生" },
      { "word": "complement", "meaning": "补充，点缀" },
      { "word": "comprise", "meaning": "由……组成，包含" },
      { "word": "destructive", "meaning": "破坏性的，有害的" },
      { "word": "deteriorate", "meaning": "恶化，降低" },
      { "word": "diminish", "meaning": "削弱，降低" },
      { "word": "extend", "meaning": "延伸，延长" },
      { "word": "forthcoming", "meaning": "即将到来的" },
      { "word": "gigantic", "meaning": "巨大的" },
      { "word": "guardian", "meaning": "守护者，护卫" },
      { "word": "immense", "meaning": "巨大的，庞大的" },
      { "word": "myriad", "meaning": "无数的，大量的" },
      { "word": "obstacle", "meaning": "障碍，困难" },
      { "word": "ominous", "meaning": "不祥的，恶兆的" },
      { "word": "permanent", "meaning": "持久的，永久的" },
      { "word": "possess", "meaning": "占有，拥有" },
      { "word": "precede", "meaning": "在……之前，引领" },
      { "word": "predominant", "meaning": "占主导地位的，显著的" },
      { "word": "prevalent", "meaning": "普遍的，流行的" },
      { "word": "problematic", "meaning": "有问题的，成问题的" },
      { "word": "provided", "meaning": "假如，只要" },
      { "word": "recent", "meaning": "最近的" },
      { "word": "recur", "meaning": "再次发生，重现" },
      { "word": "revolve", "meaning": "围绕，旋转" },
      { "word": "scatter", "meaning": "散播，飘散" },
      { "word": "scheme", "meaning": "计划，方案" },
      { "word": "security", "meaning": "安保，安全" },
      { "word": "shattered", "meaning": "破碎的，受挫的" },
      { "word": "situated", "meaning": "处于某种状态的，位于" },
      { "word": "spacious", "meaning": "宽敞的，开阔的" },
      { "word": "surge", "meaning": "激增，涌动" }
    ]
  },
  {
    "id": "p29",
    "tab": "Passage 29 · 职场沟通与社会洞察",
    "title": "Reading Between the Lines",
    "subtitle": "信息甄别、职场表达与消费洞察（CELPIP Reading Part 3/4 风格）",
    "paragraphs": [
      "In modern advertising, slick campaigns often claim to offer effortless solutions while lavishly decorating every brochure with bold, conspicuous promises. Initially, even careful consumers may feel intrigued when a luxury brand tries to piggyback on a trending health movement, not to mention hiring influencers to convey an aura of exclusivity. Yet closer inspection frequently reveals a stark contrast between glossy slogans and everyday performance—a flaw that can stick out a mile once independent reviews appear.",
      "Experienced editors therefore approach grand announcements with healthy skepticism. Rather than let excitement swell unchecked, they prefer to dispense with hype and touch on the subtle details that companies reluctantly admit in fine print. Sometimes an odd footnote or a single dense passage in an annual report will indicate far more than an entire press conference. When two competing studies reach opposite conclusions, journalists must list the findings respectively so readers can judge which personal preference or measurable trait truly matters.",
      "Of course, complete objectivity can feel elusive, especially when audiences react sentimentally to nostalgic stories or scarlet headlines designed to intrigue the public. Still, a clear recap of verified facts can compel organizations to insist on higher standards—even when the truth is less glamorous than the pitch."
    ],
    "translations": [
      "在现代广告中，圆滑高明的营销活动常常宣称提供毫不费力的解决方案，并在每本宣传册上极尽奢华地堆砌大胆而显眼的承诺。起初，当奢侈品牌试图搭上热门健康潮流的便车，更不用说聘请网红来传递高端专属氛围时，连谨慎的消费者也会感到好奇。然而仔细审视后，光鲜口号与日常实际表现之间往往存在彻底的反差——一旦独立评测出炉，这种缺陷便会显而易见。",
      "因此，经验丰富的编辑会以理性的怀疑态度看待宏大宣称。他们不会任由兴奋情绪盲目膨胀，而是倾向于摒弃炒作，触及那些公司在小字条款中勉强承认的微妙细节。有时，年度报告中一条不起眼的奇特脚注或一段密集段落所透露的信息，远胜于整场新闻发布会。当两项相互竞争的研究得出相反结论时，记者必须分别列出结果，以便读者判断究竟哪项个人偏好或可衡量特质真正重要。",
      "当然，完全客观有时显得难以捉摸，尤其是当受众对怀旧故事或旨在勾起好奇心的劲爆绯闻标题产生多愁善感的共鸣时。尽管如此，一份对核实事实的清晰概述依然能够促使机构坚持更高标准——即便真相远不如推销辞藻那般光鲜亮丽。"
    ],
    "vocab": [
      { "word": "claim", "meaning": "宣称，声称" },
      { "word": "compel", "meaning": "强迫，迫使" },
      { "word": "conspicuous", "meaning": "显眼的，引人注目的" },
      { "word": "convey", "meaning": "传达，表达" },
      { "word": "dispense", "meaning": "免除，放弃 (dispense with)" },
      { "word": "elusive", "meaning": "难以捉摸的，神出鬼没的" },
      { "word": "even", "meaning": "甚至，即使" },
      { "word": "indicate", "meaning": "颁布，表明，指示" },
      { "word": "initially", "meaning": "最初，起初" },
      { "word": "insist", "meaning": "坚持，坚称" },
      { "word": "intrigue", "meaning": "引起……的好奇心" },
      { "word": "intrigued", "meaning": "感兴趣的，好奇的" },
      { "word": "lavishly", "meaning": "挥霍地，奢华地" },
      { "word": "not to mention", "meaning": "更不用说" },
      { "word": "odd", "meaning": "奇特的，零散的" },
      { "word": "passage", "meaning": "（辩论/文章）段落，进程" },
      { "word": "piggyback", "meaning": "搭便车，依附于" },
      { "word": "preference", "meaning": "偏好，倾向" },
      { "word": "recap", "meaning": "简要回顾，概述" },
      { "word": "reluctantly", "meaning": "不情愿地，勉强地" },
      { "word": "respectively", "meaning": "各自地，分别地" },
      { "word": "scarlet", "meaning": "绯红色的（喻指桃色/劲爆流言）" },
      { "word": "sentimentally", "meaning": "多愁善感地，感情用事地" },
      { "word": "skepticism", "meaning": "怀疑态度" },
      { "word": "slick", "meaning": "高明的，圆滑的" },
      { "word": "stark", "meaning": "彻底的，坦率的" },
      { "word": "stick out a mile", "meaning": "显而易见，非常明显" },
      { "word": "subtle", "meaning": "隐蔽的，微妙的" },
      { "word": "swell", "meaning": "膨胀（swell with pride 得意忘形）" },
      { "word": "touch on", "meaning": "涉及，谈及" },
      { "word": "trait", "meaning": "特点，特质" }
    ]
  }
];

const EXTRA_SENTENCES = {
  metropolises: [
    "Major metropolises around the world are investing heavily in electric bus fleets.",
    "Living in sprawling metropolises often means trading shorter commutes for higher rent."
  ],
  infrastructure: [
    "Aging water infrastructure caused several main breaks across the downtown core last winter.",
    "Upgrading digital infrastructure is essential for supporting remote workers in rural towns."
  ],
  municipality: [
    "The municipality announced new guidelines for curbside recycling starting this October.",
    "Residents can apply online if they need a permit from the local municipality."
  ],
  citywide: [
    "The library launched a citywide summer reading challenge for elementary students.",
    "A citywide power outage briefly halted subway service during Tuesday's storm."
  ],
  renovate: [
    "We plan to renovate the basement into a bright home office before the new year.",
    "The landlord hired a local crew to renovate the lobby and replace the front doors."
  ],
  allocate: [
    "The committee decided to allocate half of the grant to after-school youth programs.",
    "Managers must allocate enough time for quality testing before launching the update."
  ],
  revenue: [
    "Ticket sales generated enough revenue to cover all venue and equipment costs.",
    "Tourism revenue rebounded sharply once international flight schedules returned to normal."
  ],
  sustainable: [
    "Switching to refillable packaging is a practical and sustainable step for small cafes.",
    "Urban planners are promoting sustainable housing designs that cut winter heating bills."
  ],
  proponents: [
    "Proponents of the bike lane argue that it will make school drop-offs much safer.",
    "Several proponents spoke at the town hall to highlight the project's long-term savings."
  ],
  applaud: [
    "Neighbors were quick to applaud the volunteers who cleaned up the riverbank park.",
    "Consumer groups applaud the new rule requiring clear refund policies at checkout."
  ],
  amenities: [
    "The new apartment building offers great amenities, including a gym and rooftop garden.",
    "Easy access to parks and transit amenities makes this neighborhood popular with families."
  ],
  foster: [
    "Weekly team lunches help foster stronger trust across different departments.",
    "Community gardens foster a welcoming sense of connection among new residents."
  ],
  mitigate: [
    "Planting more shade trees can help mitigate extreme summer heat in paved plazas.",
    "Early communication with clients helps mitigate misunderstandings when schedules shift."
  ],
  disruption: [
    "Overnight track maintenance was scheduled to avoid daytime disruption for commuters.",
    "The software migration went smoothly with almost zero disruption to customer support."
  ],
  councillors: [
    "Local councillors hosted a town hall meeting to hear feedback on the new zoning bylaw.",
    "Several councillors urged the city to expand snow-clearing routes on side streets."
  ],
  skeptical: [
    "Many commuters remained skeptical that the express line would finish on schedule.",
    "She was initially skeptical about online workshops, but the interactive format won her over."
  ],
  mandated: [
    "Provincial safety rules mandated regular fire inspections for all commercial kitchens.",
    "The new policy mandated clear nutrition labels on every packaged lunch item."
  ],
  deposit: [
    "Tenants must pay a refundable security deposit before picking up the apartment keys.",
    "We placed a small deposit to reserve the banquet hall for next month's workshop."
  ],
  tolls: [
    "Electronic highway tolls are billed automatically using a windshield transponder.",
    "Drivers complained that higher bridge tolls increased their weekly commuting expenses."
  ],
  suburban: [
    "Many young families moved to quieter suburban neighborhoods for larger backyards.",
    "New express buses connect suburban stations directly to the downtown financial district."
  ],
  impose: [
    "The city decided to impose temporary watering restrictions during the July dry spell.",
    "Airlines impose extra baggage fees when suitcases exceed the standard weight limit."
  ],
  constraint: [
    "A tight budget was the biggest constraint when organizing the community festival.",
    "Time constraint forced the team to focus on the three most urgent software bugs first."
  ],
  preliminary: [
    "Preliminary survey results suggest that most residents favor extended library hours.",
    "The architect shared preliminary sketches before finalizing the construction blueprint."
  ],
  projections: [
    "Updated sales projections show steady growth heading into the holiday quarter.",
    "Weather projections warn of heavy snowfall along the mountain pass tomorrow morning."
  ],
  "wreak havoc": [
    "Sudden freezing rain can wreak havoc on morning commuter schedules.",
    "A single misconfigured server update can wreak havoc on an entire online store."
  ],
  vicinity: [
    "Several cozy cafes are located in the immediate vicinity of the train station.",
    "Construction crews notified all homeowners in the vicinity before shutting off water."
  ],
  dwindle: [
    "Volunteer sign-ups tend to dwindle during midwinter unless reminders are sent out.",
    "Without steady rainfall, reservoir levels began to dwindle by late August."
  ],
  plunge: [
    "Temperatures are expected to plunge below freezing right after tonight's rainstorm.",
    "Hotel bookings often plunge in November before picking up again for the holidays."
  ],
  abruptly: [
    "The outdoor concert ended abruptly when thunderclouds rolled in over the bay.",
    "She stopped speaking abruptly after noticing an error on the presentation slide."
  ],
  "in light of": [
    "In light of recent safety feedback, the school added crossing guards at both gates.",
    "The airline waived change fees in light of the severe winter storm warning."
  ],
  objections: [
    "Residents raised strong objections to building a late-night warehouse near the park.",
    "After addressing all safety objections, the board unanimously approved the proposal."
  ],
  regulator: [
    "The telecom regulator ordered providers to simplify their monthly billing statements.",
    "A financial regulator reviewed the merger to ensure fair competition for consumers."
  ],
  transparent: [
    "Customers appreciate transparent pricing with no surprise service fees at checkout.",
    "The board promised a transparent selection process for the next community director."
  ],
  stakeholders: [
    "Project managers invited all key stakeholders to review the timeline before launch.",
    "Balancing the needs of different stakeholders is essential in urban redevelopment."
  ],
  convention: [
    "Over two thousand delegates attended the annual teachers' convention downtown this weekend.",
    "Shaking hands when meeting a new client remains a standard business convention across North America."
  ],
  reconcile: [
    "A neutral mediator helped both departments reconcile their differences over staffing.",
    "It took hours to reconcile the warehouse inventory list with the online sales records."
  ],
  feasible: [
    "Running a weekend shuttle bus proved far more feasible than building a new parking garage.",
    "Let us review whether your proposed timeline is feasible given our current staffing."
  ],
  equitable: [
    "The union pushed for a more equitable distribution of weekend shifts among staff.",
    "An equitable transit fare system ensures low-income riders are not priced out."
  ],
  outperform: [
    "Compact hybrid cars continue to outperform older models in city fuel efficiency.",
    "Consistent teamwork allowed the regional branch to outperform every sales forecast."
  ],
  devise: [
    "Engineers worked overnight to devise a temporary bypass for the damaged pipeline.",
    "We need to devise a simpler onboarding checklist for seasonal hires."
  ],
  obsolete: [
    "Cloud storage has rendered physical backup tapes largely obsolete in modern offices.",
    "Replacing obsolete billing software saved the clinic hours of manual paperwork."
  ],
  squandered: [
    "The startup squandered its early lead by ignoring customer feedback for two years.",
    "He regretted having squandered his weekend instead of preparing for Monday's interview."
  ],
  surplus: [
    "Any surplus food from the conference will be donated to the neighborhood shelter.",
    "A modest budget surplus allowed the school to buy new science lab microscopes."
  ],
  detrimental: [
    "Skipping sleep before an exam is detrimental to both memory and concentration.",
    "Prolonged noise from the construction site proved detrimental to nearby study spaces."
  ],
  implemented: [
    "The clinic implemented an automated text reminder system that cut missed appointments.",
    "Once the new safety checklist was implemented, workplace incidents dropped noticeably."
  ],
  stringent: [
    "Exporting organic produce requires meeting stringent inspection standards.",
    "The building enforces stringent quiet hours after ten o'clock on weeknights."
  ],
  consolidate: [
    "Moving all client files into one shared portal helped consolidate team communication.",
    "The airline decided to consolidate two half-empty morning flights into a single departure."
  ],
  curb: [
    "Higher downtown parking rates were introduced to curb unnecessary rush-hour driving.",
    "Clear guidelines helped curb duplicate supply orders across different branches."
  ],
  competent: [
    "Hiring a competent bookkeeper gave the small bakery owner peace of mind at tax time.",
    "Customers feel confident when greeted by knowledgeable and competent support staff."
  ],
  oversee: [
    "A senior project manager was appointed to oversee the renovation of all three floors.",
    "Her role is to oversee daily logistics and ensure shipments leave on time."
  ],
  versatile: [
    "A slow cooker is a versatile kitchen appliance for busy weekday meal prep.",
    "Small teams value versatile employees who can handle both design and client calls."
  ],
  grievances: [
    "Management set up monthly listening sessions so workers could air grievances openly.",
    "Ignoring minor customer grievances often leads to negative online reviews."
  ],
  assertive: [
    "Being assertive in negotiations means stating your needs clearly without being rude.",
    "She took an assertive role in the meeting to keep the discussion on track."
  ],
  compassionate: [
    "A compassionate nurse sat with the nervous patient until her family arrived.",
    "During the storm outage, compassionate neighbors checked in on elderly residents."
  ],
  compensation: [
    "Passengers received meal vouchers and fair compensation after the six-hour delay.",
    "Competitive compensation packages help companies retain experienced technicians."
  ],
  accountability: [
    "Clear project milestones improve accountability across every level of the team.",
    "Public transit agencies face growing calls for financial accountability."
  ],
  rebounded: [
    "Local cafe foot traffic rebounded quickly once street repairs were completed.",
    "After a slow first quarter, housing starts rebounded strongly in the spring."
  ],
  alleviate: [
    "Stretching every hour helps alleviate lower-back stiffness during long desk shifts.",
    "Opening an extra checkout lane helped alleviate the lunch-hour queue."
  ],
  vulnerable: [
    "Young seedlings are especially vulnerable to sudden late-spring frosts.",
    "Outdated passwords leave personal accounts vulnerable to unauthorized access."
  ],
  paramount: [
    "Passenger safety remains paramount whenever severe winter weather hits the highway.",
    "Protecting client confidentiality is paramount in legal and medical consulting."
  ],
  eradicate: [
    "Volunteers spent Saturdays pulling weeds to eradicate invasive plants from the ravine.",
    "Strict hygiene protocols helped the hospital eradicate the ward infection quickly."
  ],
  replenish: [
    "Remember to drink plenty of water to replenish fluids after a long summer hike.",
    "Staff restock the shelves every night to replenish popular produce items."
  ],
  scarce: [
    "Affordable downtown parking becomes scarce whenever a major concert is in town.",
    "During the drought, fresh irrigation water grew scarce across the valley."
  ],
  negligent: [
    "The inspection found the contractor negligent for failing to secure the scaffolding.",
    "Leaving confidential files unlocked on a public desk is considered negligent."
  ],
  advocate: [
    "Many pediatricians advocate limiting screen time before bedtime for young children.",
    "Community groups continue to advocate for safer crosswalks near elementary schools."
  ],
  intact: [
    "Despite the rough ferry crossing, every glass jar in the crate arrived intact.",
    "Archaeologists were thrilled to find the ancient mosaic floor almost completely intact."
  ],
  conceal: [
    "Fresh paint could not conceal the water stains on the basement ceiling.",
    "Trying to conceal a minor shipping delay only frustrates waiting customers."
  ],
  controversy: [
    "The proposal to replace the historic library sparked intense local controversy.",
    "A sudden change in grading rules stirred controversy among graduating students."
  ],
  discretion: [
    "Managers have the discretion to approve flexible hours during family emergencies.",
    "Handling sensitive personnel matters requires tact and strict discretion."
  ],
  distort: [
    "Cropping a chart too tightly can distort how dramatic a minor price change looks.",
    "Rumors often distort simple policy updates into unnecessary panic."
  ],
  verdict: [
    "After two days of deliberation, the jury finally delivered a unanimous verdict.",
    "Early taste-testers gave a positive verdict on the bakery's new sourdough recipe."
  ],
  integrity: [
    "Customers trust advisors who demonstrate honesty and professional integrity.",
    "Regular bridge inspections ensure the structural integrity of older crossings."
  ],
  deteriorate: [
    "Road conditions can deteriorate rapidly when freezing rain follows a warm afternoon.",
    "Without regular maintenance, wooden decks begin to deteriorate after a few winters."
  ],
  compatible: [
    "Before buying the ink cartridge, double-check that it is compatible with your printer.",
    "Good roommates usually have compatible sleep schedules and cleaning habits."
  ],
  refrain: [
    "Guests are kindly asked to refrain from using flash photography inside the gallery.",
    "Please refrain from parking in front of the loading dock during business hours."
  ],
  contemplate: [
    "Sitting by the quiet harbor gave her time to contemplate her next career move.",
    "Many homeowners contemplate installing solar panels after seeing winter utility bills."
  ],
  mundane: [
    "Listening to podcasts makes mundane chores like folding laundry much more enjoyable.",
    "Automation now handles many mundane data-entry tasks that used to take hours."
  ],
  crucial: [
    "Backing up your files before upgrading the operating system is a crucial precaution.",
    "Clear signage is crucial for helping visitors navigate a large hospital complex."
  ],
  accelerate: [
    "Hiring two extra developers will accelerate the release of the mobile app.",
    "Warm spring sunshine helped accelerate snowmelt across the northern trails."
  ],
  retrieve: [
    "You can retrieve your digital receipt anytime from your account order history.",
    "A technician was called to retrieve the lost keys from the elevator shaft."
  ],
  scrutinize: [
    "Auditors scrutinize expense claims carefully before approving reimbursements.",
    "Buyers should scrutinize the lease terms before signing a multi-year contract."
  ],
  prosper: [
    "Independent bookstores often prosper when they host regular author readings and clubs.",
    "Small farms can prosper by selling seasonal produce directly at weekend markets."
  ],
  fluctuate: [
    "Fresh berry prices fluctuate widely depending on seasonal harvest weather.",
    "Daily energy levels naturally fluctuate if your sleep schedule changes every weekend."
  ],
  compensate: [
    "Extra bright desk lamps help compensate for short winter daylight hours.",
    "The store offered a gift card to compensate for delivering the wrong chair color."
  ],
  viable: [
    "Carpooling is a viable alternative when late-night bus service is limited.",
    "We tested three prototypes to find the most cost-effective and viable design."
  ],
  overlook: [
    "It is easy to overlook small formatting typos when proofreading your own essay.",
    "Busy managers should never overlook the value of a quick thank-you note."
  ],
  delegate: [
    "Learning to delegate routine tasks frees up leaders for long-term planning.",
    "She decided to delegate venue catering to an experienced event coordinator."
  ],
  compromise: [
    "Both neighbors reached a fair compromise on trimming the shared cedar hedge.",
    "We refused to compromise on safety standards just to finish a week early."
  ],
  precedent: [
    "Approving one remote-work exception could set a precedent for the entire division.",
    "The landmark ruling established a clear legal precedent for digital privacy."
  ],
  provoke: [
    "Careless remarks in a tense meeting can easily provoke an unnecessary argument.",
    "The thought-provoking documentary continued to provoke lively debate after class."
  ],
  uphold: [
    "Inspectors are tasked with ensuring all restaurants uphold strict food-safety codes.",
    "Community sports leagues rely on referees to uphold fair play."
  ],
  withhold: [
    "Tenants cannot legally withhold rent without following proper dispute procedures.",
    "The agency decided not to withhold the safety report from the public."
  ],
  evolve: [
    "Workplace communication norms continue to evolve as hybrid teams become standard.",
    "Good recipes often evolve over time as cooks adjust spices to local tastes."
  ],
  hazard: [
    "Icy steps outside the entrance pose a serious slipping hazard every morning.",
    "Properly storing paint cans reduces fire hazard in residential garages."
  ],
  obscure: [
    "Tall hedges should not obscure drivers' view at residential street corners.",
    "The historian translated an obscure dialect found on nineteenth-century letters."
  ],
  unprecedented: [
    "The community food bank saw an unprecedented surge in donations this December.",
    "Advances in battery storage have enabled unprecedented growth in solar microgrids."
  ],
  compelling: [
    "She presented compelling evidence that flexible hours boosted overall productivity.",
    "A compelling opening paragraph encourages readers to finish the entire article."
  ],
  persist: [
    "If mild symptoms persist for more than a week, schedule a visit with your doctor.",
    "Language learners who persist with daily reading notice steady vocabulary gains."
  ],
  reinforce: [
    "Short weekly quizzes help reinforce new vocabulary learned during class.",
    "Steel brackets were added to reinforce the older wooden porch steps."
  ],
  inevitable: [
    "Minor traffic delays are almost inevitable during major highway bridge repairs.",
    "With rapid urban growth, higher demand for public transit was inevitable."
  ],
  coincide: [
    "The outdoor art fair was scheduled to coincide with the city's summer jazz festival.",
    "My lunch break happens to coincide with the post office's quietest hour."
  ],
  prevalent: [
    "Contactless mobile payments have become prevalent even at small farmers' markets.",
    "Seasonal allergies are especially prevalent when tree pollen peaks in May."
  ],
  conspicuous: [
    "Bright orange vests make road workers conspicuous to drivers from a distance.",
    "A conspicuous typo on the front banner was fixed right before doors opened."
  ],
  reluctantly: [
    "He reluctantly agreed to postpone the camping trip when heavy storms were forecast.",
    "The committee reluctantly cut two elective workshops due to room shortages."
  ],
  skepticism: [
    "Bold claims of overnight weight loss deserve a healthy dose of skepticism.",
    "Initial skepticism faded once residents saw how smoothly the new roundabout worked."
  ]
};

window.CELPIP_CONTENT.PASSAGES = PASSAGES;
window.CELPIP_CONTENT.EXTRA_SENTENCES = EXTRA_SENTENCES;
