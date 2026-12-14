E = [
 ("p20", "felt a cold draught at his left side, where nothing was.", [
  ("For a second he saw a green light roll across the floor and go out, like a small stone that had lost its glow.",
   "有一瞬间，他看见一道绿光滚过地板，然后熄灭了，像一颗失去了光亮的小石子。")]),
 ("p8", "In December, Leo came up with an idea", [
  ("He said it had come to him in Cho's basement, where for a moment he had seen another city like ours in a great storm, and a low green wall that let the sea in and did not break.",
   "他说这个主意是在 Cho 的地下室里来的：有一瞬间，他看见另一座和我们一样的城正遭遇一场大风暴，一道低矮的绿墙把海放进来一些，却没有决口。")]),
 ("bridge", "only where to look.", [
  ("Later Maya told me that in her last readings she had seen another Maple Harbour in the same storm, where the wall had held and nobody came with letters.",
   "后来 Maya 告诉我，在最后几次站读里，她看见了另一个枫港：同一场风暴里，那里的墙撑住了，也没有人来送信。"),
  ("\"The way out we found was theirs, and the trap they escaped was ours,\" she said; \"each city saw what the other one needed.\"",
   "“我们找到的出路是他们的，他们躲开的陷阱是我们的，”她说，“每座城都看见了另一座城需要的东西。”")]),
]
for c, a, lines in E:
    L = open(f'ch/{c}.txt', encoding='utf-8').read().split('\n')
    idx = [i for i, l in enumerate(L) if a in l]; assert len(idx) == 1, (c, a, idx)
    L[idx[0] + 1:idx[0] + 1] = [f'{e} || {z}' for e, z in lines]
    open(f'ch/{c}.txt', 'w', encoding='utf-8').write('\n'.join(L).rstrip('\n') + '\n')
print('ok')
