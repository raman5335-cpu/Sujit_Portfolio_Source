/* Sujit Vishwakarma — works. One easing, one rhythm. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- smooth scrolling ---------- */
  let lenis = null;
  if (window.Lenis && !reduce && fine) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  window.__lenis = lenis;
  const scrollToEl = (el, opts = {}) => {
    const y = el === 'top' ? 0 : el;
    if (lenis) lenis.scrollTo(y, { offset: el === 'top' ? 0 : -8, duration: 1.5, easing: t => 1 - Math.pow(1 - t, 4), ...opts });
    else if (el === 'top') scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  /* ---------- nav ---------- */
  const menuBtn = $('.menu-btn');
  const setMenu = open => { document.body.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', open); lenis && (open ? lenis.stop() : lenis.start()); };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));

  /* ---------- rotating roles ---------- */
  const roller = $('[data-roles]');
  if (roller) {
    const roles = roller.dataset.roles.split('|');
    let i = 0, cur = roller.firstElementChild;
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap'; roller.appendChild(probe);
    const w = t => { probe.textContent = t; return probe.getBoundingClientRect().width; };
    const fit = () => roller.style.width = Math.ceil(w(roles[i])) + 2 + 'px';
    fit(); document.fonts && document.fonts.ready.then(fit); addEventListener('resize', fit);
    if (!reduce) setInterval(() => {
      i = (i + 1) % roles.length;
      const next = document.createElement('span'); next.textContent = roles[i]; next.className = 'in-start';
      next.style.position = 'absolute'; next.style.left = 0; next.style.top = 0;
      roller.insertBefore(next, probe);
      fit();
      requestAnimationFrame(() => requestAnimationFrame(() => { cur.classList.add('out'); next.classList.remove('in-start'); }));
      setTimeout(() => { cur.remove(); next.style.position = ''; cur = next; }, 850);
    }, 2800);
  }

  /* ---------- reveal (case-study content) ---------- */
  $$('[data-stagger]').forEach(g => [...g.children].forEach((c, k) => { c.classList.add('rv'); c.style.setProperty('--d', (k * 0.07) + 's'); }));
  $$('.rv-scale').forEach(el => el.classList.add('rv'));

  /* ---------- page reveals ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('main .rv').forEach(el => reduce ? el.classList.add('in') : rio.observe(el));
  // a clipped element has no visible area, so watch its parent instead
  const wio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target._wipe.classList.add('in'); wio.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('main .wipe').forEach(el => { if (reduce) return el.classList.add('in'); el.parentElement._wipe = el; wio.observe(el.parentElement); });

  /* ---------- nav ---------- */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 30);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  const goTo = sel => { const t = sel === '#top' ? 'top' : $(sel); if (t) scrollToEl(t); };
  $$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setMenu(false); goTo(a.getAttribute('href')); }));

  /* project images open on keyboard too */
  $$('[role="button"][data-case], [role="button"][data-gallery]').forEach(el => el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } }));

  /* ---------- case study panels ---------- */
  const veil = $('.veil');
  let openPanel = null;
  const showCase = slug => {
    const p = $('#case-' + slug); if (!p) return;
    if (openPanel && openPanel !== p) openPanel.classList.remove('on');
    p.scrollTop = 0; p.classList.add('on'); veil.classList.add('on'); openPanel = p;
    lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden';
    $$('.rv', p).forEach(el => { if (!reduce) { el.classList.remove('in'); pio.observe(el); } else el.classList.add('in'); });
    setTimeout(() => $('.close', p).focus({ preventScroll: true }), 500);
  };
  const hideCase = () => {
    if (!openPanel) return;
    openPanel.classList.remove('on'); veil.classList.remove('on'); openPanel = null;
    document.documentElement.style.overflow = ''; lenis && lenis.start();
  };
  const pio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); pio.unobserve(e.target); } }), { threshold: 0.05 });
  $$('[data-case]').forEach(b => b.addEventListener('click', () => showCase(b.dataset.case)));
  $$('[data-close]').forEach(b => b.addEventListener('click', hideCase));
  veil.addEventListener('click', hideCase);
  $$('.panel').forEach(p => {
    const prog = $('.panel-prog', p);
    p.addEventListener('scroll', () => { const h = p.scrollHeight - p.clientHeight; prog.style.transform = `scaleX(${h > 0 ? p.scrollTop / h : 0})`; }, { passive: true });
    // in-panel section links scroll the panel, not the page
    $$('a[href^="#"]', p).forEach(a => a.addEventListener('click', e => {
      const t = $(a.getAttribute('href'), p); if (!t) return; e.preventDefault();
      p.scrollTo({ top: t.getBoundingClientRect().top - p.getBoundingClientRect().top + p.scrollTop - 128, behavior: reduce ? 'auto' : 'smooth' });
    }));
    const toc = $$('.toc a', p);
    if (toc.length) {
      const tio = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        toc.forEach(a => { const on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('on', on); if (on) a.scrollIntoView({ block: 'nearest', inline: 'center' }); });
      }), { root: p, rootMargin: '-45% 0px -50% 0px' });
      toc.forEach(a => { const s = $(a.getAttribute('href'), p); s && tio.observe(s); });
    }
  });
  // deep link: index.html#case-vidhan-bhavan opens straight into the case study
  const fromHash = () => { const m = location.hash.match(/^#case-(.+)$/); if (m) showCase(m[1]); };
  fromHash(); addEventListener('hashchange', fromHash);

  /* ---------- gallery (brand books + zoomable screenshots) ---------- */
  const SETS = {
    sivoura: { title: 'Sivoura Jewels', imgs: ['01', '03', '04', '05', '06', '08', '09', '11', '12', '13'].map(n => `assets/brand/sivoura-${n}.webp`) },
    ujiyara: { title: 'Ujiyara', imgs: ['01', '02', '03', '05', '06', '09', '10', '11'].map(n => `assets/brand/ujiyara-${n}.webp`) },
  };
  const gal = $('.gallery'), gImg = $('[data-g-img]'), gPos = $('[data-g-pos]'), gTitle = $('[data-g-title]');
  let set = null, idx = 0;
  const showImg = () => {
    gImg.classList.add('swap');
    setTimeout(() => { gImg.src = set.imgs[idx]; gImg.alt = `${set.title}, image ${idx + 1}`; gPos.textContent = `${idx + 1} / ${set.imgs.length}`; }, 180);
    gImg.onload = () => gImg.classList.remove('swap');
  };
  const openGallery = (s, i = 0) => { set = s; idx = i; gTitle.textContent = s.title; showImg(); gal.classList.add('on'); lenis && lenis.stop(); };
  const closeGallery = () => { gal.classList.remove('on'); if (!openPanel) lenis && lenis.start(); };
  $$('[data-gallery]').forEach(b => b.addEventListener('click', () => openGallery(SETS[b.dataset.gallery])));
  $$('.panel .fig').forEach(f => f.addEventListener('click', () => {
    const p = f.closest('.panel'), figs = $$('.fig img', p);
    openGallery({ title: p.getAttribute('aria-label'), imgs: figs.map(i => i.getAttribute('src')) }, figs.indexOf($('img', f)));
  }));
  const step = n => { idx = (idx + n + set.imgs.length) % set.imgs.length; showImg(); };
  $('[data-g-prev]').addEventListener('click', () => step(-1));
  $('[data-g-next]').addEventListener('click', () => step(1));
  $('[data-g-close]').addEventListener('click', closeGallery);
  let tx = null;
  gal.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  gal.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1); tx = null; });

  addEventListener('keydown', e => {
    if (gal.classList.contains('on')) { if (e.key === 'Escape') closeGallery(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); return; }
    if (e.key === 'Escape') { if (openPanel) hideCase(); else setMenu(false); }
  });

  /* ---------- contact ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const out = $('.go', b) || b, was = out.textContent;
    try { await navigator.clipboard.writeText(b.dataset.copy); out.textContent = 'Copied ✓'; }
    catch (err) { const r = document.createRange(); r.selectNodeContents($('#mail')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); out.textContent = 'Selected'; }
    setTimeout(() => out.textContent = was, 2200);
  }));
  const tick = () => $$('[data-t]').forEach(el => el.textContent = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: el.dataset.t }).format(new Date()));
  tick(); setInterval(tick, 30000);
  $$('[data-yr]').forEach(el => el.textContent = new Date().getFullYear());
})();
