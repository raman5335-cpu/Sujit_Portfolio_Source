/* Sujit Vishwakarma — design: headline, reveals, dot field, principles, website viewer, card drift. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* headline: words settle in one after another */
  const h = $('.headline');
  if (h) {
    $$('.w', h).forEach((w, i) => w.style.setProperty('--i', i));
    const go = () => requestAnimationFrame(() => h.classList.add('in'));
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
    setTimeout(go, 900);
    // after the words arrive, the light ones come into focus as the page scrolls
    if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let tk = 0;
      const focus = () => { tk = 0; const k = Math.min(1, scrollY / Math.max(240, innerHeight * 0.35)); h.style.setProperty('--hb', (7 * (1 - k)).toFixed(2)); };
      addEventListener('scroll', () => { if (!tk) tk = requestAnimationFrame(focus); }, { passive: true });
      setTimeout(() => { h.querySelectorAll('.w').forEach(w => w.style.transitionDelay = '0s'); }, 2600);
      focus();
    }
  }

  /* reveal on scroll, with a small stagger inside grids and lists */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  $$('main .up').forEach(el => {
    const box = el.closest('.cards, .roles');
    if (box) { const k = [...box.children].indexOf(el); el.style.transitionDelay = (k % 3) * 0.09 + 's'; }
    reduce ? el.classList.add('in') : io.observe(el);
  });

  /* twinkling dot field: a quiet grid, a few dots breathing in light blue */
  const field = (cv, o) => {
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, pts = [], vis = true, last = 0;
    const size = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2); w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 600 ? 20 : 26; pts = [];
      for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) {
        const m = o.mask(x / w, y / h); if (m <= 0.02) continue;
        const live = Math.random() < o.live;
        pts.push({ x, y, m, live, ph: Math.random() * 6.28, sp: 0.35 + Math.random() * 0.9 });
      }
      draw(performance.now());
    };
    const draw = t => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        let a = o.base * p.m, r = 1.1;
        if (p.live) { const s = (Math.sin(t / 1000 * p.sp + p.ph) + 1) / 2; const k = Math.pow(s, 6); a += k * o.peak * p.m; r = 1 + k * 0.9; }
        ctx.globalAlpha = Math.min(a, 1); ctx.fillStyle = o.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.283); ctx.fill();
      }
    };
    const loop = t => { if (vis && t - last > 33) { draw(t); last = t; } requestAnimationFrame(loop); };
    size(); addEventListener('resize', () => { clearTimeout(cv._t); cv._t = setTimeout(size, 150); });
    if (!reduce) {
      new IntersectionObserver(es => vis = es[0].isIntersecting).observe(cv.closest('section') || cv);
      if (cv.id === 'dots') vis = true;
      requestAnimationFrame(loop);
    }
  };
  // page: dense near the top corners, fading toward the reading column
  field($('#dots'), { color: '#3f86c9', base: 0.3, peak: 0.85, live: 0.08,
    mask: (x, y) => { const c = Math.abs(x - 0.5) * 2; return Math.max(0, Math.min(1, 0.15 + c * 1.1 - y * 0.1)); } });
  // contact: a night sky of soft blue dots
  field($('#dots2'), { color: '#9cc6ee', base: 0.12, peak: 0.9, live: 0.09,
    mask: (x, y) => Math.max(0, 1 - Math.hypot((x - 0.5) * 1.1, (y - 0.15) * 0.9) * 0.9) });

  /* tables read as cards on phones: each cell keeps its column name */
  $$('.tbl').forEach(t => { const hs = $$('th', t).map(th => th.textContent.replace('equivalent', 'site').trim()); $$('tbody tr', t).forEach(r => [...r.cells].forEach((td, i) => hs[i] && td.setAttribute('data-label', hs[i]))); });

  /* All projects: filter by group */
  const fl = $('.filters');
  if (fl) {
    const cards = $$('#grid > .card'), empty = $('.empty');
    const pick = f => {
      $$('button', fl).forEach(b => { const on = b.dataset.f === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      let n = 0; cards.forEach(c => { const show = f === 'all' || (c.dataset.cat || '').split(' ').includes(f); c.hidden = !show; if (show) { n++; c.classList.add('in'); } });
      if (empty) empty.hidden = n > 0;
      window.__lenis && window.__lenis.resize && window.__lenis.resize();
    };
    $$('button', fl).forEach(b => b.addEventListener('click', () => pick(b.dataset.f)));
    const h = location.hash.slice(1); if (h && $(`[data-f="${h}"]`, fl)) pick(h);
  }

  /* principles: tap one to see where it came from */
  const why = $('.why');
  $$('.essays button').forEach(b => b.addEventListener('click', () => {
    $$('.essays button.on').forEach(o => o.classList.remove('on'));
    b.classList.add('on');
    if (!why) return;
    why.classList.add('swap');
    setTimeout(() => { why.textContent = b.dataset.why; why.classList.remove('swap'); }, 200);
  }));

  /* website viewer: the story (before → after, decisions), then the full page on desktop or phone */
  const vw = $('.viewer'), vImg = $('[data-v-img]'), vBody = $('.v-body'), vStory = $('[data-story]');
  let site = null, lastFocus = null;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const cmpHTML = (afterSrc, beforeSrc, bl, al) => `<div class="cmp" style="--x:50%"><img src="${afterSrc}" alt="${esc(al || 'After')}"><img class="cb" src="${beforeSrc}" alt="${esc(bl || 'Before')}"><span class="lb l">${esc(bl || 'Before')}</span><span class="lb r">${esc(al || 'After')}</span><i class="bar"></i><span class="knob" aria-hidden="true">⇆</span></div>`;
  const wireCmp = cmp => {
    if (!cmp || cmp._w) return; cmp._w = 1;
    const set = x => { const r = cmp.getBoundingClientRect(); cmp.style.setProperty('--x', Math.max(0, Math.min(100, (x - r.left) / r.width * 100)) + '%'); };
    let drag = false;
    cmp.addEventListener('pointerdown', e => { drag = true; cmp.setPointerCapture(e.pointerId); set(e.clientX); });
    cmp.addEventListener('pointermove', e => { if (drag) set(e.clientX); });
    cmp.addEventListener('pointerup', () => drag = false);
    if (!reduce) { let t0 = null; const hint = t => { t0 ??= t; const k = (t - t0) / 1400; if (k > 1 || drag) return; cmp.style.setProperty('--x', (50 + Math.sin(k * Math.PI * 2) * 14) + '%'); requestAnimationFrame(hint); }; setTimeout(() => requestAnimationFrame(hint), 700); }
  };
  const renderStory = (slug, el) => {
    const s = (window.STORIES || {})[slug]; if (!s) { vStory.innerHTML = ''; return false; }
    const after = `assets/web/${slug}-d.webp`;
    let visual = '';
    if (s.pages) {
      visual = `<div class="pg-tabs" role="tablist">${s.pages.map((p, i) => `<button role="tab" data-pg="${i}" aria-selected="${i ? 'false' : 'true'}"${i ? '' : ' class="on"'}>${esc(p[0])}</button>`).join('')}</div>
        <div class="pg-stage">${cmpHTML(`assets/web/${s.pages[0][2]}.webp`, `assets/web/${s.pages[0][1]}.webp`, s.beforeLabel || 'Old site', s.afterLabel || 'Redesign')}</div>
        <p class="cmp-note">Drag the line to compare. Switch tabs to see each page.</p>`;
    } else if (s.beforeImg) {
      visual = cmpHTML(after, `assets/web/${s.beforeImg}.webp`, s.beforeLabel, s.afterLabel || "After") + `<p class="cmp-note">Drag to compare the earlier version with the final one.</p>`;
    }
    const stats = s.stats ? `<div class="st-stats">${s.stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : '';
    const aud = s.audience ? `<section class="st-sec"><h4>Who it's for</h4><div class="aud">${s.audience.map(([w, d]) => `<div><b>${esc(w)}</b><p>${esc(d)}</p></div>`).join('')}</div>${s.insight ? `<p class="aud-note">${esc(s.insight)}</p>` : ''}</section>` : '';
    const showShot = !s.beforeImg && !s.pages;
    const mobileOk = !el.hasAttribute('data-nomobile');
    const isUI = (el.dataset.cat || '').includes('uiux');
    const fin = `assets/web/${slug}-${mobileOk ? 'm' : 'd'}.webp`;
    const sk = window.SK ? (isUI ? window.SK.book(slug, fin) : window.SK.blocks(slug, fin)) : '';
    const P = (window.PROCESS || {})[slug] || {};
    const must = P.must || s.before.slice(0, 3);
    const rounds = P.rounds || [['Master prompt', 'The brief, the audience, the must-haves and the full list of sections, in one prompt.'], ['Section by section', 'Each section prompted on its own: what to change, what to keep, what to remove.'], ['Phone pass', 'Every screen checked at phone width; spacing, tap sizes and text fixed.'], ['Copy & polish', 'Headlines shortened, real content and photos put in place.']];
    const short = s.role.split(',')[0].toLowerCase();
    const build = isUI
      ? `<section class="st-sec" data-brief="What I did" id="br-do-${slug}"><h4>What I did <small>tap for why</small></h4><ol class="steps tap">${s.steps.map(([a, b]) => `<li><details><summary>${esc(a)}</summary><p>${esc(b)}</p></details></li>`).join('')}</ol></section>`
      : `<section class="st-sec pr" data-brief="How it started" id="br-st-${slug}"><h4>How it started</h4>
          <div class="pr-start"><span class="pr-k">The brief</span><p>${esc(P.brief || s.problem)}</p></div></section>
        <section class="st-sec pr" data-brief="Must-haves" id="br-mu-${slug}"><h4>Must-haves <small>agreed before any prompt</small></h4>
          <ul class="pr-must">${must.map(m => `<li><i aria-hidden="true">✓</i>${esc(m)}</li>`).join('')}</ul></section>
        <section class="st-sec pr" data-brief="Prompt plan" id="br-pp-${slug}"><h4>The prompt plan <small>customised, section by section</small></h4>
          <div class="pr-master"><span class="pr-k">Master prompt</span><p>Build a phone-first ${esc(short)} for ${esc(el.dataset.title)}. ${esc(s.after)} Must have: ${esc(must.join('; '))}. Then wait: each section is built and checked one at a time.</p></div>
          <ol class="pr-cards">${s.steps.map(([a, b], i) => `<li><span class="pr-n">Section ${String(i + 1).padStart(2, '0')}</span><b>${esc(a.replace(/\.$/, ''))}</b><p><span class="pr-k">Prompt</span>${esc(b)}</p><p class="pr-chk"><span>Desktop ✓</span><span>Phone ✓</span><span>Copy ✓</span></p></li>`).join('')}</ol>
          <p class="pr-note">Not one prompt that made a website. Every section was prompted on its own, checked, and edited until it matched the plan. Prompts shown here are summarised.</p></section>
        <section class="st-sec pr" data-brief="Edit rounds" id="br-ed-${slug}"><h4>Rounds of edits</h4>
          <ol class="pr-rounds">${rounds.map(([a, b], i) => `<li><span>${i + 1}</span><div><b>${esc(a)}</b><p>${esc(b)}</p></div></li>`).join('')}</ol></section>`;
    vStory.innerHTML = `
      <section data-brief="Overview" id="br-ov-${slug}">
        <div class="st-role"><b>${esc(s.role)}</b></div>
        <p class="st-lead">${esc(s.after)}</p>
        <p class="st-sub">${esc(s.problem)}</p>
        ${stats}
        ${visual}
      </section>
      ${aud ? aud.replace('<section class="st-sec">', `<section class="st-sec" data-brief="Audience" id="br-aud-${slug}">`) : ''}
      <section class="ba${showShot ? '' : ' one'}" data-brief="Problem" id="br-pr-${slug}">
        <div class="ba-col bf"><h4>The problem</h4><ul>${s.before.slice(0, 3).map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>
        ${showShot ? `<div class="ba-col af"><h4>After</h4><div class="shot"><img src="${after}" alt="The redesigned site" loading="lazy"></div></div>` : ''}
      </section>
      ${sk}
      ${build}
      <section data-brief="Result" id="br-re-${slug}">
        <div class="st-result"><i>Result</i><p>${esc(s.result)}</p></div>
        <div class="st-go"><button data-go-mode="d">See full page</button>${mobileOk ? '<button data-go-mode="m">Phone view</button>' : ''}${s.live ? `<a href="https://${esc(s.live)}" target="_blank" rel="noopener">Visit ${esc(s.live)} ↗</a>` : ''}</div>
      </section>`;
    if (window.SK) { window.SK.brief(vStory, vBody, $('.v-bar')); window.SK.watch(vStory, vBody); }
    $$('[data-go-mode]', vStory).forEach(b => b.addEventListener('click', () => setMode(b.dataset.goMode)));
    wireCmp($('.cmp', vStory));
    $$('[data-pg]', vStory).forEach(b => b.addEventListener('click', () => {
      const p = s.pages[+b.dataset.pg];
      $$('[data-pg]', vStory).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); });
      $('.pg-stage', vStory).innerHTML = cmpHTML(`assets/web/${p[2]}.webp`, `assets/web/${p[1]}.webp`, s.beforeLabel || 'Old site', s.afterLabel || 'Redesign');
      wireCmp($('.cmp', vStory));
    }));
    return true;
  };
  const setMode = m => {
    vw.classList.toggle('m', m === 'm'); vw.classList.toggle('s', m === 's');
    $$('[data-v-mode]').forEach(b => b.classList.toggle('on', b.dataset.vMode === m));
    vBody.scrollTop = 0;
    if (m === 's') return;
    vImg.classList.add('swap');
    const src = `assets/web/${site.slug}-${m === 'm' ? 'mfull' : 'full'}.webp`;
    const pre = new Image(); pre.onload = () => { vImg.src = src; vImg.classList.remove('swap'); }; pre.src = src;
    vImg.alt = `${site.title} full page, ${m === 'm' ? 'phone' : 'desktop'} view`;
  };
  const openSite = el => {
    lastFocus = el;
    site = { slug: el.dataset.site, title: el.dataset.title };
    $('[data-v-title]').textContent = el.dataset.title;
    $('[data-v-sub]').textContent = el.dataset.sub;
    $('[data-v-url]').textContent = el.dataset.url;
    const has = renderStory(site.slug, el);
    $('[data-v-mode="m"]').hidden = el.hasAttribute('data-nomobile');
    $('[data-v-mode="s"]').hidden = !has;
    setMode(has ? 's' : (innerWidth < 700 ? 'm' : 'd'));
    vw.classList.add('on'); window.__lenis && window.__lenis.stop(); document.documentElement.style.overflow = 'hidden';
    setTimeout(() => $('[data-v-close]').focus({ preventScroll: true }), 400);
  };
  const closeSite = () => {
    if (!vw.classList.contains('on')) return;
    vw.classList.remove('on'); document.documentElement.style.overflow = ''; window.__lenis && window.__lenis.start();
    lastFocus && lastFocus.focus({ preventScroll: true });
  };
  $$('[data-site]').forEach(el => {
    el.addEventListener('click', () => openSite(el));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSite(el); } });
  });
  $$('[data-v-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.vMode)));
  $('[data-v-close]').addEventListener('click', closeSite);
  vw.addEventListener('click', e => { if (e.target === vw) closeSite(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeSite(); });

  /* cards: on desktop only, the screens inside drift gently as the card passes (phones scroll natively, untouched) */
  const fineP = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!reduce && fineP) {
    const stages = $$('.stage'); let tk2 = 0;
    const frame = () => {
      tk2 = 0; const vh = innerHeight;
      for (const s of stages) {
        const r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const k = (r.top + r.height / 2 - vh / 2) / vh;
        const a = $('.win, .s-img img', s), p = $('.phone, .ph', s);
        if (a) a.style.transform = `translate3d(0,${(k * -8).toFixed(1)}px,0)`;
        if (p) p.style.transform = `translate3d(0,${(k * -22).toFixed(1)}px,0)`;
      }
    };
    addEventListener('scroll', () => { if (!tk2) tk2 = requestAnimationFrame(frame); }, { passive: true });
    frame();
  }

  /* the top bar turns dark over the black chapters, like apple.com */
  const nav = $('.nav'), darks = $$('[data-dark], .contact');
  if (nav && darks.length) {
    let tk3 = 0;
    const tone = () => { tk3 = 0; const y = 30; nav.classList.toggle('on-dark', darks.some(d => { const r = d.getBoundingClientRect(); return r.top <= y && r.bottom > y; })); };
    addEventListener('scroll', () => { if (!tk3) tk3 = requestAnimationFrame(tone); }, { passive: true });
    tone();
  }
})();
