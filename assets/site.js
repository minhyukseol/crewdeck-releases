// Tabs (hash-driven), OS sub-tabs, release filters, and "this device" download hint.
(() => {
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  const rack = document.querySelector('.rels');

  function show(id, focus) {
    const i = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-controls') === id));
    tabs.forEach((t, j) => {
      const on = j === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
    if (panels[i] && panels[i].id === 'panel-releases' && rack) {
      rack.classList.remove('slot');
      void rack.offsetWidth;
      rack.classList.add('slot');
    }
  }

  if (tabs.length) {
    const fromHash = () => {
      const id = 'panel-' + decodeURIComponent(location.hash.slice(1));
      if (tabs.some((t) => t.getAttribute('aria-controls') === id)) { show(id); window.scrollTo(0, 0); }
      else show('panel-about');
    };
    tabs.forEach((t, i) => {
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const next = tabs[(i + d + tabs.length) % tabs.length];
        history.replaceState(null, '', next.getAttribute('href'));
        show(next.getAttribute('aria-controls'), true);
      });
    });
    // in-page links to a tab (#install etc.) switch tabs through the hash
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  if (rack) rack.querySelectorAll('.strip').forEach((s, i) => s.style.setProperty('--i', Math.min(i, 20)));

  // OS sub-tabs inside 설치
  const sub = [...document.querySelectorAll('.subtab')];
  const pick = (btn, focus) => {
    sub.forEach((b) => {
      const on = b === btn;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) btn.focus();
  };
  sub.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); pick(sub[(i + d + sub.length) % sub.length], true); }
    });
  });

  // release filters
  const chips = [...document.querySelectorAll('.chip')];
  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    const f = c.dataset.f;
    document.querySelectorAll('.rels .strip').forEach((s) => { s.hidden = f !== 'all' && s.dataset.kind !== f; });
  }));

  // highlight the download for this device and open its install guide
  const ua = navigator.userAgent;
  const os = /Mac/.test(ua) && !/iPhone|iPad/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'win' : /Linux/.test(ua) && !/Android/.test(ua) ? 'linux' : null;
  if (os) {
    const card = document.querySelector(`.strip.dl[data-os="${os}"]`);
    if (card) {
      card.classList.add('yours');
      card.querySelector('.dl-yours').hidden = false;
      card.parentElement.prepend(card);
    }
    const btn = document.getElementById(`t-os-${os}`);
    if (btn) pick(btn);
  }
})();
