/* =========================================================
   Databrix — site behaviour
   (theme, nav, animations, carousel, portfolio, forms)
   ========================================================= */
(function () {
  'use strict';
  var C = window.DATABRIX_CONFIG || {};
  var PROJECTS = window.DATABRIX_PROJECTS || [];
  var THUMBS = window.DATABRIX_THUMBS || {};
  var CATS = window.DATABRIX_CATS || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Config -> DOM ---------- */
  function applyConfig() {
    $$('[data-cfg-text]').forEach(function (el) { var v = C[el.dataset.cfgText]; if (v) el.textContent = v; });
    // "Projects showcased" numbers follow the list in projects.js automatically
    if (PROJECTS.length) $$('[data-project-count]').forEach(function (el) { el.textContent = PROJECTS.length; });
    $$('[data-cfg-href]').forEach(function (el) {
      var k = el.dataset.cfgHref, v = C[k], href = '';
      if (k === 'email') href = v ? 'mailto:' + v : '';
      else if (k === 'phone') href = v ? 'tel:' + v.replace(/[^+\d]/g, '') : '';
      else if (k === 'whatsapp') href = v ? 'https://wa.me/' + String(v).replace(/\D/g, '') : '';
      else href = v || '';
      if (href) {
        el.setAttribute('href', href);
        if (/^https?:/.test(href)) { el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener noreferrer'); }
      } else {
        var wrap = el.closest('[data-cfg-wrap]') || el;
        wrap.remove();
      }
    });
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    var btn = $('.theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', cur);
      try { localStorage.setItem('databrix-theme', cur); } catch (e) {}
    });
  }

  /* ---------- Header, progress, back-to-top ---------- */
  function initScroll() {
    var header = $('.site-header'), bar = $('.scroll-progress'), top = $('.fab-top');
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('scrolled', y > 20);
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      if (top) top.classList.toggle('show', y > 600);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    var btn = $('.menu-btn'), links = $('.nav-links');
    if (!btn || !links) return;
    function close() { links.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); var o = links.classList.toggle('open'); btn.setAttribute('aria-expanded', String(o)); });
    $$('a', links).forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('click', function (e) { if (!links.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = $$('.reveal');
    els.forEach(function (el) {
      var sibs = $$(':scope > .reveal', el.parentElement), i = sibs.indexOf(el);
      el.style.setProperty('--d', Math.min(i, 6) * 0.08 + 's');
    });
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Preloader ---------- */
  function initPreloader() {
    var p = $('.preloader');
    if (!p) return;
    var seen = false;
    try { seen = sessionStorage.getItem('databrix-seen') === '1'; sessionStorage.setItem('databrix-seen', '1'); } catch (e) {}
    function hide() { p.classList.add('done'); setTimeout(function () { p.remove(); }, 700); }
    if (seen) { p.remove(); return; }
    var start = Date.now();
    function ready() { setTimeout(hide, Math.max(0, 900 - (Date.now() - start))); }
    if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  }

  /* ---------- Cookie / storage notice ---------- */
  function initCookie() {
    var box = $('.cookie');
    if (!box) return;
    var saved = null;
    try { saved = localStorage.getItem('databrix-consent'); } catch (e) {}
    if (saved) { box.remove(); return; }
    setTimeout(function () { box.classList.add('show'); }, 1800);
    $$('[data-consent]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        try { localStorage.setItem('databrix-consent', b.dataset.consent); } catch (e) {}
        box.classList.remove('show');
        setTimeout(function () { box.remove(); }, 600);
      });
    });
  }

  /* ---------- Project cards ---------- */
  function grad(p) { return 'linear-gradient(135deg,' + p.grad[0] + ',' + p.grad[1] + ')'; }
  function tagsHTML(p, max) {
    var t = p.tags.slice(0, max || p.tags.length).map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join('');
    if (max && p.tags.length > max) t += '<span class="tag">+' + (p.tags.length - max) + '</span>';
    return t;
  }
  function thumbHTML(p, withBadge) {
    return '<div class="p-thumb" style="background:' + grad(p) + '">' + (THUMBS[p.thumb] ? THUMBS[p.thumb]() : '') +
      (withBadge ? '<span class="p-badge"><i></i>' + esc(p.badge) + '</span>' : '') + '</div>';
  }
  function carouselCard(p) {
    return '<article class="p-card" data-id="' + p.id + '" aria-label="' + esc(p.title) + '"><div class="p-persp"><div class="p-inner">' +
      '<div class="p-face p-front">' + thumbHTML(p, true) +
      '<div class="p-body"><div class="p-cat">' + esc(CATS[p.cat] || '') + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p>' +
      '<div class="tags" style="margin-top:auto">' + tagsHTML(p, 3) + '</div><div class="p-hint">Hover for details ↻</div></div></div>' +
      '<div class="p-face p-back"><span class="hlbadge">Highlight</span><h3>' + esc(p.title) + '</h3>' +
      '<p style="color:var(--accent);font-weight:600;font-size:.88rem;margin-top:.15rem">' + esc(p.highlight) + '</p>' +
      '<ul>' + p.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="tags">' + tagsHTML(p) + '</div>' +
      '<a class="btn btn-primary btn-sm btn-block" href="portfolio.html#' + p.id + '">View details</a></div>' +
      '</div></div></article>';
  }

  /* Featured projects on a rotating 3D ring (same mechanics as the reference site):
     every card sits on a circle; the ring turns 360/n degrees per step with an eased animation. */
  function initCarousel() {
    var root = $('[data-carousel]');
    if (!root) return;
    var view = $('.ring-view', root), ring = $('.ring', root), dotsEl = $('[data-dots]');
    var items = PROJECTS.filter(function (p) { return p.featured; }).slice(0, 6); // 6 cards = a hexagon, like the reference ring
    if (items.length < 3) items = PROJECTS.slice(0, 6);
    ring.innerHTML = items.map(carouselCard).join('');
    var cards = $$('.p-card', ring), n = cards.length, step = 360 / n;
    var pos = 0, target = 0, raf = 0, last = 0, timer = null, paused = false, drag = null, moved = false;
    if (dotsEl) dotsEl.innerHTML = items.map(function (p) { return '<button type="button" aria-label="Show ' + esc(p.title) + '"><i></i></button>'; }).join('');
    var dots = dotsEl ? $$('button', dotsEl) : [];

    function radius() { var w = cards[0].offsetWidth || 320; return (w + w * 0.37) / (2 * Math.sin(Math.PI / n)); }
    function render() {
      var r = radius(), cur = ((Math.round(pos) % n) + n) % n;
      ring.style.transform = 'translateZ(' + (-r).toFixed(1) + 'px)';
      cards.forEach(function (c, i) {
        var a = (i - pos) * step, cos = Math.cos(a * Math.PI / 180);
        var op = 0.35 + 0.65 * Math.pow((1 + cos) / 2, 1.5);
        var front = cos > 0.985;
        c.style.transform = 'rotateY(' + a.toFixed(3) + 'deg) translateZ(' + r.toFixed(1) + 'px)';
        c.style.opacity = op.toFixed(3);
        c.style.zIndex = Math.round(200 + 200 * cos);
        c.style.pointerEvents = front ? 'auto' : 'none';
        c.classList.toggle('is-front', front);
        if (!front) c.classList.remove('flipped');
        c.setAttribute('aria-hidden', front ? 'false' : 'true');
      });
      dots.forEach(function (b, i) { b.classList.toggle('active', i === cur); });
    }
    function tick(t) {
      var dt = last ? Math.min(64, t - last) : 16; last = t;
      var diff = target - pos;
      if (Math.abs(diff) < 0.0008) { pos = target; render(); raf = 0; last = 0; return; }
      pos += diff * (1 - Math.exp(-dt / 200));
      render();
      raf = requestAnimationFrame(tick);
    }
    function animate() {
      if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
    }
    function go(t) { target = t; animate(); }
    function goIndex(i) { // shortest way round to index i
      var cur = ((Math.round(target) % n) + n) % n, d = i - cur;
      if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      go(Math.round(target) + d);
    }
    function play() { stop(); timer = setInterval(function () { if (!paused && !drag && !document.hidden) go(Math.round(target) + 1); }, 5000); }
    function stop() { if (timer) clearInterval(timer); }

    $('.carousel-arrow.prev', root).addEventListener('click', function () { go(Math.round(target) - 1); play(); });
    $('.carousel-arrow.next', root).addEventListener('click', function () { go(Math.round(target) + 1); play(); });
    dots.forEach(function (b, i) { b.addEventListener('click', function () { goIndex(i); play(); }); });

    // drag / swipe turns the ring, then it settles on the nearest card
    view.addEventListener('pointerdown', function (e) {
      if (e.target.closest('a,button')) return;
      drag = { x: e.clientX, p: pos, id: e.pointerId }; moved = false;
    });
    view.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; view.classList.add('dragging'); try { view.setPointerCapture(drag.id); } catch (x) {} }
      if (moved) { pos = target = drag.p - dx / 230; render(); }
    });
    function release() {
      if (!drag) return;
      var was = moved; drag = null; view.classList.remove('dragging');
      if (was) { target = Math.round(pos); animate(); play(); }
    }
    view.addEventListener('pointerup', release);
    view.addEventListener('pointercancel', release);
    view.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
      var c = e.target.closest('.p-card');
      if (!c || e.target.closest('a')) return;
      if (c.classList.contains('is-front') && window.matchMedia('(hover: none)').matches) c.classList.toggle('flipped');
    }, true);

    root.addEventListener('mouseenter', function () { paused = true; });
    root.addEventListener('mouseleave', function () { paused = false; });
    root.addEventListener('focusin', function () { paused = true; });
    root.addEventListener('focusout', function () { paused = false; });
    root.setAttribute('tabindex', '0');
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(Math.round(target) - 1); play(); }
      if (e.key === 'ArrowRight') { go(Math.round(target) + 1); play(); }
    });
    window.addEventListener('resize', render);
    render(); play();
  }

  /* ---------- Portfolio page ---------- */
  function workCard(p) {
    return '<button type="button" class="work-card reveal" data-cat="' + p.cat + '" data-id="' + p.id + '" aria-label="View details for ' + esc(p.title) + '">' +
      thumbHTML(p, true) + '<div class="p-body"><div class="p-cat">' + esc(CATS[p.cat] || '') + '</div><h3>' + esc(p.title) + '</h3>' +
      '<div class="hlline">' + esc(p.highlight) + '</div><p>' + esc(p.summary) + '</p>' +
      '<div class="tags">' + tagsHTML(p, 4) + '</div><span class="more">View details →</span></div></button>';
  }
  function initPortfolio() {
    var grid = $('[data-work-grid]');
    if (!grid) return;
    grid.innerHTML = PROJECTS.map(workCard).join('');
    var filters = $('[data-filters]');
    var counts = { all: PROJECTS.length };
    PROJECTS.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    var order = ['all', 'ai', 'data', 'web', 'app', 'growth'].filter(function (k) { return counts[k]; });
    filters.innerHTML = order.map(function (k, i) {
      return '<button type="button" class="filter' + (i === 0 ? ' active' : '') + '" data-f="' + k + '">' + (k === 'all' ? 'All' : CATS[k]) + '</button>';
    }).join('');
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('.filter'); if (!b) return;
      $$('.filter', filters).forEach(function (x) { x.classList.toggle('active', x === b); });
      $$('.work-card', grid).forEach(function (c) { c.hidden = !(b.dataset.f === 'all' || c.dataset.cat === b.dataset.f); });
    });

    var dlg = $('#project-modal');
    function open(id) {
      var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
      if (!p || !dlg) return;
      $('.modal-content', dlg).innerHTML =
        thumbHTML(p, false) +
        '<div class="modal-body"><div class="p-cat">' + esc(CATS[p.cat] || '') + '</div><h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.summary) + '</p>' +
        '<ul class="check-list">' + p.points.map(function (x) { return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' +
        '<div class="tags">' + tagsHTML(p) + '</div>' +
        '<div style="display:flex;gap:.8rem;flex-wrap:wrap">' +
        (p.live ? '<a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="' + p.live + '">Visit live site</a>' : '') +
        '<a class="btn ' + (p.live ? 'btn-secondary' : 'btn-primary') + '" href="contact.html">Build something similar</a></div></div>';
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      history.replaceState(null, '', '#' + id);
    }
    grid.addEventListener('click', function (e) { var c = e.target.closest('.work-card'); if (c) open(c.dataset.id); });
    if (dlg) {
      dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.modal-close')) dlg.close(); });
      dlg.addEventListener('close', function () { history.replaceState(null, '', location.pathname); });
    }
    if (location.hash.length > 1) open(location.hash.slice(1));
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    $$('.faq-item').forEach(function (it) {
      var q = $('.faq-q', it), a = $('.faq-a', it);
      q.addEventListener('click', function () {
        var open = it.classList.toggle('open');
        q.setAttribute('aria-expanded', String(open));
        a.style.maxHeight = open ? a.scrollHeight + 'px' : '0px';
      });
    });
  }

  /* ---------- Pricing tabs ---------- */
  function initPricingTabs() {
    var tabs = $$('.ptab'), panels = $$('.plans');
    if (!tabs.length) return;
    function show(id) {
      tabs.forEach(function (t) { var on = t.dataset.tab === id; t.classList.toggle('active', on); t.setAttribute('aria-selected', String(on)); });
      panels.forEach(function (p) { p.hidden = p.id !== 'plans-' + id; });
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.dataset.tab); }); });
    var h = location.hash.replace('#', '');
    if (h && tabs.some(function (t) { return t.dataset.tab === h; })) show(h);
  }

  /* ---------- Forms (contact + newsletter) ---------- */
  function sendForm(form, subject, fields, statusEl, okMsg) {
    var data = {};
    fields.forEach(function (k) { var el = form.elements[k]; if (el) data[k] = el.value.trim(); });
    if (C.formEndpoint) {
      statusEl.className = statusEl.className.replace(/\b(ok|err)\b/g, '').trim();
      statusEl.textContent = 'Sending…';
      data._subject = subject;
      return fetch(C.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error('bad'); statusEl.textContent = okMsg; statusEl.classList.add('ok'); form.reset(); })
        .catch(function () { statusEl.textContent = 'Could not send right now. Please email ' + C.email + ' instead.'; statusEl.classList.add('err'); });
    }
    var body = fields.map(function (k) { return data[k] ? k.charAt(0).toUpperCase() + k.slice(1) + ': ' + data[k] : ''; }).filter(Boolean).join('\n');
    window.location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    statusEl.textContent = 'Opening your email app… if nothing happens, write to ' + C.email;
    statusEl.classList.add('ok');
  }
  function initContact(form) {
    const button = $('button[type="submit"]', form);
    const original = Array.from(button.childNodes);
    const status = $('.form-status', form);
    const fields = form.elements;
    const inputs = Array.from(form.querySelectorAll('.field input, select, textarea'));

    inputs.forEach(function (input) {
      input.addEventListener('input', function () {
        input.setCustomValidity('');
        status.textContent = '';
      });
    });

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (button.disabled || fields.botcheck.checked) return;
      for (const input of inputs) {
        if (input.required && !input.value.trim()) input.setCustomValidity('Please fill out this field.');
      }
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      data.set('name', fields.name.value.trim());
      data.set('details', fields.details.value.trim());
      data.set('replyto', fields.email.value.trim());
      for (const key of ['service', 'budget']) {
        if (!data.get(key)) data.set(key, 'Not specified');
      }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30000);
      button.disabled = true;
      button.replaceChildren('Sending Message...');
      inputs.forEach(input => input.disabled = true);
      status.classList.remove('ok', 'err');
      status.textContent = 'Sending Message...';
      try {
        const response = await fetch(form.action, {
          method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: controller.signal
        });
        if (!response.ok || (await response.json()).success !== true) throw new Error('Submission failed');
        form.reset();
        status.classList.add('ok');
        status.textContent = 'Thank you for reaching out! Your message has been sent successfully. Our team will get back to you soon.';
      } catch {
        const link = document.createElement('a');
        link.href = 'mailto:' + C.email;
        link.textContent = C.email;
        status.classList.add('err');
        status.replaceChildren("We couldn't send your message. Please try again or contact us directly at ", link, '.');
      } finally {
        clearTimeout(timer);
        inputs.forEach(input => input.disabled = false);
        button.replaceChildren(...original);
        button.disabled = false;
      }
    });
  }
  function initForms() {
    var cf = $('#contact-form');
    if (cf) {
      // pricing buttons link to contact.html?service=<plan-slug>: preselect that plan
      var wanted = '';
      try { wanted = new URLSearchParams(location.search).get('service') || ''; } catch (e) {}
      if (wanted) $$('#f-service option').forEach(function (o) { if (o.getAttribute('data-slug') === wanted) o.selected = true; });
      initContact(cf);
    }
    var nf = $('#news-form');
    if (nf) nf.addEventListener('submit', function (e) {
      e.preventDefault();
      sendForm(nf, 'Newsletter signup', ['email'], $('.news-status'), 'Subscribed. Thank you!');
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
    applyConfig(); initTheme(); initScroll(); initMenu(); initPreloader(); initCookie();
    initCarousel(); initPortfolio(); initPricingTabs(); initFaq(); initForms(); initReveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
