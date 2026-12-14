p='v3_out.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:80],s.count(a)); s=s.replace(a,b)
rep("""    function updateProgress() {
      const total = PASSAGES.reduce((acc, p) => acc + p.vocab.length, 0);
      document.getElementById('progress-text').textContent = `${masteredSet.size} / ${total}`;
    }""",
"""    // known words per chapter / per set of chapters (same marks as "Got it" and the Word Index)
    function chapProg(id) {
      const p = PASSAGES.find(x => x.id === id);
      if (!p) return { k: 0, n: 0, left: 0, pct: 0 };
      const n = p.vocab.length, k = p.vocab.filter(v => masteredSet.has(`${p.id}:${v.word}`)).length;
      return { k, n, left: n - k, pct: n ? Math.round(100 * k / n) : 0 };
    }
    function chaptersProg(ids) {
      let k = 0, n = 0;
      [...new Set(ids)].forEach(id => { const r = chapProg(id); k += r.k; n += r.n; });
      return { k, n, left: n - k, pct: n ? Math.round(100 * k / n) : 0 };
    }
    function progTitle(r) { return `Known ${r.k} / ${r.n} · ${r.left} to go · ${r.pct}%`; }
    function progBarHTML(r, cls = '') {
      return `<span class="block h-1 rounded-full bg-stone-200 overflow-hidden ${cls}"><span class="block h-full rounded-full ${r.pct >= 100 ? 'bg-amber-400' : 'bg-emerald-500'}" style="width:${r.pct}%"></span></span>`;
    }
    function updateProgress() {
      const total = PASSAGES.reduce((acc, p) => acc + p.vocab.length, 0);
      const known = PASSAGES.reduce((acc, p) => acc + chapProg(p.id).k, 0);
      document.getElementById('progress-text').textContent = `${known} / ${total}`;
      try { renderTabs(); } catch (e) {}
      try { const m = document.getElementById('map-modal'); if (m && !m.classList.contains('hidden')) mapRefreshProgress(); } catch (e) {}
    }""")
rep("""          }">${lk ? '🔒 ' : dn ? '✓ ' : ''}${p.tab}</button>`;""",
"""          }" title="${progTitle(pr)}"><span class="flex items-center gap-1.5">${lk ? '🔒 ' : dn ? '✓ ' : ''}${p.tab}<span class="text-[10px] font-bold tabular-nums ${pr.pct >= 100 ? 'text-amber-500' : active ? 'text-emerald-300' : 'text-emerald-700'}">${pr.pct >= 100 ? '★' : pr.pct + '%'}</span></span>${progBarHTML(pr, 'mt-1 ' + (active ? 'bg-white/20' : ''))}</button>`;""")
rep("""        const lk = typeof jrIsLocked === 'function' && jrIsLocked(p.id), dn = typeof jrDone !== 'undefined' && jrDone.has(p.id);""",
"""        const lk = typeof jrIsLocked === 'function' && jrIsLocked(p.id), dn = typeof jrDone !== 'undefined' && jrDone.has(p.id), pr = chapProg(p.id);""")
rep("""class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${active""","""class="shrink-0 px-3.5 pt-1.5 pb-1 rounded-2xl text-xs font-semibold transition-all ${active""")
rep("""      count.textContent = shown ? `${shown} word${shown > 1 ? 's' : ''} · ${p ? p.vocab.length : 0} in this chapter` : `${p ? p.vocab.length : 0} words in this chapter`;""",
"""      const cpr = p ? chapProg(p.id) : { k: 0, left: 0, pct: 0 };
      count.textContent = (shown ? `${shown} word${shown > 1 ? 's' : ''} · ${p ? p.vocab.length : 0} in this chapter` : `${p ? p.vocab.length : 0} words in this chapter`)
        + ` · ✓ ${cpr.k} known · ${cpr.left} to go · ${cpr.pct}%`;""")
rep("""    function openMap() {
      const m = ensureMapModal();
      m.classList.remove('hidden');""",
"""    function mapPaintProgress(svg) {
      if (!svg) return;
      const NS = 'http://www.w3.org/2000/svg';
      svg.querySelectorAll('.map-marker').forEach(g => {
        const v = MAP_DATA.places[g.dataset.place]; if (!v) return;
        g.querySelectorAll('.prog-ring').forEach(x => x.remove());
        const c = g.querySelector('circle.mk') || g.querySelector('circle'); if (!c) return;
        const cx = +c.getAttribute('cx'), cy = +c.getAttribute('cy'), r = 16, L = 2 * Math.PI * r, pr = chaptersProg(v.chs);
        const ring = document.createElementNS(NS, 'g');
        ring.setAttribute('class', 'prog-ring'); ring.setAttribute('pointer-events', 'none');
        const col = pr.pct >= 100 ? '#f59e0b' : '#16a34a';
        ring.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#f6efdc" stroke-width="6" opacity=".9"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#d6d3d1" stroke-width="4"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"
            stroke-dasharray="${(L * pr.pct / 100).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>
          <text x="${cx}" y="${cy + r + 14}" text-anchor="middle" font-size="12" font-weight="700" font-family="system-ui, sans-serif"
            fill="${col}" stroke="#f6efdc" stroke-width="3" paint-order="stroke">${pr.pct >= 100 ? '★' : pr.pct + '%'}</text>`;
        g.insertBefore(ring, c);
        let gt = g.querySelector(':scope > title.prog-title');
        if (!gt) { gt = document.createElementNS(NS, 'title'); gt.setAttribute('class', 'prog-title'); g.appendChild(gt); }
        gt.textContent = `${v.name} · ${progTitle(pr)}`;
      });
    }
    function mapListHTML() {
      return Object.entries(MAP_DATA.places).map(([k, v]) => { const pr = chaptersProg(v.chs); return `
        <button onclick="openMapPlace('${k}')" class="text-left rounded-xl bg-white/95 hover:bg-white p-3" title="${progTitle(pr)}">
          <div class="flex items-center gap-2"><span class="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center" style="background:${MAP_INK}">${k}</span><span class="font-bold text-slate-900 text-sm">${v.name}</span>
            <span class="ml-auto text-[11px] font-bold tabular-nums ${pr.pct >= 100 ? 'text-amber-600' : 'text-emerald-700'}">${pr.pct >= 100 ? '★ ' : ''}${pr.k}/${pr.n} · ${pr.pct}%</span></div>
          ${progBarHTML(pr, 'mt-2')}
          <div class="text-[11px] text-slate-500 mt-1">${v.chs.map(chapterLabel).map(t => t.split(' · ')[0]).join('、')} · ${pr.left} to go</div>
        </button>`; }).join('');
    }
    function chapBtnHTML(id) {
      const pr = chapProg(id);
      return `<button onclick="goToChapter('${id}')" title="${progTitle(pr)}" class="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold text-left">
        <span class="flex items-center gap-2">${chapterLabel(id)}<span class="${pr.pct >= 100 ? 'text-amber-300' : 'text-emerald-300'} tabular-nums">${pr.pct >= 100 ? '★' : pr.pct + '%'}</span></span>
        <span class="block text-[10px] font-normal text-stone-300 mt-0.5">✓ ${pr.k} known · ${pr.left} to go</span>${progBarHTML(pr, 'mt-1 bg-white/20')}</button>`;
    }
    function progSummaryHTML(ids) {
      const r = chaptersProg(ids);
      return `<div class="text-xs font-semibold text-emerald-700 mb-2">Words here: ✓ ${r.k} / ${r.n} known · ${r.left} to go · ${r.pct}%</div>`;
    }
    function mapRefreshProgress() {
      mapPaintProgress(document.querySelector('#map-view svg'));
      const l = document.getElementById('map-list'); if (l) l.innerHTML = mapListHTML();
      document.querySelectorAll('[data-prog-chs]').forEach(box => { box.innerHTML = box.dataset.progChs.split(',').map(chapBtnHTML).join(''); });
      document.querySelectorAll('[data-prog-sum]').forEach(el => { el.innerHTML = progSummaryHTML(el.dataset.progSum.split(',')); });
    }
    function openMap() {
      const m = ensureMapModal();
      mapRefreshProgress();
      m.classList.remove('hidden');""")
a=s.index("m.querySelector('#map-list').innerHTML = Object.entries(MAP_DATA.places).map(([k, v]) => `")
b=s.index("</button>`).join('');", a)+len("</button>`).join('');")
s=s[:a]+"m.querySelector('#map-list').innerHTML = mapListHTML();"+s[b:]
rep("""        view.innerHTML = MAP_SVG; extra.classList.remove('hidden'); info.classList.add('hidden');""",
"""        view.innerHTML = MAP_SVG; extra.classList.remove('hidden'); info.classList.add('hidden'); mapPaintProgress(view.querySelector('svg'));""")
rep("""<div class="font-bold text-slate-900 mb-2">${p.name} · Chapters</div><div class="flex flex-wrap gap-2">${p.chs.map(id => `<button onclick="goToChapter('${id}')" class="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold">${chapterLabel(id)}</button>`).join('')}</div>""",
"""<div class="font-bold text-slate-900 mb-1">${p.name} · Chapters</div><div data-prog-sum="${p.chs.join(',')}">${progSummaryHTML(p.chs)}</div><div class="flex flex-wrap gap-2" data-prog-chs="${p.chs.join(',')}">${p.chs.map(chapBtnHTML).join('')}</div>""")
rep("""      view.innerHTML = MAP_SVG;                       // fresh copy, then decorate
      const svg = view.querySelector('svg');""","""      view.innerHTML = MAP_SVG;                       // fresh copy, then decorate
      const svg = view.querySelector('svg');
      mapPaintProgress(svg);""")
rep("""        <div class="flex flex-wrap gap-2">${v.chs.map(id => `<button onclick="goToChapter('${id}')" class="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold">${chapterLabel(id)}</button>`).join('')}</div>""",
"""        <div data-prog-sum="${v.chs.join(',')}">${progSummaryHTML(v.chs)}</div>
        <div class="flex flex-wrap gap-2" data-prog-chs="${v.chs.join(',')}">${v.chs.map(chapBtnHTML).join('')}</div>""", 2)
open(p,'w',encoding='utf-8').write(s)
print('ok')
