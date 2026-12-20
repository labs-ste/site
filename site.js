/* STE Labs site script. No dependencies. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Nav: translucent on scroll, accessible mobile menu ---------- */
  var nav = $('#nav'), toggle = $('#nav-toggle'), menu = $('#nav-menu');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 12); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
    if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 861px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- Hero: restrained pointer parallax on desktop ---------- */
  var stage = $('#hero-stage');
  if (stage && !reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var hero = $('.hero'), raf = 0, tx = 0, ty = 0;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 14;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 10;
      if (!raf) raf = requestAnimationFrame(function () { stage.style.setProperty('--mx', tx.toFixed(2)); stage.style.setProperty('--my', ty.toFixed(2)); raf = 0; });
    });
    hero.addEventListener('pointerleave', function () { stage.style.setProperty('--mx', 0); stage.style.setProperty('--my', 0); });
  }

  /* ---------- Deen before/after slider ---------- */
  var ba = $('#ba-deen'), range = $('#ba-range');
  if (ba && range) {
    var setPos = function () {
      var v = +range.value;
      ba.style.setProperty('--pos', v + '%');
      ba.classList.toggle('at-start', v < 4);
      ba.classList.toggle('at-end', v > 96);
      range.setAttribute('aria-valuetext', v === 100 ? 'Showing the original design' : v === 0 ? 'Showing the redesign' : v + '% before, ' + (100 - v) + '% after');
    };
    range.addEventListener('input', setPos); setPos();
  }

  /* ---------- Case studies: keep the reader's place when expanding ---------- */
  $$('.case').forEach(function (d) {
    var sum = d.querySelector('summary');
    sum.addEventListener('click', function () {
      var top = sum.getBoundingClientRect().top;
      requestAnimationFrame(function () { var diff = sum.getBoundingClientRect().top - top; if (diff) window.scrollBy(0, diff); });
    });
    d.addEventListener('toggle', function () { sum.querySelector('span').textContent = d.open ? 'Close the case study' : 'Read the case study'; });
  });

  /* ---------- UX audit demo ---------- */
  var ISSUES = [
    { kind: 'Visual hierarchy', title: 'Everything shouts at the same volume',
      wrong: 'The greeting, the title and the section labels are all similar sizes and grays, so nothing stands out as the place to look first.',
      why: 'People scan before they read. When nothing leads the eye, they spend longer working out the screen than using it.',
      fix: 'Make "Today" clearly the largest element, darken the supporting text, and give "Up next" a real heading so the screen reads top to bottom.' },
    { kind: 'Onboarding', title: '"Tap around to explore" isn\u2019t guidance',
      wrong: 'New users get a vague welcome instead of a first step.',
      why: 'Without a clear first action, new users often leave before they reach the part of the app that would keep them.',
      fix: 'Replace it with one concrete step and progress: "Step 1 of 3: Set a daily goal."' },
    { kind: 'Button label', title: 'A button called "Go" says nothing',
      wrong: 'The main action is a small gray "Go" button. It doesn\u2019t say what will happen, and it looks disabled.',
      why: 'Unclear labels make people hesitate, and gray buttons are often skipped because they look inactive.',
      fix: 'Label the action ("Log a habit") and give it the screen\u2019s primary color so it\u2019s obviously the next step.' },
    { kind: 'Touch targets', title: 'Checkboxes are too small to hit',
      wrong: 'The checkboxes are tiny, light gray squares at the edge of each row.',
      why: 'Small targets cause mis-taps, especially one-handed or on the move. Apple recommends at least 44 by 44 points.',
      fix: 'Enlarge the checkbox, give it a visible border in the brand color, and make the whole row tappable.' },
    { kind: 'Navigation', title: 'Icons without labels',
      wrong: 'The tab bar shows four gray shapes with no text, and the current tab is barely different.',
      why: 'People shouldn\u2019t have to guess where a button leads. Unlabeled icons are one of the most common reasons users get lost.',
      fix: 'Add short labels under each icon and highlight the active tab in color, not just a slightly darker gray.' }
  ];
  var demo = $('#demo'), cur = 0;
  if (demo) {
    var hs = $$('.hs', demo), fields = { n: $('#a-n'), kind: $('#a-kind'), title: $('#a-title'), wrong: $('#a-wrong'), why: $('#a-why'), fix: $('#a-fix') };
    var show = function (i) {
      cur = (i + ISSUES.length) % ISSUES.length; var it = ISSUES[cur];
      fields.n.textContent = '0' + (cur + 1); fields.kind.textContent = it.kind; fields.title.textContent = it.title;
      fields.wrong.textContent = it.wrong; fields.why.textContent = it.why; fields.fix.textContent = it.fix;
      hs.forEach(function (b, j) { b.classList.toggle('is-on', j === cur); b.setAttribute('aria-pressed', String(j === cur)); });
    };
    hs.forEach(function (b, j) { b.addEventListener('click', function () { show(j); }); });
    $('#a-prev').addEventListener('click', function () { show(cur - 1); });
    $('#a-next').addEventListener('click', function () { show(cur + 1); });
    $$('.audit .seg-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        demo.dataset.state = b.dataset.state;
        $$('.audit .seg-btn').forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      });
    });
    show(0);
  }

  /* ---------- Pricing (Stripe Payment Links, live) ----------
     These URLs are the live checkout links. Change them only in Stripe, then paste here. */
  var BUY = {
    review: 'https://buy.stripe.com/bJe00j8AO31f9E4dT13ks08',
    redesign: 'https://buy.stripe.com/fZuaEX8AO1Xb5nOg193ks09',
    /* $450 redesign + adjustable "Extra redesign screen" ($60 each). Payment Links can't receive a
       quantity from this page, so the buyer sets it at checkout. See README for the backend option. */
    redesignPlus: 'https://buy.stripe.com/aFa6oH04i9pDeYo6qz3ks0a'
  };
  var PKG = {
    review: { name: 'UX & UI Review', base: 75, delivery: '3\u20134 business days' },
    redesign: { name: 'App Redesign', base: 450, delivery: '7\u201310 days' }
  };
  var EXTRA = 60, BASE_SCREENS = 5, MAX_SCREENS = 50;
  var state = { pkg: 'review', screens: BASE_SCREENS };
  var el = {
    service: $('#s-service'), screensRow: $('#s-screens-row'), note: $('#s-screens-note'), input: $('#screens'),
    less: $('#s-less'), more: $('#s-more'), base: $('#s-base'), extraRow: $('#s-extra-row'), extra: $('#s-extra'),
    delivery: $('#s-delivery'), total: $('#s-total'), warn: $('#s-warn'), warnN: $('#s-warn-n'), buy: $('#s-buy')
  };
  function total() { var p = PKG[state.pkg]; return state.pkg === 'redesign' ? p.base + (state.screens - BASE_SCREENS) * EXTRA : p.base; }
  function render() {
    var p = PKG[state.pkg], isR = state.pkg === 'redesign', extra = isR ? state.screens - BASE_SCREENS : 0;
    el.service.textContent = p.name;
    el.screensRow.hidden = !isR; el.note.hidden = !isR; el.extraRow.hidden = !isR;
    el.base.textContent = '$' + p.base + (isR ? ' (5 screens)' : '');
    el.extra.textContent = extra + ' \u00d7 $' + EXTRA + ' = $' + extra * EXTRA;
    el.delivery.textContent = p.delivery;
    el.total.textContent = '$' + total();
    if (document.activeElement !== el.input) el.input.value = state.screens;
    el.less.disabled = state.screens <= BASE_SCREENS; el.more.disabled = state.screens >= MAX_SCREENS;
    el.warn.hidden = !(isR && extra > 0); el.warnN.textContent = extra;
    el.buy.href = isR ? (extra > 0 ? BUY.redesignPlus : BUY.redesign) : BUY.review;
    el.buy.textContent = 'Continue to checkout \u00b7 $' + total();
    el.buy.setAttribute('aria-label', 'Continue to checkout: ' + p.name + ', $' + total());
    $$('input[name=pkg]').forEach(function (r) { r.checked = r.value === state.pkg; });
    syncProcess();
  }
  function setPkg(k) { if (PKG[k] && state.pkg !== k) { state.pkg = k; render(); } }
  function setScreens(n) { n = Math.max(BASE_SCREENS, Math.min(MAX_SCREENS, n)); state.screens = n; render(); }
  $$('input[name=pkg]').forEach(function (r) { r.addEventListener('change', function () { setPkg(r.value); }); });
  el.less.addEventListener('click', function () { setScreens(state.screens - 1); });
  el.more.addEventListener('click', function () { setScreens(state.screens + 1); });
  el.input.addEventListener('input', function () { var n = parseInt(el.input.value, 10); if (!isNaN(n) && n >= BASE_SCREENS && n <= MAX_SCREENS) { state.screens = n; render(); } });
  el.input.addEventListener('change', function () { var n = parseInt(el.input.value, 10); setScreens(isNaN(n) ? BASE_SCREENS : n); el.input.value = state.screens; });
  /* Any link with data-select="review|redesign" picks that package */
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-select]'); if (a) setPkg(a.dataset.select); });

  /* ---------- How it works: review vs redesign steps, synced with pricing ---------- */
  var STEPS = {
    review: [
      ['Share your app', 'Pay at checkout, then tell us about your app in a short brief. We email you within one business day with the address to add as a tester.'],
      ['We review your experience', 'We use your app like a new customer would, on iOS and Android, through every main flow.'],
      ['We identify problem areas', 'Usability, visual hierarchy, text size and contrast, touch targets, consistency and store guidelines, each ranked by how much it hurts.'],
      ['Receive your deliverables', 'Your review arrives by email in 3\u20134 business days, top three fixes first, with every issue explained and a recommended fix.']
    ],
    redesign: [
      ['Share your app', 'Pay at checkout, then list the screens that matter most in a short brief. 5 screens are included, $60 for each extra.'],
      ['We review your experience', 'The same UX and UI evaluation as a review, so real problems guide the redesign and what already works stays.'],
      ['We redesign problem areas', 'New layout, hierarchy and flow for each screen, with consistent styles and Apple and Google guidelines followed.'],
      ['Receive your deliverables', 'Your redesigned screens arrive by email in 7\u201310 days, with the reasoning behind each change and the pros and cons of what already works.']
    ]
  };
  var stepsEl = $('#steps'), pv = $('#pv'), tabs = $$('[role=tab]'), panel = $('#proc-panel'), stepOn = 0, procPkg = null;
  function drawSteps(k) {
    while (stepsEl.firstChild) stepsEl.removeChild(stepsEl.firstChild);
    STEPS[k].forEach(function (s, i) {
      var li = document.createElement('li'); li.className = 'step';
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-expanded', 'false');
      var n = document.createElement('span'); n.className = 'step-n'; n.textContent = '0' + (i + 1);
      var t = document.createElement('span'); t.className = 'step-t'; t.textContent = s[0];
      var d = document.createElement('span'); d.className = 'step-d'; var dd = document.createElement('span'); dd.textContent = s[1]; d.appendChild(dd);
      b.appendChild(n); b.appendChild(t); b.appendChild(d); li.appendChild(b); stepsEl.appendChild(li);
      b.addEventListener('click', function () { setStep(i); });
      b.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) setStep(i); });
    });
    pv.dataset.pkg = k;
    $('#pv2k').textContent = k === 'review' ? 'findings' : 'redesign';
    $('#pv2t').textContent = k === 'review' ? 'Ranked by how much they hurt' : 'Each screen rebuilt, with reasons';
    $('#pv3t').textContent = k === 'review' ? 'By email in 3\u20134 business days' : 'By email in 7\u201310 days';
    setStep(stepOn);
  }
  function setStep(i) {
    stepOn = i; pv.dataset.step = i;
    $$('.step', stepsEl).forEach(function (li, j) { li.classList.toggle('is-on', j === i); li.querySelector('button').setAttribute('aria-expanded', String(j === i)); });
  }
  function syncProcess() {
    if (procPkg === state.pkg) return; procPkg = state.pkg;
    tabs.forEach(function (t) { var on = t.dataset.pkg === state.pkg; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; if (on) panel.setAttribute('aria-labelledby', t.id); });
    drawSteps(state.pkg);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { setPkg(t.dataset.pkg); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); setPkg(n.dataset.pkg); e.preventDefault(); }
    });
  });

  /* ?pkg=redesign or #pricing-redesign pre-selects a package */
  var qp = new URLSearchParams(location.search).get('pkg');
  if (qp && PKG[qp]) state.pkg = qp;
  if (location.hash === '#pricing-redesign') state.pkg = 'redesign';
  render();

  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
})();
