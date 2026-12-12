(function () {
  'use strict';

  var root = document.documentElement;
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var panels = $$('.panel');
  var navLinks = $$('[data-nav]');
  var ids = panels.map(function (p) { return p.id; });
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tabs = document.querySelector('.tabs');
  var indicator = document.querySelector('.tab-indicator');
  var current = 'welcome';

  function lang() { return root.lang === 'fr' ? 'fr' : 'en'; }

  /* ---------- Page title ---------- */
  function updateTitle() {
    var link = document.querySelector('[data-nav][href="#' + current + '"]');
    var el = link && link.querySelector('.' + lang());
    var label = el ? el.textContent : (link ? link.textContent : '');
    document.title = (current === 'welcome' ? 'Mathieu Brunot' : label.trim() + ' · Mathieu Brunot') + ' · ePortfolio';
  }

  /* ---------- Sliding tab indicator ---------- */
  function moveIndicator() {
    var active = document.querySelector('[data-nav][aria-current="page"]');
    if (!active || !indicator) return;
    tabs.classList.add('has-indicator');
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }
  window.addEventListener('resize', moveIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

  /* ---------- Tabs (hash routing) ---------- */
  function show(id, fromUser) {
    if (ids.indexOf(id) === -1) id = 'welcome';
    current = id;
    panels.forEach(function (p) { p.classList.toggle('is-active', p.id === id); });
    navLinks.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) {
        a.setAttribute('aria-current', 'page');
        if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' });
      } else {
        a.removeAttribute('aria-current');
      }
    });
    moveIndicator();
    updateTitle();
    if (fromUser) window.scrollTo({ top: 0, behavior: 'instant' });
    observeReveals();
    if (id === 'career') updateProgress();
    if (id === 'civic') updateRing();
  }

  /* ---------- Reveal on scroll ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }) : null;

  function observeReveals() {
    $$('.panel.is-active .reveal:not(.is-in)').forEach(function (el, i) {
      if (!io || reduceMotion) { el.classList.add('is-in'); return; }
      el.style.transitionDelay = Math.min(i, 6) * 50 + 'ms';
      io.observe(el);
    });
  }

  /* ---------- Career progress (counts data-status="done") ---------- */
  function updateProgress() {
    var items = $$('[data-checklist] li');
    var done = items.filter(function (li) { return li.dataset.status === 'done'; }).length;
    var count = document.querySelector('[data-progress-count]');
    var bar = document.querySelector('[data-progress-bar]');
    if (count) count.textContent = done + ' / ' + items.length;
    if (bar) requestAnimationFrame(function () { bar.style.width = (items.length ? done / items.length * 100 : 0) + '%'; });
  }

  /* ---------- Civic hours ring (reads data-hours / data-goal) ---------- */
  function updateRing() {
    var card = document.querySelector('.ring-card');
    if (!card) return;
    var hours = parseFloat(card.dataset.hours) || 0;
    var goal = parseFloat(card.dataset.goal) || 40;
    var fg = card.querySelector('.ring-fg');
    var circ = 2 * Math.PI * 52;
    card.querySelector('[data-hours-text]').textContent = hours;
    requestAnimationFrame(function () { fg.style.strokeDashoffset = circ * (1 - Math.min(hours / goal, 1)); });
  }

  window.addEventListener('hashchange', function () { show(location.hash.slice(1), true); });
  show(location.hash.slice(1), false);

  /* ---------- Language (EN / FR) ---------- */
  var descriptions = {
    en: 'ePortfolio of Mathieu Brunot, engineering apprentice in Digital Sciences at INP-ENSEEIHT (Toulouse): projects, career, mobility, passions and civic engagement.',
    fr: "ePortfolio de Mathieu Brunot, élève ingénieur apprenti en Sciences du Numérique à l'INP-ENSEEIHT (Toulouse) : projets, carrière, mobilité, passions et engagement citoyen."
  };

  function setLang(l, save) {
    root.lang = l;
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    // Translated attributes: alt and aria-label keep their English value in data-*-en.
    $$('[data-alt-fr]').forEach(function (el) {
      if (!el.dataset.altEn) el.dataset.altEn = el.alt;
      el.alt = l === 'fr' ? el.dataset.altFr : el.dataset.altEn;
    });
    $$('[data-label-fr]').forEach(function (el) {
      if (!el.dataset.labelEn) el.dataset.labelEn = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', l === 'fr' ? el.dataset.labelFr : el.dataset.labelEn);
    });
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', descriptions[l]);
    updateTitle();
    moveIndicator();
    if (save) { try { localStorage.setItem('lang', l); } catch (e) {} }
  }

  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
  });
  setLang(lang(), false);

  /* ---------- Theme toggle ---------- */
  document.querySelector('.theme-toggle').addEventListener('click', function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next = dark ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- Spotlight: cards glow where the pointer is ---------- */
  document.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('[data-spot]');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* ---------- Project filters ---------- */
  var filters = $$('.filter');
  var cards = $$('.pcard');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.dataset.filter;
      filters.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      cards.forEach(function (c) {
        c.hidden = !(f === 'all' || c.dataset.cat === f);
        if (!c.hidden) c.classList.add('is-in');
      });
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = document.querySelector('.lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lb-cap');
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-lightbox]');
      if (!trigger) return;
      var img = trigger.querySelector('img');
      var cap = trigger.parentNode.querySelector('figcaption .' + lang());
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent : '';
      lb.showModal();
    });
    lb.querySelector('.lb-close').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }

  /* ---------- YouTube: the embed needs a Referer (error 153 on file://) ---------- */
  if (location.protocol === 'file:') {
    $$('.video-frame iframe[src*="/embed/"]').forEach(function (f) {
      var id = f.src.split('/embed/')[1].split(/[?&#]/)[0];
      var a = document.createElement('a');
      a.className = 'video-placeholder';
      a.href = 'https://youtu.be/' + id;
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = '<span class="play"><svg class="ic"><use href="#i-play"/></svg></span>' +
        '<span><span class="en">Watch on YouTube</span><span class="fr">Voir sur YouTube</span></span>';
      f.replaceWith(a);
    });
  }

  /* ---------- Email (assembled at runtime to limit scraping) ---------- */
  $$('[data-mail]').forEach(function (a) {
    var parts = a.dataset.mail.split('|');
    a.href = 'mailto:' + parts[0] + '@' + parts[1];
  });
})();
