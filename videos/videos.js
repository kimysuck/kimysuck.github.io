// 재생목록마다 편수와 길이를 세고, 누르면 그 자리(대화상자)에서 순서대로 이어서 재생한다.
// 자바스크립트가 꺼져 있으면 영상 파일로 바로 이동한다
(() => {
  const dlg = document.getElementById('player');
  const vid = dlg.querySelector('video');
  const $ = (s) => dlg.querySelector(s);
  const lists = [...document.querySelectorAll('.plist')];
  let items = [], at = 0;

  function play(i) {
    at = i;
    const li = items[i];
    vid.poster = li.querySelector('img').src;
    vid.src = li.querySelector('a').href;
    $('.ptitle').textContent = li.querySelector('b').textContent;
    $('.pdesc').textContent = li.querySelector('.vdesc').textContent;
    $('.ppos').textContent = `${li.closest('.plist').querySelector('h2').textContent} ${i + 1} / ${items.length}`;
    $('.pprev').disabled = i === 0;
    $('.pnext').disabled = i === items.length - 1;
    $('.pnav').hidden = items.length < 2;
    if (!dlg.open) dlg.showModal();
    vid.play().catch(() => {});
  }

  lists.forEach((pl) => {
    const lis = [...pl.querySelectorAll('.vlist li')];
    const sec = lis.reduce((n, li) => { const [m, s] = li.querySelector('.vlen').textContent.split(':'); return n + m * 60 + +s; }, 0);
    pl.querySelector('.plmeta').textContent = `${lis.length}편 · ${sec >= 60 ? `${Math.floor(sec / 60)}분 ` : ''}${sec % 60 ? `${sec % 60}초` : ''}`.trim();
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'play'; btn.textContent = '▶ 이어서 보기';
    btn.addEventListener('click', () => { items = lis; play(0); });
    pl.querySelector('.plhead').append(btn);
    lis.forEach((li, i) => li.querySelector('a').addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // 새 탭으로 열기는 그대로
      e.preventDefault();
      items = lis; play(i);
    }));
  });

  // 재생목록이 둘 이상이면 골라 보는 버튼
  if (lists.length > 1) {
    const nav = document.querySelector('.plnav');
    const pick = (id) => {
      lists.forEach((pl) => { pl.hidden = !!id && pl.id !== id; });
      [...nav.children].forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    };
    [['', '전체'], ...lists.map((pl) => [pl.id, pl.querySelector('h2').textContent])].forEach(([id, name]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset.id = id; b.textContent = name;
      b.addEventListener('click', () => { pick(id); history.replaceState(null, '', id ? `#${id}` : location.pathname); });
      nav.append(b);
    });
    const fromHash = () => { const id = location.hash.slice(1); pick(lists.some((pl) => pl.id === id) ? id : ''); };
    window.addEventListener('hashchange', fromHash);
    fromHash();
    nav.hidden = false;
  }

  vid.addEventListener('ended', () => { if (dlg.open && at < items.length - 1) play(at + 1); });
  $('.pprev').addEventListener('click', () => play(at - 1));
  $('.pnext').addEventListener('click', () => play(at + 1));
  dlg.addEventListener('close', () => { vid.pause(); vid.removeAttribute('src'); vid.load(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  $('.pclose').addEventListener('click', () => dlg.close());
})();
