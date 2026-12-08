(() => {
  const works = (window.WORKS || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const grid = document.getElementById('grid');
  const filters = document.getElementById('filters');
  const count = document.getElementById('count');
  document.getElementById('year').textContent = new Date().getFullYear();

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const fmt = (d) => { const [y, m] = (d || '').split('-'); return m ? `${y}. ${+m}.` : y || ''; };
  // 바깥 주소만 허용 (javascript: 같은 주소가 섞여 들어가지 않게)
  const safe = (u) => /^(https?:\/\/|\.?\/|assets\/)/.test(u || '') ? u : '#';

  function card(w) {
    const li = el('li', 'card');
    li.id = w.id;
    const a = el('a', 'cover');
    a.href = safe(w.link); a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', `${w.title} 열기 (새 창)`);
    const img = el('img');
    img.src = safe(w.thumb); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = 1200; img.height = 630;
    a.append(img);
    const body = el('div', 'body');
    const meta = el('p', 'meta');
    meta.append(el('time', '', fmt(w.date)));
    (w.tags || []).forEach((t) => meta.append(el('span', 'tag', t)));
    const h = el('h3');
    const ha = el('a', '', w.title); ha.href = safe(w.link); ha.target = '_blank'; ha.rel = 'noopener';
    h.append(ha);
    body.append(meta, h, el('p', 'sum', w.summary || ''));
    // 만든 과정: 왜 · 내가 한 일 · 결과 · AI 활용 (있는 칸만)
    const rows = [['왜', w.why], ['내가 한 일', w.did], ['결과', w.result], ['AI 활용', w.ai]]
      .filter(([, v]) => v && (!Array.isArray(v) || v.length));
    if (rows.length) {
      const d = el('details', 'how');
      d.append(el('summary', '', '만든 과정'));
      const dl = el('dl');
      rows.forEach(([k, v]) => {
        dl.append(el('dt', '', k));
        const dd = el('dd');
        if (Array.isArray(v)) { const ul = el('ul'); v.forEach((x) => ul.append(el('li', '', x))); dd.append(ul); }
        else dd.textContent = v;
        dl.append(dd);
      });
      d.append(dl);
      body.append(d);
    }
    if (w.links && w.links.length) {
      const more = el('p', 'more');
      w.links.forEach((l) => { const x = el('a', '', l.label); x.href = safe(l.href); x.target = '_blank'; x.rel = 'noopener'; more.append(x); });
      body.append(more);
    }
    li.append(a, body);
    return li;
  }

  let current = '전체';
  function render() {
    grid.replaceChildren();
    const list = current === '전체' ? works : works.filter((w) => (w.tags || []).includes(current));
    list.forEach((w) => grid.append(card(w)));
    count.textContent = list.length;
    if (!list.length) grid.append(el('li', 'empty', '아직 작업이 없어요.'));
  }

  // 분류 버튼: 작품이 2개 이상 묶이는 분류가 있을 때만 (버튼마다 1개뿐이면 의미가 없어서)
  const n = {};
  works.forEach((w) => (w.tags || []).forEach((t) => { n[t] = (n[t] || 0) + 1; }));
  const tags = ['전체', ...Object.keys(n)];
  if (Object.values(n).some((c) => c >= 2)) {
    tags.forEach((t) => {
      const b = el('button', 'chip', t);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(t === current));
      b.addEventListener('click', () => {
        current = t;
        filters.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
        render();
      });
      filters.append(b);
    });
  }
  render();
})();
