// 썸네일을 누르면 그 자리(대화상자)에서 재생. 자바스크립트가 꺼져 있으면 영상 파일로 바로 이동한다
(() => {
  const dlg = document.getElementById('player');
  const vid = dlg.querySelector('video');
  document.querySelectorAll('.vlist li').forEach((li) => {
    const a = li.querySelector('a');
    a.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // 새 탭으로 열기는 그대로
      e.preventDefault();
      vid.poster = li.querySelector('img').src;
      vid.src = a.href;
      dlg.querySelector('.ptitle').textContent = li.querySelector('b').textContent;
      dlg.querySelector('.pdesc').textContent = li.querySelector('.vdesc').textContent;
      dlg.showModal();
      vid.play().catch(() => {});
    });
  });
  dlg.addEventListener('close', () => { vid.pause(); vid.removeAttribute('src'); vid.load(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.querySelector('.pclose').addEventListener('click', () => dlg.close());
})();
