(() => {
  const all = (window.WORKS || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  // featured 숫자가 있으면 '대표작'(숫자 순서), 없으면 '학습·실험 기록'(최신순)
  const featured = all.filter((w) => w.featured).sort((a, b) => a.featured - b.featured);
  const works = all.filter((w) => !w.featured);
  const grid = document.getElementById('grid');
  const filters = document.getElementById('filters');
  const count = document.getElementById('count');
  document.getElementById('year').textContent = new Date().getFullYear();

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const fmt = (d) => { const [y, m] = (d || '').split('-'); return m ? `${y}. ${+m}.` : y || ''; };
  // 바깥 주소만 허용 (javascript: 같은 주소가 섞여 들어가지 않게)
  const safe = (u) => /^(https?:\/\/|\.?\/|assets\/|works\/)/.test(u || '') ? u : '#';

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
    // 더보기: 왜 · 내가 한 일 · 결과 · AI 활용 (있는 칸만, 궁금한 사람만 펼쳐 봄)
    let how = null;
    const rows = [['왜', w.why], ['내가 한 일', w.did], ['결과', w.result], ['AI 활용', w.ai]]
      .filter(([, v]) => v && (!Array.isArray(v) || v.length));
    if (rows.length) {
      const d = el('details', 'how');
      d.append(el('summary', '', '더보기'));
      const dl = el('dl');
      rows.forEach(([k, v]) => {
        dl.append(el('dt', '', k));
        const dd = el('dd');
        if (Array.isArray(v)) { const ul = el('ul'); v.forEach((x) => ul.append(el('li', '', x))); dd.append(ul); }
        else dd.textContent = v;
        dl.append(dd);
      });
      d.append(dl);
      how = d;
    }
    const extra = (w.links || []).slice();
    if (w.detail) extra.unshift({ label: '자세히 보기', href: w.detail, same: true });
    if (extra.length || w.video) {
      const more = el('p', 'more');
      if (w.video) {
        const v = el('button', 'play', '▶ 시연 영상');
        v.type = 'button';
        v.addEventListener('click', () => openVideo(w));
        more.append(v);
      }
      extra.forEach((l) => {
        const x = el('a', '', l.label); x.href = safe(l.href);
        if (!l.same) { x.target = '_blank'; x.rel = 'noopener'; }
        more.append(x);
      });
      body.append(more);
    }
    if (how) body.append(how);
    li.append(a, body);
    return li;
  }

  // 시연 영상: 카드에서 누르면 그 자리(대화상자)에서 재생
  const dlg = document.getElementById('player');
  const vid = dlg.querySelector('video');
  function openVideo(w) {
    vid.poster = safe(w.video.replace(/\.mp4$/, '.jpg'));
    vid.src = safe(w.video);
    dlg.querySelector('.ptitle').textContent = w.title;
    dlg.showModal();
    vid.play().catch(() => {});
  }
  dlg.addEventListener('close', () => { vid.pause(); vid.removeAttribute('src'); vid.load(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.querySelector('.pclose').addEventListener('click', () => dlg.close());

  featured.forEach((w) => document.getElementById('featured').append(card(w)));
  document.getElementById('count-featured').textContent = featured.length;

  let current = '전체';
  function render() {
    grid.replaceChildren();
    const list = current === '전체' ? works : works.filter((w) => (w.tags || [])[0] === current);
    list.forEach((w) => grid.append(card(w)));
    count.textContent = list.length;
    if (!list.length) grid.append(el('li', 'empty', '아직 작업이 없어요.'));
  }

  // 분류 버튼: 각 작품의 첫 번째 태그(분류)로 만든다. 대표작은 분류와 상관없이 늘 보인다
  const tags = ['전체', ...new Set(works.map((w) => (w.tags || [])[0]).filter(Boolean))];
  if (tags.length > 2) {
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
