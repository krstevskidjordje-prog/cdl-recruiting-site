(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    sget: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    sset: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
  };

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  $$('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store.set('theme', next);
    });
  });

  /* ---------- Header shadow + mobile nav ---------- */
  var header = $('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  var menuBtn = $('[data-menu-toggle]');
  var mobileNav = $('#mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = !mobileNav.classList.contains('is-open');
      mobileNav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menuBtn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
    });
  }

  /* ---------- Ad attribution: remember UTM params for the session ---------- */
  var params = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
    var v = params.get(k);
    if (v) store.sset(k, v.slice(0, 300));
  });
  if (!store.sget('landing_path')) store.sset('landing_path', location.pathname + location.search);
  if (!store.sget('referrer') && document.referrer && document.referrer.indexOf(location.host) === -1) store.sset('referrer', document.referrer);
  // fbclid / gclid / rdt_cid count as a source when no UTM tag is present
  if (!store.sget('utm_source')) {
    if (params.get('fbclid')) store.sset('utm_source', 'facebook');
    else if (params.get('gclid')) store.sset('utm_source', 'google');
    else if (params.get('rdt_cid')) store.sset('utm_source', 'reddit');
  }
  // Which page the driver applied from: the form's own page, or (on /apply) the page they came from.
  if (!/^\/(apply|thank-you)/.test(location.pathname)) store.sset('last_page', location.pathname);
  $$('[data-track="applied_from"]').forEach(function (input) {
    input.value = /^\/apply/.test(location.pathname) ? (store.sget('last_page') || '') : location.pathname;
  });
  $$('[data-track]').forEach(function (input) {
    if (!input.value) input.value = store.sget(input.getAttribute('data-track')) || '';
  });

  /* ---------- Phone formatting ---------- */
  $$('[data-phone]').forEach(function (input) {
    input.addEventListener('input', function () {
      var d = input.value.replace(/\D/g, '');
      if (d.length === 11 && d[0] === '1') d = d.slice(1);
      d = d.slice(0, 10);
      var out = d;
      if (d.length > 6) out = '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
      else if (d.length > 3) out = '(' + d.slice(0, 3) + ') ' + d.slice(3);
      else if (d.length) out = '(' + d;
      input.value = out;
    });
  });

  /* ---------- Two-step application form ---------- */
  function fieldError(field, msg) {
    var wrap = field.closest('.field');
    if (!wrap) return;
    var old = wrap.querySelector('.field-error.js');
    if (old) old.remove();
    wrap.classList.toggle('has-error', !!msg);
    if (msg) {
      var s = document.createElement('span');
      s.className = 'field-error js';
      s.textContent = msg;
      wrap.appendChild(s);
    }
  }
  var messages = {
    job_pref: 'Choose a job type.', experience: 'Choose your experience.', state: 'Choose your state.',
    sap_status: 'Choose your SAP status.', first_name: 'Enter your first name.', last_name: 'Enter your last name.',
    phone: 'Enter a 10-digit phone number.', email: 'Enter a valid email address.', contact_method: 'Choose how we should contact you.',
  };
  function validateStep(step) {
    var ok = true;
    var seen = {};
    $$('input[required], select[required]', step).forEach(function (el) {
      if (seen[el.name]) return;
      seen[el.name] = true;
      var valid;
      if (el.type === 'radio') valid = !!$('input[name="' + el.name + '"]:checked', step);
      else if (el.name === 'phone') valid = el.value.replace(/\D/g, '').length >= 10;
      else if (el.type === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim());
      else valid = !!el.value.trim();
      fieldError(el, valid ? '' : messages[el.name] || 'Required.');
      if (!valid && ok) { ok = false; el.focus({ preventScroll: false }); }
    });
    // texting requires consent
    var method = $('input[name="contact_method"]:checked', step);
    var consent = $('input[name="tcpa_consent"]', step);
    if (method && consent) {
      var needs = method.value === 'text' && !consent.checked;
      fieldError(consent, needs ? 'To contact you by text, please check the consent box.' : '');
      if (needs) ok = false;
    }
    return ok;
  }

  $$('[data-stepped-form]').forEach(function (form) {
    var steps = $$('.form-step', form);
    if (steps.length < 2) return;
    form.classList.add('is-stepped');
    var label = $('[data-step-label]', form);
    var bar = $('[data-step-bar]', form);
    var show = function (i, focus) {
      steps.forEach(function (s, j) { s.classList.toggle('is-active', i === j); });
      if (label) label.textContent = 'Step ' + (i + 1) + ' of ' + steps.length;
      if (bar) bar.style.width = ((i + 1) / steps.length) * 100 + '%';
      if (focus) { var f = $('input:not([type=hidden]), select', steps[i]); if (f) f.focus(); }
    };
    // If the server returned errors on step 1, open it; otherwise start at 1.
    var firstErr = $('.has-error', form);
    var startAt = firstErr ? steps.indexOf(firstErr.closest('.form-step')) : 0;
    show(Math.max(0, startAt));

    $$('[data-next]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = steps.indexOf(b.closest('.form-step'));
        if (validateStep(steps[i])) {
          show(i + 1, true);
          try { window.fbq && fbq('trackCustom', 'ApplyStep1'); } catch (e) {}
        }
      });
    });
    $$('[data-back]', form).forEach(function (b) {
      b.addEventListener('click', function () { show(steps.indexOf(b.closest('.form-step')) - 1, true); });
    });
    // live-clear errors once fixed
    form.addEventListener('change', function (e) { if (e.target.closest('.has-error')) fieldError(e.target, ''); });
    form.addEventListener('submit', function (e) {
      for (var i = 0; i < steps.length; i++) {
        if (!validateStep(steps[i])) { e.preventDefault(); show(i); return; }
      }
      var btn = $('button[type=submit]', form);
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    });
  });

  /* ---------- Landing page: sticky mobile CTA + scroll to form ---------- */
  var sticky = $('[data-sticky-cta]');
  var applyForm = $('#apply');
  if (sticky && applyForm && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      sticky.classList.toggle('is-visible', !entries[0].isIntersecting);
    }).observe(applyForm);
  }
  $$('[data-scroll-to-form]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!applyForm) return;
      e.preventDefault();
      applyForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { var f = $('.form-step.is-active input, .form-step.is-active select', applyForm); if (f) f.focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- Job filters: auto-apply ---------- */
  var filters = $('[data-filters]');
  if (filters) {
    // Drop empty fields so URLs stay clean: /jobs?type=ltp instead of /jobs?q=&type=ltp&route=...
    filters.addEventListener('submit', function () {
      $$('input, select', filters).forEach(function (el) { if (!el.value) el.disabled = true; });
    });
    filters.addEventListener('change', function (e) {
      if (e.target.name === 'q') return;
      if (filters.requestSubmit) filters.requestSubmit(); else filters.submit();
    });
    var toggle = $('[data-filters-toggle]');
    if (toggle) toggle.addEventListener('click', function () {
      var open = !filters.classList.contains('is-open');
      filters.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- Testimonial tabs ---------- */
  var tabs = $('[data-tabs]');
  if (tabs) {
    var panel = $('[data-tab-panel]');
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-filter]');
      if (!b) return;
      $$('button', tabs).forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      var f = b.getAttribute('data-filter');
      $$('[data-audience]', panel).forEach(function (card) {
        card.style.display = f === 'all' || card.getAttribute('data-audience') === f ? '' : 'none';
      });
    });
  }

  /* ---------- Home page matcher ---------- */
  var chipsWrap = $('[data-matcher-chips]');
  var panel = $('[data-matcher-panel]');
  var dataEl = $('#matcher-data');
  if (chipsWrap && panel && dataEl) {
    var jobs = [];
    try { jobs = JSON.parse(dataEl.textContent) || []; } catch (e) {}
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var countEl = $('[data-count]', panel), labelEl = $('[data-count-label]', panel), hintEl = $('[data-hint]', panel);
    var listEl = $('[data-list]', panel), applyEl = $('[data-apply]', panel), seeEl = $('[data-see]', panel);
    var shown = jobs.length;

    var selected = function () {
      var sel = { sap: [], type: [], equipment: [], route: [] };
      $$('.chip[aria-pressed="true"]', chipsWrap).forEach(function (c) { sel[c.getAttribute('data-group')].push(c.getAttribute('data-value')); });
      return sel;
    };
    var matches = function (job, sel) {
      // OR within a group, AND across groups
      if (sel.sap.length && !job.sap) return false;
      if (sel.type.length && sel.type.indexOf(job.type) === -1) return false;
      if (sel.equipment.length && sel.equipment.indexOf(job.equipment) === -1) return false;
      if (sel.route.length && sel.route.indexOf(job.route) === -1) return false;
      return true;
    };
    var animateCount = function (to) {
      var from = shown, start = null;
      shown = to;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { countEl.textContent = to; return; }
      var step = function (t) {
        if (!start) start = t;
        var k = Math.min(1, (t - start) / 350);
        countEl.textContent = Math.round(from + (to - from) * k);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    var render = function () {
      var sel = selected();
      var any = sel.sap.length + sel.type.length + sel.equipment.length + sel.route.length > 0;
      var found = jobs.filter(function (j) { return matches(j, sel); });
      animateCount(found.length);
      labelEl.textContent = any ? (found.length === 1 ? 'live opening matches you' : 'live openings match you') : 'live openings right now';
      hintEl.textContent = !any ? 'Pick one or more chips to narrow it down.'
        : found.length ? 'Here are your top matches. A recruiter can tell you about more that are not posted.'
        : 'No exact match posted today. New seats open every week. Apply and we will call you first.';
      listEl.innerHTML = found.slice(0, 3).map(function (j) {
        return '<li><a href="/jobs/' + encodeURIComponent(j.slug) + '"><span><strong>' + esc(j.title) + '</strong><small>' + esc(j.area) + ' · ' + esc(j.home) + '</small></span><span class="pay">' + esc(j.pay) + '<br><small>' + esc(j.unit) + '</small></span></a></li>';
      }).join('');
      // Links: the job board takes one value per filter; the apply form takes the job type.
      var q = [];
      if (sel.sap.length) q.push('sap=1');
      ['type', 'equipment', 'route'].forEach(function (g) { if (sel[g].length === 1) q.push(g + '=' + encodeURIComponent(sel[g][0])); });
      seeEl.href = '/jobs' + (q.length ? '?' + q.join('&') : '');
      var type = sel.type.length === 1 ? sel.type[0] : sel.type.length > 1 ? 'both' : '';
      applyEl.href = '/apply' + (type ? '?type=' + type : '');
    };
    chipsWrap.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      e.preventDefault();
      chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
      render();
    });
    chipsWrap.addEventListener('keydown', function (e) {
      if (e.key === ' ' && e.target.classList.contains('chip')) { e.preventDefault(); e.target.click(); }
    });
    render();
  }

  /* ---------- How it works: drivers / companies tabs ---------- */
  var hiw = $('[data-hiw-tabs]');
  if (hiw) {
    var hiwTabs = $$('[role="tab"]', hiw);
    var selectTab = function (tab, focus) {
      hiwTabs.forEach(function (b) {
        var on = b === tab;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        var panelEl = document.getElementById(b.getAttribute('aria-controls'));
        if (panelEl) panelEl.hidden = !on;
      });
      if (focus) tab.focus();
    };
    selectTab(hiwTabs[0]);
    hiw.addEventListener('click', function (e) { var t = e.target.closest('[role="tab"]'); if (t) selectTab(t); });
    hiw.addEventListener('keydown', function (e) {
      var i = hiwTabs.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(hiwTabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + hiwTabs.length) % hiwTabs.length], true);
      }
    });
  }

  /* ---------- For Companies: empty-seat cost calculator ---------- */
  var calc = $('[data-calc]');
  if (calc) {
    var num = function (id) { var v = parseFloat(($('#' + id, calc) || {}).value); return isFinite(v) && v > 0 ? v : 0; };
    var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
    var runCalc = function () {
      var t = num('calc-trucks'), d = num('calc-days'), r = num('calc-rev');
      $('[data-calc-out]', calc).textContent = money(t * d * r);
      $('[data-calc-note]', calc).textContent = t + (t === 1 ? ' truck' : ' trucks') + ' \u00d7 ' + d + (d === 1 ? ' day' : ' days') + ' \u00d7 ' + money(r) + ' a day';
    };
    calc.addEventListener('input', runCalc);
    runCalc();
  }

  /* ---------- Interested + viewed jobs ----------
     Drivers save jobs while browsing and the site remembers the job pages they opened.
     Both lists ride along with the application so the recruiter knows where to start
     the call. Stored only in this browser until the driver applies. */
  var escHtml = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var readList = function (k) { try { var v = JSON.parse(store.get(k) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  var writeList = function (k, v) { store.set(k, JSON.stringify(v)); };

  var viewEl = $('[data-job-view]');
  if (viewEl) {
    var vid = viewEl.getAttribute('data-job-view');
    var viewed = readList('mw_viewed').filter(function (x) { return x.id !== vid; });
    viewed.unshift({ id: vid, title: viewEl.getAttribute('data-job-title') });
    writeList('mw_viewed', viewed.slice(0, 10));
  }

  var syncInterest = function () {
    var saved = readList('mw_interested');
    var ids = saved.map(function (x) { return x.id; });
    $$('[data-interest]').forEach(function (b) {
      var on = ids.indexOf(b.getAttribute('data-job-id')) > -1;
      b.setAttribute('aria-pressed', String(on));
      var label = b.querySelector('span');
      if (label) label.textContent = on ? (b.getAttribute('data-on') || 'Saved') : (b.getAttribute('data-off') || 'Interested');
    });
    var dock = $('[data-interest-dock]');
    if (dock) {
      dock.hidden = !saved.length || location.pathname.indexOf('/apply') === 0;
      $('[data-interest-count]', dock).textContent = saved.length + (saved.length === 1 ? ' job' : ' jobs');
    }
    $$('[data-jobs-interested]').forEach(function (i) { i.value = ids.join(','); });
    $$('[data-jobs-viewed]').forEach(function (i) { i.value = readList('mw_viewed').map(function (x) { return x.id; }).join(','); });
    $$('[data-saved-jobs]').forEach(function (box) {
      box.hidden = !saved.length;
      $('[data-saved-list]', box).innerHTML = saved.map(function (j) {
        return '<span class="saved-chip">' + escHtml(j.title) + '<button type="button" data-unsave="' + escHtml(j.id) + '" aria-label="Remove ' + escHtml(j.title) + '">&times;</button></span>';
      }).join('');
    });
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-interest]');
    var u = e.target.closest('[data-unsave]');
    if (!b && !u) return;
    e.preventDefault();
    var id = (b || u).getAttribute(b ? 'data-job-id' : 'data-unsave');
    var saved = readList('mw_interested');
    var at = saved.findIndex(function (x) { return x.id === id; });
    if (at > -1) saved.splice(at, 1);
    else if (b) saved.push({ id: id, title: b.getAttribute('data-job-title') });
    writeList('mw_interested', saved.slice(-12));
    syncInterest();
  });
  syncInterest();

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }
})();
