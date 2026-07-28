(function () {
  'use strict';

  // ── Lucide icons ──────────────────────────────────────────────
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // ── Footer year ───────────────────────────────────────────────
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Mobile menu ───────────────────────────────────────────────
  var drawer = document.getElementById('mobileDrawer');
  var menuBtn = document.getElementById('menuBtn');
  var iconMenu = document.getElementById('iconMenu');
  var iconX = document.getElementById('iconX');
  var menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    drawer.classList.toggle('hidden', !open);
    iconMenu.classList.toggle('hidden', open);
    iconX.classList.toggle('hidden', !open);
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!menuOpen); });
  document.querySelectorAll('[data-close-menu]').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  // ── Hero journey simulator ────────────────────────────────────
  var steps = Array.prototype.slice.call(document.querySelectorAll('.journey-step'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.journey-dot'));
  var labels = Array.prototype.slice.call(document.querySelectorAll('.journey-label'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.journey-panel'));
  var progress = document.getElementById('journeyProgress');
  var pauseBtn = document.getElementById('pauseBtn');

  var DOT_ACTIVE = 'journey-dot w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 bg-primary border-primary text-primary-foreground scale-110 shadow-lg shadow-primary/20';
  var DOT_INACTIVE = 'journey-dot w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 bg-background border-border text-muted-foreground';
  var LABEL_BASE = 'journey-label text-[9px] font-bold uppercase tracking-wider transition-colors hidden sm:block ';

  var jStep = 0;
  var jPaused = false;
  var jTimer = null;

  function renderJourney() {
    panels.forEach(function (p, i) {
      if (i === jStep) {
        p.classList.remove('hidden');
        p.classList.remove('animate-scale-in');
        void p.offsetWidth; // reflow to replay animation
        p.classList.add('animate-scale-in');
      } else {
        p.classList.add('hidden');
      }
    });
    dots.forEach(function (d, i) { d.className = (i === jStep) ? DOT_ACTIVE : DOT_INACTIVE; });
    labels.forEach(function (l, i) { l.className = LABEL_BASE + (i === jStep ? 'text-primary' : 'text-muted-foreground'); });
    if (progress) progress.style.width = (jStep * 20) + '%';
  }

  function updatePauseBtn() {
    if (pauseBtn) pauseBtn.textContent = jPaused ? '\u25B6 Play Auto-loop' : '\u23F8 Pause';
  }

  function startJourney() {
    clearInterval(jTimer);
    jTimer = setInterval(function () {
      if (!jPaused) { jStep = (jStep + 1) % 5; renderJourney(); }
    }, 3800);
  }

  steps.forEach(function (s, i) {
    s.addEventListener('click', function () {
      jStep = i;
      jPaused = true;
      updatePauseBtn();
      renderJourney();
    });
  });
  if (pauseBtn) pauseBtn.addEventListener('click', function () { jPaused = !jPaused; updatePauseBtn(); });

  if (panels.length) { renderJourney(); startJourney(); }

  // ── Workflow sandbox ──────────────────────────────────────────
  var wcards = Array.prototype.slice.call(document.querySelectorAll('.wstep'));
  var wfills = Array.prototype.slice.call(document.querySelectorAll('.wfill'));
  var WBASE = 'wstep p-5 rounded-2xl border bg-card transition-all duration-500 relative flex flex-col justify-between min-h-[140px] ';
  var wStep = 0;
  var wPath = 'reply';

  var pathReply = document.getElementById('pathReply');
  var pathIgnore = document.getElementById('pathIgnore');
  var w4reply = document.getElementById('w4-reply');
  var w4ignore = document.getElementById('w4-ignore');
  var badgeReplied = document.getElementById('badge-replied');
  var badgeNoreply = document.getElementById('badge-noreply');

  function renderWorkflow() {
    wcards.forEach(function (c, i) {
      var cls = WBASE;
      if (i === wStep) {
        if (i === 3 && wPath === 'ignore') cls += 'border-amber-500 ring-1 ring-amber-500/20 scale-[1.02] shadow-lg';
        else cls += 'border-primary ring-1 ring-primary/20 scale-[1.02] shadow-lg';
      } else {
        cls += 'border-border/60 opacity-80';
      }
      c.className = cls;
    });
    wfills.forEach(function (f, i) {
      f.style.width = (i === wStep) ? '100%' : '0%';
      if (i === 3) f.style.background = (wPath === 'ignore') ? '#f59e0b' : 'var(--primary)';
    });
    if (w4reply) w4reply.classList.toggle('hidden', wPath !== 'reply');
    if (w4ignore) w4ignore.classList.toggle('hidden', wPath !== 'ignore');
    if (badgeReplied) badgeReplied.className = 'text-[9px] px-2 py-0.5 rounded font-bold uppercase ' + (wPath === 'reply' ? 'bg-green-500/10 text-green-600' : 'bg-secondary text-muted-foreground');
    if (badgeNoreply) badgeNoreply.className = 'text-[9px] px-2 py-0.5 rounded font-bold uppercase ' + (wPath === 'ignore' ? 'bg-amber-500/10 text-amber-600' : 'bg-secondary text-muted-foreground');
    if (pathReply) pathReply.className = 'px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 ' + (wPath === 'reply' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground');
    if (pathIgnore) pathIgnore.className = 'px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 ' + (wPath === 'ignore' ? 'bg-amber-500 text-white' : 'text-muted-foreground hover:text-foreground');
  }

  if (pathReply) pathReply.addEventListener('click', function () { wPath = 'reply'; renderWorkflow(); });
  if (pathIgnore) pathIgnore.addEventListener('click', function () { wPath = 'ignore'; renderWorkflow(); });

  if (wcards.length) {
    renderWorkflow();
    setInterval(function () { wStep = (wStep + 1) % 4; renderWorkflow(); }, 2500);
  }

  // ── FAQ accordion ─────────────────────────────────────────────
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-btn');
    var panel = item.querySelector('.faq-panel');
    var chev = item.querySelector('.faq-chevron');
    btn.addEventListener('click', function () {
      var isOpen = panel.classList.contains('max-h-40');
      document.querySelectorAll('.faq-panel').forEach(function (p) {
        p.classList.remove('max-h-40', 'border-t', 'border-border/50');
        p.classList.add('max-h-0');
      });
      document.querySelectorAll('.faq-chevron').forEach(function (c) { c.classList.remove('rotate-180'); });
      if (!isOpen) {
        panel.classList.remove('max-h-0');
        panel.classList.add('max-h-40', 'border-t', 'border-border/50');
        chev.classList.add('rotate-180');
      }
    });
  });

  // ── Scroll reveal ─────────────────────────────────────────────
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('revealed'); });
  }

  // ── Glow cards (cursor spotlight) + 3D tilt ───────────────────
  document.addEventListener('mousemove', function (e) {
    document.querySelectorAll('.glow-card').forEach(function (card) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (e.clientX - r.left) + 'px');
      card.style.setProperty('--mouse-y', (e.clientY - r.top) + 'px');
    });
  });

  document.querySelectorAll('.tilt-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var x = e.clientX - r.left;
      var y = e.clientY - r.top;
      var rx = ((y - r.height / 2) / (r.height / 2)) * -6;
      var ry = ((x - r.width / 2) / (r.width / 2)) * 6;
      card.style.transform = 'perspective(1000px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale3d(1.015,1.015,1.015)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    });
  });
})();
