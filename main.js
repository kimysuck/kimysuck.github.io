(() => {
  const all = (window.WORKS || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  // featured 숫자가 있으면 '대표작'(숫자 순서), note면 '공부 기록', 나머지는 '실험·공부 프로젝트'(최신순)
  const featured = all.filter((w) => w.featured).sort((a, b) => a.featured - b.featured);
  const works = all.filter((w) => !w.featured && !w.note);
  const notes = all.filter((w) => w.note && !w.featured);
  const grid = document.getElementById('grid');
  const filters = document.getElementById('filters');
  const count = document.getElementById('count');
  document.getElementById('year').textContent = new Date().getFullYear();

  // 이메일: 자동 수집을 줄이려고 주소를 나눠 두었다가 화면에서 합친다
  const mail = ['kimys0708', ['kookmin', 'ac', 'kr'].join('.')].join('@');
  document.querySelectorAll('.mail').forEach((a) => {
    a.href = `mailto:${mail}`;
    if ('full' in a.dataset) a.textContent = mail;
    a.hidden = false;
  });

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const fmt = (d) => { const [y, m] = (d || '').split('-'); return m ? `${y}. ${+m}.` : y || ''; };
  // 바깥 주소만 허용 (javascript: 같은 주소가 섞여 들어가지 않게)
  const safe = (u) => /^(https?:\/\/|\.?\/|assets\/|works\/)/.test(u || '') ? u : '#';

  // 완성도의 뜻 (느낌이 아니라 실제로 동작하는지로 나눈다)
  const STATUS = {
    '완성': '핵심 기능이 실제로 동작해 바로 써 볼 수 있음',
    '체험판': '써 볼 수 있지만 핵심 일부를 단순하게 바꿔 둠',
    '디자인 시안': '가상 데이터로 화면만 만든 것',
  };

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
    if (w.status && !w.featured) { const s = el('span', 'tag status', w.status); s.title = STATUS[w.status] || ''; meta.append(s); }
    (w.featured ? w.tags || [] : w.fields || w.tags || []).forEach((t) => meta.append(el('span', 'tag', t)));
    const h = el('h3');
    const ha = el('a', '', w.title); ha.href = safe(w.link); ha.target = '_blank'; ha.rel = 'noopener';
    h.append(ha);
    body.append(meta, h, el('p', 'sum', w.summary || ''));
    // 더보기: 왜 · 내가 한 일 · 공부한 점 · 알게 된 점 · 결과 · AI 활용 (있는 칸만, 궁금한 사람만 펼쳐 봄)
    let how = null;
    const rows = [['왜', w.why], ['내가 한 일', w.did], ['공부한 점', w.studied], ['알게 된 점', w.learned], ['결과', w.result], ['AI 활용', w.ai]]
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
  notes.forEach((w) => document.getElementById('notes').append(card(w)));
  document.getElementById('count-notes').textContent = notes.length;

  // 실험·공부 프로젝트 분류: 줄마다 하나씩 고르고, 여러 줄을 고르면 모두 맞는 작품만 보인다
  const FACETS = [['fields', '배운 분야'], ['status', '완성도'], ['tools', '만든 도구']];
  const picked = {};
  const vals = (w, key) => [].concat(w[key] || []);
  const match = (w, skip) => FACETS.every(([k]) => k === skip || !picked[k] || vals(w, k).includes(picked[k]));
  const chips = [];
  const hint = el('p', 'hint');
  const reset = el('button', 'reset', '분류 초기화');
  reset.type = 'button';
  reset.addEventListener('click', () => { FACETS.forEach(([k]) => delete picked[k]); render(); filters.querySelector('.chip').focus(); });

  function render() {
    const list = works.filter((w) => match(w));
    grid.replaceChildren(...list.map(card));
    count.textContent = list.length;
    // 숫자는 다른 줄에서 고른 조건까지 반영한 개수. 0개가 되는 버튼은 누를 수 없게 한다
    chips.forEach(({ b, n, key, v }) => {
      const c = works.filter((w) => match(w, key) && (!v || vals(w, key).includes(v))).length;
      const on = (picked[key] || '') === v;
      n.textContent = c;
      b.setAttribute('aria-pressed', String(on));
      b.disabled = !c && !on;
    });
    hint.textContent = picked.status ? `${picked.status}: ${STATUS[picked.status] || ''}` : '';
    reset.hidden = !Object.values(picked).some(Boolean);
  }

  FACETS.forEach(([key, name]) => {
    const row = el('div', 'facet');
    row.setAttribute('role', 'group'); row.setAttribute('aria-label', name);
    const box = el('div', 'chips');
    // 완성도는 STATUS에 적은 순서, 나머지는 작품이 많은 순서
    const n = (v) => works.filter((w) => vals(w, key).includes(v)).length;
    const list = [...new Set(works.flatMap((w) => vals(w, key)))];
    if (key === 'status') { const o = Object.keys(STATUS); list.sort((a, b) => o.indexOf(a) - o.indexOf(b)); } else list.sort((a, b) => n(b) - n(a));
    ['', ...list].forEach((v) => {
      const b = el('button', 'chip', v || '전체');
      b.type = 'button';
      const num = el('span', 'num');
      b.append(' ', num);
      b.addEventListener('click', () => { picked[key] = v; render(); });
      chips.push({ b, n: num, key, v });
      box.append(b);
    });
    row.append(el('span', 'fname', name), box);
    filters.append(row);
  });
  const foot = el('div', 'ffoot');
  hint.setAttribute('aria-live', 'polite');
  foot.append(hint, reset);
  filters.append(foot);
  render();
})();
