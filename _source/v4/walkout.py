# Clear v4 第 17–18 章："我"走出来。在仓库根目录运行：python3 _source/v4/walkout.py
import re
R = '_source/v4/clear/ch/'

def sub(s, old, new):
    assert s.count(old) == 1, old[:60]
    return s.replace(old, new)

# ---------------- c17
s = open(R + 'c17.py', encoding='utf-8').read()
s = sub(s, '''("Then she asked me what my takeaway from the festival was, and I said it had been a very good festival.", "然后她问我，这个节日我最大的【收获|takeaway】是什么，我说，这是一个很好的节日。"),
''', '''("Then she asked me what my takeaway from the festival was, and I said it had been a very good festival.", "然后她问我，这个节日我最大的【收获|takeaway】是什么，我说，这是一个很好的节日。"),
("Later, on the shore road, she told me that her first year in the city had been the hardest year of her life.", "后来在海边路上，她告诉我，她在城里的第一年，是她这辈子最难的一年。"),
("\\"Here everyone already knew what I was: the girl who sees things,\\" she said. \\"There nobody knew, so I had to find out.\\"", "“在这里，大家早就知道我是什么人：那个能看见东西的女孩，”她说，“在那里谁也不知道，所以我得自己去弄明白。”"),
("Then she asked me what I had done in this town that was not already in one of Frank's notebooks.", "然后她问我，我在这个镇上做过的事，有哪一件不是早就写在 Frank 的某本笔记里的。"),
("I did not have an answer, and she did not wait for one.", "我答不上来，她也没等我回答。"),
''')
s = sub(s, '''("The river was not angry; it only kept going down.", "河没有生气，它只是一直往下流。"),
''', '''("The river was not angry; it only kept going down.", "河没有生气，它只是一直往下流。"),
("Only the water that went up into the sky as rain ever came down on the other side of the hill.", "只有升到天上、变成雨的那些水，才落到了山的另一边。"),
''')
open(R + 'c17.py', 'w', encoding='utf-8').write(s)

# ---------------- c18
s = open(R + 'c18.py', encoding='utf-8').read()
s = sub(s, '''("Every ten years a storm, and every ten years a man from the hill; the books were not a record of days; they were a circle.", "每十年一场风暴，每十年一个从山上来的人；这些本子不是日记，是一个圆圈。"),
''', '''("Every ten years a storm, and every ten years a man from the hill; the books were not a record of days; they were a circle.", "每十年一场风暴，每十年一个从山上来的人；这些本子不是日记，是一个圆圈。"),
("I found the man from the hill in every ten years, each time with a different name and the same kind smile.", "每一个十年里，我都找到了那个从山上来的人，每次名字不同，笑容一样和气。"),
("This year, I saw, he had my name: I was the one with the plan and the numbers, working for the people on the hill.", "我看出来了，今年他用的是我的名字：带着计划和数字、替山上的人做事的，就是我。"),
''')
i = s.index('("Maya left for the city in January')
j = s.index('"##",\n("That winter the Santos family')
s = s[:i] + s[j:]
i = s.index('("In the spring the regional paper wrote about the town again')
s = s[:i] + '''"##",
("In January Frank asked me to read his last notebook back to him, the one from this year.", "一月，Frank 让我把他最后一本、也就是今年的那本笔记念给他听。"),
("When I finished, he was quiet for a long time, and then he said, \\"Fifty years I stayed here, and all I wrote down was a circle.\\"", "我念完以后，他沉默了很久，然后说：“我在这里待了五十年，写下来的只是一个圆圈。”"),
("\\"You put my books in order. Now don't become one of them.\\"", "“你把我的本子排好了。现在，别变成其中的一本。”"),
("I said the town needed people who stayed, and he said it had always had people who stayed; what it had never had was enough people who went away and came back knowing something new.", "我说，镇上需要留下来的人；他说，镇上从来不缺留下来的人，缺的是走出去、再带着新东西回来的人。"),
("Eleanor heard it from the kitchen and said nothing, and that was how I knew she had already thought it herself.", "Eleanor 在厨房里听见了，什么也没说，我就知道，这话她自己早就想过了。"),
("Maya left for the city at the end of January to finish her law degree, and two of the teens went with her on the same bus.", "一月底，Maya 去城里读完她的法律学位，有两个青少年和她坐同一班车走了。"),
("I applied to the same university, to study how coasts and the towns on them change, and in March a letter came with a yes in it.", "我申请了同一所大学，去学海岸和海边的小镇是怎么变化的；三月，来了一封信，答复是可以。"),
"##",
''' + s[i:]
s = s.replace('''("Leo said impressionable children become responsible adults if someone gives them a real job, and he asked me to rearrange his Saturday lessons into a plan for the whole year.", "Leo 说，【容易受影响的|impressionable】孩子，只要有人给他们一份真正的活儿，就会长成【负责任的|responsible】大人；他请我把他星期六的课【重新安排|rearrange】成一整年的计划。"),''',
'''("Leo said impressionable children become responsible adults if someone gives them a real job, and he asked me to rearrange his Saturday lessons into a plan for the whole year before I left.", "Leo 说，【容易受影响的|impressionable】孩子，只要有人给他们一份真正的活儿，就会长成【负责任的|responsible】大人；他请我走之前把他星期六的课【重新安排|rearrange】成一整年的计划。"),''')
i = s.index('("That night I dreamed of a child flying a kite')
s = s[:i].rstrip()
s = re.sub(r'(\s*"##",)+\s*$', '', s) + '''
"##",
("The night before I left, I dreamed I was the boy on the bike again, on the road home.", "离开的前一夜，我又梦见自己是那个骑车回家的男孩。"),
("The same tree stood at the end of the road, the one that every road had brought me back to.", "路的尽头还是那棵树，每一条路都把我带回过它跟前。"),
("This time I did not stop and I did not turn; I rode past it, onto a road I did not know.", "这一次我没有停，也没有掉头；我骑过了它，骑上一条我不认识的路。"),
("When I looked back, the tree was still there, as strong as ever; it only did not need me to stay.", "我回头看，树还在那里，跟以前一样结实；它只是不需要我留下。"),
"##",
("On the morning of my departure the bus came at seven, the same bus that took the children to school in the next town.", "我【离开|departure】那天早上，公交车七点来，就是送孩子们去邻镇上学的那一班。"),
("Eleanor made breakfast for three, the way she always did, and said that tomorrow she would have to learn to make it for two.", "Eleanor 跟平时一样做了三个人的早饭，说从明天起，她得学着做两个人的了。"),
("Frank gave me an empty notebook and said, \\"Write down something that isn't a circle.\\"", "Frank 给了我一本空白的笔记本，说：“写点不是圆圈的东西。”"),
("Martin's two green dice were in my pocket, still bright; I did not plan to use them, and that was the part that was mine.", "Martin 的两颗绿骰子在我口袋里，还是那么亮；我不打算用它们，这一点是我自己的。"),
("From the bus window I saw the marsh, the school with no children in it, and the tree at the end of the shore road, and for the first time I let them get smaller.", "从车窗里，我看见了盐沼、没有孩子的学校，还有海边路尽头的那棵树；这是第一次，我让它们一点点变小。"),
]
'''
open(R + 'c18.py', 'w', encoding='utf-8').write(s)
print('ok')
