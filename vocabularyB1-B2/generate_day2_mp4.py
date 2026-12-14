#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import asyncio
import os
import shutil
import subprocess
import tempfile
import edge_tts
from PIL import Image, ImageDraw, ImageFont

EXPORT_MODE = "vocab"
EN_VOICE = "en-CA-ClaraNeural"
ZH_VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+0%"
WORD_REPEAT = 2
PAUSE_SECONDS = 1.00
OUTPUT_MP4 = "CELPIP_Day2_17Words.mp4"

VOCAB = [
  {
    "word": "conduct",
    "pos": "v./n.",
    "ipa": "/kənˈdʌkt/ · /ˈkɑːndʌkt/",
    "zh": "进行、实施；行为举止",
    "en": "To organize and carry out an activity; or the way a person behaves in a particular situation.",
    "example": "The human resources department will conduct interviews for the supervisor role next week.",
    "exampleZh": "人力资源部将于下周为主管职位进行面试。"
  },
  {
    "word": "practical",
    "pos": "adj.",
    "ipa": "/ˈpræktɪkəl/",
    "zh": "实际的、实用的",
    "en": "Useful, realistic, and effective in real-world situations rather than just in theory.",
    "example": "Our new intern lacks formal training, but she brings plenty of practical experience.",
    "exampleZh": "我们的新实习生缺乏正式培训，但她带来了丰富的实际经验。"
  },
  {
    "word": "participant",
    "pos": "n.",
    "ipa": "/pɑːrˈtɪsɪpənt/",
    "zh": "参与者",
    "en": "A person who takes part in an activity, meeting, or training program.",
    "example": "Every participant in the leadership workshop received a certificate of completion.",
    "exampleZh": "领导力研讨会的每位参与者都获得了一张结业证书。"
  },
  {
    "word": "instruction",
    "pos": "n.",
    "ipa": "/ɪnˈstrʌkʃən/",
    "zh": "指示、指导、操作说明",
    "en": "Detailed information or directions telling someone how to do or operate something.",
    "example": "Please read the safety instructions carefully before operating the warehouse machinery.",
    "exampleZh": "操作仓库机械前，请仔细阅读安全操作说明。"
  },
  {
    "word": "component",
    "pos": "n.",
    "ipa": "/kəmˈpoʊnənt/",
    "zh": "组成部分、零件",
    "en": "A part or element that combines with others to form a larger system or machine.",
    "example": "Effective teamwork is an essential component of any successful project.",
    "exampleZh": "高效的团队合作是任何成功项目不可或缺的组成部分。"
  },
  {
    "word": "capable",
    "pos": "adj.",
    "ipa": "/ˈkeɪpəbəl/",
    "zh": "有能力的、能胜任的",
    "en": "Having the ability, skill, or qualities needed to do something effectively.",
    "example": "Sarah is fully capable of managing the regional sales team while the director is away.",
    "exampleZh": "总监不在期间，莎拉完全有能力管理区域销售团队。"
  },
  {
    "word": "venture",
    "pos": "n./v.",
    "ipa": "/ˈventʃər/",
    "zh": "企业、风险项目、冒险",
    "en": "A new business project or activity that involves financial risk and uncertainty.",
    "example": "Two local software engineers launched a joint venture to build accounting apps for small shops.",
    "exampleZh": "两位本地软件工程师创办了一家合资企业，为小型商店开发会计应用程序。"
  },
  {
    "word": "shareholder",
    "pos": "n.",
    "ipa": "/ˈʃerˌhoʊldər/",
    "zh": "股东",
    "en": "An owner of shares in a company who receives a portion of its profits.",
    "example": "The CEO presented the annual financial report at the yearly shareholder meeting.",
    "exampleZh": "首席执行官在年度股东大会上提交了年度财务报告。"
  },
  {
    "word": "association",
    "pos": "n.",
    "ipa": "/əˌsoʊsiˈeɪʃən/",
    "zh": "协会、社团、关联",
    "en": "An official group of people who share a profession or interest, or a connection between things.",
    "example": "She joined the Canadian Marketing Association to network with industry professionals.",
    "exampleZh": "她加入了加拿大营销协会，以便与行业专业人士建立人脉。"
  },
  {
    "word": "convert",
    "pos": "v.",
    "ipa": "/kənˈvɜːrt/",
    "zh": "转换、转变、改装",
    "en": "To change something into a different form, system, or use.",
    "example": "The company plans to convert the unused storage floor into a modern coworking space.",
    "exampleZh": "公司计划将闲置的仓储楼层改造成现代化的共享办公空间。"
  },
  {
    "word": "acquisition",
    "pos": "n.",
    "ipa": "/ˌækwɪˈzɪʃən/",
    "zh": "收购、获得",
    "en": "The act of buying another company or obtaining a new skill, asset, or resource.",
    "example": "Following the acquisition of its main competitor, the firm doubled its market share.",
    "exampleZh": "在收购主要竞争对手后，该公司的市场份额翻了一番。"
  },
  {
    "word": "extension",
    "pos": "n.",
    "ipa": "/ɪkˈstenʃən/",
    "zh": "延期、扩展、分机",
    "en": "Extra time added to a deadline, an addition to a building, or an internal phone line.",
    "example": "Our project team requested a one-week extension to finish testing the new software.",
    "exampleZh": "我们的项目团队申请了一周的延期，以完成新软件的测试。"
  },
  {
    "word": "expansion",
    "pos": "n.",
    "ipa": "/ɪkˈspænʃən/",
    "zh": "扩张、扩大、拓展",
    "en": "The process of becoming larger in size, scope, or business operations.",
    "example": "The coffee chain announced its expansion into three new cities across Western Canada.",
    "exampleZh": "这家连锁咖啡店宣布向加拿大西部的三个新城市扩张。"
  },
  {
    "word": "innovation",
    "pos": "n.",
    "ipa": "/ˌɪnəˈveɪʃən/",
    "zh": "创新、新方法",
    "en": "A new idea, method, or product that improves how things are done.",
    "example": "Continuous innovation helps small businesses stay competitive in a changing economy.",
    "exampleZh": "持续创新有助于小企业在不断变化的经济中保持竞争力。"
  },
  {
    "word": "substitute",
    "pos": "n./v.",
    "ipa": "/ˈsʌbstɪtuːt/",
    "zh": "替代品、代替者；代替",
    "en": "A person or thing that takes the place of another, or to use something instead of another.",
    "example": "Video calls are convenient, but they cannot fully substitute for face-to-face client meetings.",
    "exampleZh": "视频通话虽然方便，但无法完全替代与客户面对面的会谈。"
  },
  {
    "word": "attraction",
    "pos": "n.",
    "ipa": "/əˈtrækʃən/",
    "zh": "吸引力、吸引人的事物",
    "en": "A feature or quality that makes a job, product, or place appealing to people.",
    "example": "Flexible remote work hours are a major attraction for job applicants in the tech sector.",
    "exampleZh": "灵活的远程办公时间对科技行业的求职者来说是一大吸引力。"
  },
  {
    "word": "invent",
    "pos": "v.",
    "ipa": "/ɪnˈvent/",
    "zh": "发明、创造",
    "en": "To design or create something completely new that did not exist before.",
    "example": "A local startup invented a smart packaging sensor that alerts grocers when food spoils.",
    "exampleZh": "一家本地初创公司发明了一种智能包装传感器，可在食物变质时向杂货商发出警报。"
  }
]
VOCAB_MAP = {v["word"]: v for v in VOCAB}
PASSAGE = [
  {
    "id": 1,
    "en": "Five years ago, two engineers in Toronto decided to launch a small business venture.",
    "zh": "五年前，多伦多的两位工程师决定创办一家小型商业风险企业。",
    "words": [
      "venture"
    ]
  },
  {
    "id": 2,
    "en": "Their goal was to invent a smart inventory system that could substitute for outdated paper ledgers in local grocery stores.",
    "zh": "他们的目标是发明一套智能库存系统，用来替代本地杂货店里老旧的纸质账本。",
    "words": [
      "invent",
      "substitute"
    ]
  },
  {
    "id": 3,
    "en": "In the early days, the team members had limited formal training, but they brought plenty of practical experience, which proved to be the most essential component of their product development.",
    "zh": "成立初期，团队成员缺乏正式培训，但他们带来了丰富的实际经验，事实证明这是产品开发中最核心的组成部分。",
    "words": [
      "practical",
      "component"
    ]
  },
  {
    "id": 4,
    "en": "To understand market needs, they first decided to conduct in-depth interviews with fifty local store owners.",
    "zh": "为了了解市场需求，他们首先决定对五十位本地店主进行深入访谈。",
    "words": [
      "conduct"
    ]
  },
  {
    "id": 5,
    "en": "Based on the survey results, the team quickly realized they needed to convert their early prototype into a user-friendly mobile application.",
    "zh": "根据调查结果，团队很快意识到他们需要将早期原型机转换为一款简单易用的移动应用程序。",
    "words": [
      "convert"
    ]
  },
  {
    "id": 6,
    "en": "They wrote clear instruction manuals for new hires and promoted a strong culture of innovation during daily meetings.",
    "zh": "他们为新员工编写了清晰的操作说明手册，并在日常会议中大力倡导创新文化。",
    "words": [
      "instruction",
      "innovation"
    ]
  },
  {
    "id": 7,
    "en": "Because the staff were highly capable and reliable, every project participant mastered the new workflow within weeks.",
    "zh": "由于员工能力出众且值得信赖，每位项目参与者都在几周内掌握了新的工作流程。",
    "words": [
      "capable",
      "participant"
    ]
  },
  {
    "id": 8,
    "en": "As word spread, MapleTech joined the Canadian Retail Technology Association to build industry connections.",
    "zh": "随着口碑传播，MapleTech 加入了加拿大零售技术协会，以拓展行业人脉。",
    "words": [
      "association"
    ]
  },
  {
    "id": 9,
    "en": "At the same time, flexible remote hours became a major attraction for talented job applicants.",
    "zh": "与此同时，灵活的远程办公时间成为了吸引优秀求职者的一大亮点。",
    "words": [
      "attraction"
    ]
  },
  {
    "id": 10,
    "en": "Last year, the board announced a major milestone to every shareholder: the firm had completed the acquisition of a smaller logistics software company.",
    "zh": "去年，董事会向全体股东宣布了一项重要里程碑：公司已完成对一家小型物流软件公司的收购。",
    "words": [
      "shareholder",
      "acquisition"
    ]
  },
  {
    "id": 11,
    "en": "Although the team had requested a two-week extension during final testing, the merger successfully fueled their expansion into three new cities across Western Canada.",
    "zh": "尽管团队在最终测试阶段曾申请过两周的延期，但这次合并成功推动了他们向加拿大西部三个新城市的业务扩张。",
    "words": [
      "extension",
      "expansion"
    ]
  }
]

IPA_FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    "/mnt/c/Windows/Fonts/segoeui.ttf",
    "/mnt/c/Windows/Fonts/arial.ttf",
    "C:/Windows/Fonts/segoeui.ttf",
    "C:/Windows/Fonts/arial.ttf",
    "/System/Library/Fonts/Supplemental/Arial Unicode.ttf",
    "/System/Library/Fonts/LucidaGrande.ttc",
]

ZH_FONT_CANDIDATES = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansSC-Regular.otf",
    "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc",
    "/mnt/c/Windows/Fonts/msyh.ttc",
    "/mnt/c/Windows/Fonts/simhei.ttf",
    "C:/Windows/Fonts/msyh.ttc",
    "/System/Library/Fonts/PingFang.ttc",
]

def load_font_from_list(candidates: list, size: int):
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size)
            except Exception:
                pass
    return ImageFont.load_default()

def has_glyph(font, ch: str) -> bool:
    if ch.isspace():
        return True
    try:
        bbox = font.getmask(ch).getbbox()
        return bbox is not None and (bbox[2] > bbox[0]) and (bbox[3] > bbox[1])
    except Exception:
        return False

def measure_smart_text(draw, text: str, primary_font, fallback_font) -> float:
    total_w = 0.0
    for ch in text:
        f = primary_font if has_glyph(primary_font, ch) else fallback_font
        total_w += draw.textlength(ch, font=f)
    return total_w

def draw_smart_text(draw, xy, text: str, primary_font, fallback_font, fill, anchor=None):
    x, y = xy
    if anchor and "r" in anchor:
        x -= measure_smart_text(draw, text, primary_font, fallback_font)
    elif anchor and "m" in anchor:
        x -= measure_smart_text(draw, text, primary_font, fallback_font) / 2.0

    runs = []
    cur_font = None
    cur_buf = []
    for ch in text:
        f = primary_font if has_glyph(primary_font, ch) else fallback_font
        if f is cur_font:
            cur_buf.append(ch)
        else:
            if cur_buf:
                runs.append((cur_font, "".join(cur_buf)))
            cur_font = f
            cur_buf = [ch]
    if cur_buf:
        runs.append((cur_font, "".join(cur_buf)))

    cursor_x = x
    for f, segment in runs:
        draw.text((cursor_x, y), segment, fill=fill, font=f)
        cursor_x += draw.textlength(segment, font=f)

FONT_BADGE = load_font_from_list(ZH_FONT_CANDIDATES, 26)
FONT_WORD = load_font_from_list(IPA_FONT_CANDIDATES, 92)
FONT_POS = load_font_from_list(IPA_FONT_CANDIDATES, 32)
FONT_IPA = load_font_from_list(IPA_FONT_CANDIDATES, 36)
FONT_IPA_SM = load_font_from_list(IPA_FONT_CANDIDATES, 24)
FONT_PILL = load_font_from_list(ZH_FONT_CANDIDATES, 25)
FONT_CARD_TAG = load_font_from_list(ZH_FONT_CANDIDATES, 24)
FONT_ZH_MAIN = load_font_from_list(ZH_FONT_CANDIDATES, 48)
FONT_EN_BODY = load_font_from_list(IPA_FONT_CANDIDATES, 34)
FONT_EN_ARTICLE = load_font_from_list(IPA_FONT_CANDIDATES, 42)
FONT_ZH_ARTICLE = load_font_from_list(ZH_FONT_CANDIDATES, 36)
FONT_ZH_SUB = load_font_from_list(ZH_FONT_CANDIDATES, 28)

def wrap_lines(draw, text: str, primary_font, fallback_font, max_w: int, is_cjk: bool = False):
    units = list(text) if is_cjk else text.split()
    lines = []
    cur = ""
    for u in units:
        test = (cur + u) if is_cjk else (f"{cur} {u}".strip())
        if measure_smart_text(draw, test, primary_font, fallback_font) > max_w and cur:
            lines.append(cur)
            cur = u
        else:
            cur = test
    if cur:
        lines.append(cur)
    return lines

def render_vocab_slide(item: dict, idx: int, total: int, active_step: str, out_png: str):
    W, H = 1920, 1080
    img = Image.new("RGB", (W, H), "#0F172A")
    draw = ImageDraw.Draw(img)

    draw.rounded_rectangle([72, 48, 410, 104], radius=28, fill="#1E3A8A")
    draw_smart_text(draw, (102, 61), "CELPIP CLB 7 · Day 2", FONT_BADGE, FONT_IPA, fill="#FFFFFF")
    draw_smart_text(draw, (440, 61), "工作、职业与商业管理 B1", FONT_BADGE, FONT_IPA, fill="#94A3B8")

    prog_str = f"{idx:02d} / {total:02d}"
    draw_smart_text(draw, (W - 72, 61), prog_str, FONT_IPA, FONT_BADGE, fill="#E2E8F0", anchor="ra")

    draw.rounded_rectangle([72, 124, W - 72, 136], radius=6, fill="#334155")
    fill_w = max(36, int((idx / total) * (W - 144)))
    draw.rounded_rectangle([72, 124, 72 + fill_w, 136], radius=6, fill="#3B82F6")

    word_color = "#60A5FA" if active_step == "word" else "#FFFFFF"
    draw_smart_text(draw, (72, 165), item["word"], FONT_WORD, FONT_ZH_MAIN, fill=word_color)
    word_w = measure_smart_text(draw, item["word"], FONT_WORD, FONT_ZH_MAIN)
    pos_x = 72 + word_w + 32

    draw.rounded_rectangle([pos_x, 190, pos_x + 136, 248], radius=14, fill="#1E3A8A", outline="#3B82F6", width=2)
    draw_smart_text(draw, (pos_x + 22, 201), item["pos"], FONT_POS, FONT_BADGE, fill="#93C5FD")
    draw_smart_text(draw, (pos_x + 160, 198), item["ipa"], FONT_IPA, FONT_ZH_MAIN, fill="#CBD5E1")

    steps = [("word", "1. 单词读音"), ("zh", "2. 中文意思"), ("enDef", "3. 英文意思"), ("example", "4. 场景例句")]
    px = 72
    for key, label in steps:
        is_act = (key == active_step)
        draw.rounded_rectangle([px, 290, px + 260, 346], radius=28, fill="#2563EB" if is_act else "#1E293B", outline="#60A5FA" if is_act else "#334155", width=2)
        draw_smart_text(draw, (px + 38, 304), label, FONT_PILL, FONT_IPA, fill="#FFFFFF" if is_act else "#94A3B8")
        px += 284

    def draw_card(y: int, h: int, tag: str, is_act: bool):
        draw.rounded_rectangle([72, y, W - 72, y + h], radius=24, fill="#1E293B" if is_act else "#151F32", outline="#3B82F6" if is_act else "#334155", width=4 if is_act else 2)
        draw.rounded_rectangle([106, y + 26, 274, y + 72], radius=12, fill="#3B82F6" if is_act else "#334155")
        draw_smart_text(draw, (128, y + 35), tag, FONT_CARD_TAG, FONT_IPA, fill="#FFFFFF" if is_act else "#CBD5E1")

    draw_card(380, 150, "中文释义", active_step == "zh")
    draw_smart_text(draw, (312, 422), item["zh"], FONT_ZH_MAIN, FONT_IPA, fill="#FFFFFF" if active_step == "zh" else "#E2E8F0")

    draw_card(556, 200, "英文释义", active_step == "enDef")
    for li, line in enumerate(wrap_lines(draw, item["en"], FONT_EN_BODY, FONT_ZH_SUB, W - 420, False)[:3]):
        draw_smart_text(draw, (312, 592 + li * 48), line, FONT_EN_BODY, FONT_ZH_SUB, fill="#FFFFFF" if active_step == "enDef" else "#CBD5E1")

    draw_card(782, 246, "场景例句", active_step == "example")
    for li, line in enumerate(wrap_lines(draw, item["example"], FONT_EN_BODY, FONT_ZH_SUB, W - 420, False)[:2]):
        draw_smart_text(draw, (312, 816 + li * 46), line, FONT_EN_BODY, FONT_ZH_SUB, fill="#FFFFFF" if active_step == "example" else "#CBD5E1")
    for li, line in enumerate(wrap_lines(draw, item["exampleZh"], FONT_ZH_SUB, FONT_EN_BODY, W - 420, True)[:2]):
        draw_smart_text(draw, (312, 922 + li * 38), line, FONT_ZH_SUB, FONT_EN_BODY, fill="#94A3B8")

    img.save(out_png)

def render_passage_slide(sent: dict, idx: int, total: int, active_step: str, is_bilingual: bool, out_png: str):
    W, H = 1920, 1080
    img = Image.new("RGB", (W, H), "#0F172A")
    draw = ImageDraw.Draw(img)

    draw.rounded_rectangle([72, 48, 450, 104], radius=28, fill="#2563EB")
    draw_smart_text(draw, (100, 61), "CELPIP Day 2 · 场景短文精读", FONT_BADGE, FONT_IPA, fill="#FFFFFF")
    draw_smart_text(draw, (480, 61), "Building a Modern Canadian Startup: MapleTech's Journey", FONT_BADGE, FONT_IPA, fill="#93C5FD")

    prog_str = f"句 {idx:02d} / {total:02d}"
    draw_smart_text(draw, (W - 72, 61), prog_str, FONT_BADGE, FONT_IPA, fill="#E2E8F0", anchor="ra")

    draw.rounded_rectangle([72, 124, W - 72, 136], radius=6, fill="#1E293B")
    fill_w = max(36, int((idx / total) * (W - 144)))
    draw.rounded_rectangle([72, 124, 72 + fill_w, 136], radius=6, fill="#38BDF8")

    steps = [("en1", "1. 英文原句示范"), ("zh", "2. 中文句意解析"), ("en2", "3. 英文跟读巩固")] if is_bilingual else [("en1", "1. 英文原句同步带读")]
    px = 72
    for key, label in steps:
        is_act = (key == active_step)
        pw = 310 if is_bilingual else 360
        draw.rounded_rectangle([px, 168, px + pw, 224], radius=28, fill="#2563EB" if is_act else "#1E293B", outline="#60A5FA" if is_act else "#334155", width=2)
        draw_smart_text(draw, (px + 34, 182), label, FONT_PILL, FONT_IPA, fill="#FFFFFF" if is_act else "#94A3B8")
        px += pw + 24

    en_act = active_step in ("en1", "en2")
    draw.rounded_rectangle([72, 258, W - 72, 570], radius=26, fill="#1E293B" if en_act else "#151F32", outline="#38BDF8" if en_act else "#334155", width=4 if en_act else 2)
    for li, line in enumerate(wrap_lines(draw, sent["en"], FONT_EN_ARTICLE, FONT_ZH_MAIN, W - 216, False)[:3]):
        draw_smart_text(draw, (124, 312 + li * 66), line, FONT_EN_ARTICLE, FONT_ZH_MAIN, fill="#FFFFFF" if en_act else "#CBD5E1")

    zh_act = (active_step == "zh")
    draw.rounded_rectangle([72, 600, W - 72, 790], radius=24, fill="#1E293B" if zh_act else "#151F32", outline="#3B82F6" if zh_act else "#334155", width=4 if zh_act else 2)
    draw.rounded_rectangle([110, 628, 278, 674], radius=12, fill="#3B82F6" if zh_act else "#334155")
    draw_smart_text(draw, (132, 637), "中文译文", FONT_CARD_TAG, FONT_IPA, fill="#FFFFFF")
    for li, line in enumerate(wrap_lines(draw, sent["zh"], FONT_ZH_ARTICLE, FONT_EN_BODY, W - 390, True)[:2]):
        draw_smart_text(draw, (312, 646 + li * 54), line, FONT_ZH_ARTICLE, FONT_EN_BODY, fill="#FFFFFF" if zh_act else "#CBD5E1")

    draw.rounded_rectangle([72, 820, W - 72, 1024], radius=24, fill="#0B1220", outline="#334155", width=2)
    draw_smart_text(draw, (110, 844), "本句核心词汇：", FONT_CARD_TAG, FONT_IPA, fill="#94A3B8")
    cx = 110
    t_words = sent.get("words", [])
    box_w = min(820, int((W - 240) / max(1, len(t_words))))
    for w in t_words:
        v = VOCAB_MAP.get(w)
        if not v:
            continue
        draw.rounded_rectangle([cx, 888, cx + box_w, 996], radius=16, fill="#1E293B", outline="#475569", width=1)
        draw_smart_text(draw, (cx + 24, 902), v["word"], FONT_POS, FONT_ZH_SUB, fill="#60A5FA")
        ww = measure_smart_text(draw, v["word"], FONT_POS, FONT_ZH_SUB)
        draw_smart_text(draw, (cx + 40 + ww, 906), v["ipa"], FONT_IPA_SM, FONT_ZH_SUB, fill="#CBD5E1")
        draw_smart_text(draw, (cx + 24, 948), f"{v['pos']} {v['zh']}", FONT_ZH_SUB, FONT_IPA_SM, fill="#E2E8F0")
        cx += box_w + 28

    img.save(out_png)

async def synthesize_mp3(text: str, voice: str, out_mp3: str):
    comm = edge_tts.Communicate(text=text, voice=voice, rate=RATE)
    await comm.save(out_mp3)

def get_audio_duration(mp3_path: str) -> float:
    cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", mp3_path]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return max(0.3, float(res.stdout.strip()))

async def append_segment(tmp_dir: str, stem: str, render_fn, text: str, voice: str, pad_sec: float, segment_videos: list):
    png_path = os.path.join(tmp_dir, f"{stem}.png")
    mp3_path = os.path.join(tmp_dir, f"{stem}.mp3")
    seg_mp4 = os.path.join(tmp_dir, f"{stem}.mp4")
    render_fn(png_path)
    await synthesize_mp3(text, voice, mp3_path)
    dur = get_audio_duration(mp3_path) + pad_sec
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-loop", "1", "-i", png_path,
        "-i", mp3_path,
        "-af", f"apad=pad_dur={pad_sec}",
        "-c:v", "libx264", "-tune", "stillimage",
        "-pix_fmt", "yuv420p", "-r", "30",
        "-c:a", "aac", "-b:a", "128k",
        "-t", f"{dur:.3f}",
        seg_mp4
    ], check=True)
    segment_videos.append(seg_mp4)

async def main():
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise RuntimeError("未检测到 ffmpeg / ffprobe，请先安装: sudo apt install -y ffmpeg")

    tmp_dir = tempfile.mkdtemp(prefix="celpip_day2_mp4_")
    segment_videos = []
    do_vocab = EXPORT_MODE in ("vocab", "full_course")
    do_passage = EXPORT_MODE in ("passage_bilingual", "passage_en", "full_course")
    passage_bi = EXPORT_MODE != "passage_en"

    print(f"开始生成 1080p 同步字幕视频 {OUTPUT_MP4}（模式：{EXPORT_MODE}）...")
    try:
        if do_vocab:
            total_v = len(VOCAB)
            for idx, item in enumerate(VOCAB, 1):
                print(f"[词汇 {idx}/{total_v}] 正在合成: {item['word']} ...")
                word_prompt = " ".join([f"{item['word']}."] * WORD_REPEAT)
                for step_key, text, voice, pad_sec in [
                    ("word", word_prompt, EN_VOICE, PAUSE_SECONDS),
                    ("zh", item["zh"], ZH_VOICE, PAUSE_SECONDS),
                    ("enDef", item["en"], EN_VOICE, PAUSE_SECONDS),
                    ("example", item["example"], EN_VOICE, PAUSE_SECONDS + 0.5),
                ]:
                    await append_segment(
                        tmp_dir, f"v{idx:02d}_{step_key}",
                        lambda p, it=item, i=idx, t=total_v, sk=step_key: render_vocab_slide(it, i, t, sk, p),
                        text, voice, pad_sec, segment_videos
                    )

        if do_passage:
            total_s = len(PASSAGE)
            for idx, sent in enumerate(PASSAGE, 1):
                print(f"[短文带读 {idx}/{total_s}] 正在合成第 {sent['id']} 句 ...")
                steps = [("en1", sent["en"], EN_VOICE, PAUSE_SECONDS if passage_bi else PAUSE_SECONDS + 0.5)]
                if passage_bi:
                    steps.append(("zh", sent["zh"], ZH_VOICE, PAUSE_SECONDS))
                    steps.append(("en2", sent["en"], EN_VOICE, PAUSE_SECONDS + 0.5))
                for step_key, text, voice, pad_sec in steps:
                    await append_segment(
                        tmp_dir, f"a{idx:02d}_{step_key}",
                        lambda p, st=sent, i=idx, t=total_s, sk=step_key, bi=passage_bi: render_passage_slide(st, i, t, sk, bi, p),
                        text, voice, pad_sec, segment_videos
                    )

        concat_txt = os.path.join(tmp_dir, "concat.txt")
        with open(concat_txt, "w", encoding="utf-8") as f:
            for v in segment_videos:
                f.write(f"file '{v}'" + chr(10))

        tmp_out = os.path.join(tmp_dir, OUTPUT_MP4)
        subprocess.run([
            "ffmpeg", "-y", "-loglevel", "error",
            "-f", "concat", "-safe", "0",
            "-i", concat_txt,
            "-c", "copy",
            tmp_out
        ], check=True)
        shutil.copy2(tmp_out, OUTPUT_MP4)
        print(chr(10) + f"✅ 生成成功！已保存为: {OUTPUT_MP4}")
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)

if __name__ == "__main__":
    asyncio.run(main())