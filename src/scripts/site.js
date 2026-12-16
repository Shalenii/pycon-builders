/* Pycon Builders website – interactions (plain JavaScript, no libraries) */
(function () {
  'use strict';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var show = function (el, on) { if (el) { if (on) el.removeAttribute('hidden'); else el.setAttribute('hidden', ''); } };
  var setText = function (name, val, root) { $$('[data-v="' + name + '"]', root).forEach(function (el) { el.textContent = val; }); };
  var page = document.body.getAttribute('data-page');

  /* ---------- Sticky header: expose its height as --nav-h ---------- */
  var navWrap = $('[data-part="nav"]');
  if (navWrap) {
    var setNavH = function () { var h = getComputedStyle(navWrap).position === 'sticky' ? navWrap.offsetHeight : 0; document.documentElement.style.setProperty('--nav-h', h + 'px'); };
    setNavH();
    if (window.ResizeObserver) new ResizeObserver(setNavH).observe(navWrap);
    else window.addEventListener('resize', setNavH);
  }

  /* ---------- Navigation: Business Divisions dropdown ---------- */
  var navToggle = $('[data-on="toggle"]');
  var navMenu = navToggle ? $('[data-if="open"]', navToggle.parentNode) : null;
  var searchBtn = $('[data-on="toggleSearch"]');
  var searchPanel = searchBtn ? $('[data-if="searchOpen"]', searchBtn.parentNode) : null;
  function setMenu(on) {
    show(navMenu, on);
    if (navToggle) navToggle.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  if (navToggle) navToggle.addEventListener('click', function (e) { e.stopPropagation(); setSearch(false); setMenu(navMenu.hasAttribute('hidden')); });

  /* ---------- Navigation: site search ---------- */
  var IDX = [
      { t: 'Home', p: 'Home page', h: '/', d: 'Pycon Builders overview: blocks, construction and architecture.', k: 'home main start pycon builders infrastructure innovation overview strengths why choose' },
      { t: 'Business divisions', p: 'Home page', h: '/#divisions', d: 'Manufacturing, construction and architecture at a glance.', k: 'divisions division business services manufacturing construction architecture' },
      { t: 'Manufacturing Unit', p: 'Manufacturing page', h: '/manufacturing/', d: 'Automated concrete block plant: batching, mixing, pressing and curing.', k: 'manufacturing factory plant concrete block blocks solid batching mixer turbo pan hydraulic press vibration curing pallet siemens simatic hmi machinery specifications quality testing 6000 production capacity gallery' },
      { t: 'Concrete block sizes', p: 'Manufacturing page', h: '/manufacturing/#products', d: '4-inch, 6-inch and 8-inch solid concrete blocks with dimensions.', k: 'products product sizes size 4 6 8 inch 100mm 150mm 200mm dimensions solid concrete block blocks price' },
      { t: 'Upcoming products', p: 'Manufacturing page', h: '/manufacturing/', d: 'Fly ash blocks, paver blocks and kerb stones.', k: 'fly ash flyash paver pavers kerb kerbstone stones coming soon new products' },
      { t: 'Bulk block order', p: 'Manufacturing page', h: '/manufacturing/#bulk', d: 'Ask for availability and a quote for bulk blocks.', k: 'bulk order quote quotation price rate cost quantity delivery buy purchase enquiry' },
      { t: 'Construction', p: 'Construction page', h: '/construction/', d: 'Residential, commercial and infrastructure construction.', k: 'construction build building builder contractor residential house home villa apartment commercial office shop warehouse infrastructure road compound wall turnkey structural renovation extension finishing project management projects portfolio gallery safety' },
      { t: 'Construction enquiry', p: 'Construction page', h: '/construction/#enquiry', d: 'Tell us about your building project.', k: 'construction enquiry quote project discuss site' },
      { t: 'Architecture & Design', p: 'Construction page', h: '/construction/#design', d: 'Architecture, interior design and landscape from our own team.', k: 'architecture architect design designs landscape landscaping garden planning plan floor plans 2d 3d render visualisation visualization interior interiors exterior elevation facade portfolio' },
      { t: 'Book a consultation', p: 'Construction page', h: '/construction/#enquiry', d: 'Tell us about your design or building project.', k: 'consultation consult book appointment design meeting plot' },
      { t: 'About us', p: 'Discover Us page', h: '/discover-us/#about', d: 'Who we are, our vision and mission.', k: 'about company who we are vision mission background history strengths' },
      { t: 'Contact us', p: 'Discover Us page', h: '/discover-us/#contact', d: 'Phone, email, WhatsApp, office and factory addresses.', k: 'contact phone call number mobile email mail whatsapp address office factory location map hosur krishnagiri bargur jagadevi achettipalli directions enquiry' },
      { t: 'Careers', p: 'Discover Us page', h: '/discover-us/#careers', d: 'Current openings and how to apply.', k: 'careers career jobs job hiring vacancy vacancies apply work project manager operations site engineer civil qs boq billing quantity surveyor sales marketing procurement store resume' },
      { t: 'Project Management Consultancy', p: 'Construction page', h: '/construction/#pmc', d: 'PMC from feasibility and scheduling to cost control, quality and handover.', k: 'pmc project management consultancy consultant feasibility planning scheduling cost boq tender bim mep procurement handover supervision' },
      { t: 'Block calculator', p: 'Manufacturing page', h: '/manufacturing/#products', d: 'Work out blocks, mortar, cement and sand for a wall.', k: 'calculator calculate estimate estimation how many blocks quantity wall length height mortar cement sand bags' },
      { t: 'Founders, vision & mission', p: 'Discover Us page', h: '/discover-us/#about', d: 'Adhiseshan Perumal and Yogadharshini Panneer, and what Pycon Builders stands for.', k: 'founder founders owner adhiseshan perumal yogadharshini panneer vision mission values story' },
    ];
  function find(q) {
    var words = q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    if (!words.length) return [];
    var scored = IDX.map(function (e, i) {
      var t = e.t.toLowerCase(), toks = e.k.split(' '), d = e.d.toLowerCase(), score = 0, hit = 0;
      words.forEach(function (w) {
        var s = 0;
        if (t.indexOf(w) > -1) s += t.indexOf(w) === 0 ? 8 : 6;
        if (toks.indexOf(w) > -1) s += 4; else if (toks.some(function (x) { return x.indexOf(w) === 0; })) s += 3; else if (e.k.indexOf(w) > -1) s += 1;
        if (d.indexOf(w) > -1) s += 1;
        if (s) hit++;
        score += s;
      });
      return { e: e, i: i, score: score + hit * 5 };
    }).filter(function (r) { return r.score > 5; }).sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    var top = scored.length ? scored[0].score : 0;
    return scored.filter(function (r) { return r.score >= Math.max(8, top * 0.4); }).slice(0, 6).map(function (r) { return r.e; });
  }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var arrow = '<span style="flex: none; color: #183631"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span>';
  function resultHTML(e, n, best) {
    return '<a href="' + esc(e.h) + '" data-result="' + n + '" class="nv-r" style="display: flex; align-items: center; gap: 14px; padding: 12px 14px; border-radius: 14px; text-decoration: none; ' +
      (best ? 'background: #eef4f2; border: 1px solid #c5d3cf' : 'background: #fff; border: 1px solid transparent') + '">' +
      '<span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px">' +
      '<span style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap"><strong style="font-size: 15px; color: #141716">' + esc(e.t) + '</strong>' +
      (best ? '<span style="padding: 2px 8px; border-radius: 999px; background: #183631; color: #fff; font-size: 11px; font-weight: 600">Best match</span>' : '') + '</span>' +
      '<span style="font-size: 13px; line-height: 1.45; color: #3d4241">' + esc(e.d) + '</span>' +
      '<span style="font-size: 12px; font-weight: 600; color: #2a5f55">' + esc(e.p) + '</span></span>' + arrow + '</a>';
  }
  var qInput = searchPanel ? $('[data-change="onQ"]', searchPanel) : null;
  var headingEl = searchPanel ? $('[data-v="heading"]', searchPanel) : null;
  var noneEl = searchPanel ? $('[data-if="none"]', searchPanel) : null;
  function renderResults() {
    if (!searchPanel) return;
    var q = qInput.value, found = find(q);
    var quick = ['Concrete block sizes', 'Construction', 'Architecture & Design', 'Contact us'].map(function (t) { return IDX.filter(function (e) { return e.t === t; })[0]; });
    var list = q.trim() ? found : quick;
    $$('.nv-r', searchPanel).forEach(function (a) { a.remove(); });
    var anchor = headingEl.parentNode;
    anchor.insertAdjacentHTML('afterend', list.map(function (e, n) { return resultHTML(e, n, !!q.trim() && n === 0); }).join(''));
    headingEl.textContent = q.trim() ? (found.length ? found.length + ' result' + (found.length > 1 ? 's' : '') : 'No results') : 'Popular';
    setText('q', q, searchPanel);
    show(noneEl, !!q.trim() && !found.length);
  }
  function setSearch(on) {
    if (!searchPanel) return;
    show(searchPanel, on);
    searchBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    searchBtn.style.background = on ? '#eef4f2' : '#fff';
    if (on) { qInput.value = ''; renderResults(); setTimeout(function () { qInput.focus(); }, 30); }
  }
  if (searchBtn) {
    searchBtn.addEventListener('click', function (e) { e.stopPropagation(); setMenu(false); setSearch(searchPanel.hasAttribute('hidden')); });
    qInput.addEventListener('input', renderResults);
    qInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setSearch(false);
      if (e.key === 'Enter') { e.preventDefault(); var a = $('a[data-result="0"]', searchPanel); if (a) a.click(); }
    });
    var closeBtn = $('[data-on="closeSearch"]', searchPanel);
    if (closeBtn) closeBtn.addEventListener('click', function () { setSearch(false); });
    searchPanel.addEventListener('click', function (e) { e.stopPropagation(); });
  }
  document.addEventListener('click', function (e) {
    if (navMenu && !navMenu.hasAttribute('hidden') && !navToggle.parentNode.contains(e.target)) setMenu(false);
    if (searchPanel && !searchPanel.hasAttribute('hidden') && !searchBtn.parentNode.contains(e.target)) setSearch(false);
  });

  /* ---------- Count-up number (Home, Manufacturing) ---------- */
  $$('[data-v="count"]').forEach(function (el) {
    var target = 6000, dur = 1600, t0 = performance.now();
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString('en-IN');
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  });

  /* ---------- Home: scroll reveal, progress bar, parallax ---------- */
  if (page === 'home') {
    var revs = $$('.pbs'), prog = $('[data-x="prog"]'), para = $('[data-x="para"]'), ticking = false;
    var reveal = function () {
      var vh = window.innerHeight || 900;
      revs.forEach(function (el) {
        if (el.classList.contains('pbs-in')) return;
        if (el.getBoundingClientRect().top < vh * 0.92) {
          ['pbs-up', 'pbs-left', 'pbs-right', 'pbs-zoom', 'pbs-flip'].forEach(function (c) { el.classList.remove(c); });
          el.classList.add('pbs-in');
        }
      });
    };
    var onScroll = function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var de = document.scrollingElement || document.documentElement, y = de.scrollTop, max = Math.max(1, de.scrollHeight - window.innerHeight);
        if (prog) prog.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(3) + ')';
        if (para) para.style.transform = 'translateY(' + Math.round(Math.min(y, 900) * 0.3) + 'px)';
        reveal();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reveal(); setTimeout(reveal, 400);
  }

  /* ---------- Photo lightbox (Manufacturing, Construction) ---------- */
  var lb = $('[data-if="lbShow"]');
  if (lb) {
    var lbImg = $('img', lb);
    var openLb = function (src, alt) { lbImg.src = src; lbImg.alt = alt || ''; show(lb, true); };
    $$('[data-on="g.open"], [data-on="openBig"]').forEach(function (btn) {
      btn.addEventListener('click', function () { var im = $('img', btn); if (im) openLb(im.getAttribute('src'), im.getAttribute('alt')); });
    });
    $('[data-on="closeLb"]', lb).addEventListener('click', function () { show(lb, false); });
    lb.addEventListener('click', function (e) { if (e.target === lb.firstElementChild) show(lb, false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') show(lb, false); });
  }

  /* ---------- Enquiry / contact form "send" (all pages with a form) ---------- */
  var sendBtn = $('[data-on="send"]');
  if (sendBtn) {
    var form = sendBtn.closest('form') || document;
    var sentMsg = $('[data-if="sent"]', form) || $('[data-if="sent"]');
    var whenSel = $('[data-change="onWhen"]'), whenErr = $('[data-if="whenErr"]');
    var setWhenErr = function (on) { show(whenErr, on); if (whenSel) whenSel.style.border = on ? '2px solid #b4442c' : '1px solid #cfcbc2'; };
    if (whenSel) whenSel.addEventListener('change', function () { setWhenErr(false); });
    sendBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (whenSel && !whenSel.value) { setWhenErr(true); show(sentMsg, false); setText('sendLabel', 'SUBMIT ENQUIRY'); whenSel.focus(); return; }
      setWhenErr(false); show(sentMsg, true);
      setText('sendLabel', page === 'manufacturing' ? 'Enquiry sent' : 'Enquiry sent');
      /* TODO (developer): send the form data to email / WhatsApp / Salzee here. */
    });
  }

  /* ---------- Manufacturing: block size picker + calculator ---------- */
  if (page === 'manufacturing') {
    var B = [
      { short: '4-inch', name: '4-Inch Solid Concrete Block', thk: '100 mm', mm: 100, size: '400 × 100 × 200 mm', use: 'Partition and inner walls' },
      { short: '6-inch', name: '6-Inch Solid Concrete Block', thk: '150 mm', mm: 150, size: '400 × 150 × 200 mm', use: 'Inner and boundary walls' },
      { short: '8-inch', name: '8-Inch Solid Concrete Block', thk: '200 mm', mm: 200, size: '400 × 200 × 200 mm', use: 'External and load-bearing walls' }
    ];
    var pill = function (on) { return 'padding: 10px 18px; border-radius: 999px; border: 0; font-family: Inter, sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; min-height: 44px; ' + (on ? 'background: #183631; color: #fff' : 'background: transparent; color: #2b2f2e'); };
    var sizeBtns = $$('[data-on="z.pick"]'), lenIn = $('[data-change="onLen"]'), htIn = $('[data-change="onHt"]');
    var top = $('[data-x="blk-top"]'), side = $('[data-x="blk-side"]'), label = $('[data-x="blk-label"]');
    var cur = 1;
    var fmt = function (x, d) { return x.toLocaleString('en-IN', { maximumFractionDigits: d, minimumFractionDigits: d }); };
    var update = function () {
      var b = B[cur], d = Math.round(b.mm * 0.5);
      sizeBtns.forEach(function (btn, i) { btn.setAttribute('style', pill(i === cur)); btn.setAttribute('aria-pressed', i === cur ? 'true' : 'false'); });
      if (top) { top.style.top = (130 - d) + 'px'; top.style.height = d + 'px'; }
      if (side) side.style.width = d + 'px';
      if (label) { label.style.left = (290 + Math.round(d / 2) + 6) + 'px'; label.style.top = (130 - Math.round(d / 2) - 30) + 'px'; }
      ['short', 'name', 'thk', 'size', 'use'].forEach(function (k) { setText('blk.' + k, b[k]); });
      var num = function (v) { return Math.max(0, Number(v) || 0); };
      var area = num(lenIn.value) * num(htIn.value) * 0.092903, t = b.mm / 1000;
      var n = area / (0.41 * 0.21), wet = Math.max(0, area * t - n * 0.4 * 0.2 * t), dry = wet * 1.33, cement = (dry / 7) * 1440;
      setText('calc.blocks', Math.ceil(n * 1.05).toLocaleString('en-IN'));
      setText('calc.mortar', fmt(wet * 35.3147, 1));
      setText('calc.cement', fmt(cement, 0));
      setText('calc.bags', fmt(cement / 50, 1));
      setText('calc.sand', fmt(dry * 6 / 7 * 35.3147, 1));
    };
    sizeBtns.forEach(function (btn, i) { btn.addEventListener('click', function () { cur = i; update(); }); });
    [lenIn, htIn].forEach(function (el) { if (el) el.addEventListener('input', update); });
    var useCalc = $('[data-on="useCalc"]'), sizeSel = $('[data-change="onSize"]');
    if (useCalc && sizeSel) useCalc.addEventListener('click', function () { sizeSel.value = B[cur].short.replace('-inch', '-Inch'); });
    update();
  }

  /* ---------- Discover Us: tabs, scroll spy, jobs, apply ---------- */
  if (page === 'discover') {
    var tabs = $$('[data-on="t.pick"]');
    var tabStyle = function (on) { return 'padding: 11px 22px; border-radius: 999px; font-size: 14px; font-weight: 600; text-decoration: none; transition: background-color .3s, color .3s; ' + (on ? 'background: #183631; color: #fff' : 'background: #efede8; color: #2b2f2e'); };
    var setTab = function (id) { tabs.forEach(function (a) { var on = a.getAttribute('href') === '#' + id; a.setAttribute('style', tabStyle(on)); a.setAttribute('aria-current', on ? 'true' : 'false'); }); };
    tabs.forEach(function (a) { a.addEventListener('click', function () { setTab(a.getAttribute('href').slice(1)); }); });
    var spy = function () {
      var c = 'about';
      ['about', 'contact', 'careers'].forEach(function (id) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= Math.max(160, window.innerHeight * 0.4)) c = id; });
      var de = document.scrollingElement || document.documentElement;
      if (de.scrollTop + window.innerHeight >= de.scrollHeight - 4) c = 'careers';
      setTab(c);
    };
    window.addEventListener('scroll', spy, { passive: true }); spy();

    var toggles = $$('[data-on="j.toggle"]');
    var openJob = function (k) {
      toggles.forEach(function (btn, i) {
        var on = i === k, box = btn.parentNode;
        show($('[data-if="j.open"]', box), on);
        btn.setAttribute('aria-expanded', on ? 'true' : 'false');
        setText('j.label', on ? 'Hide details' : 'View details', btn);
      });
    };
    var openIdx = 0;
    toggles.forEach(function (btn, i) { btn.addEventListener('click', function () { openIdx = openIdx === i ? -1 : i; openJob(openIdx); }); });
    openJob(0);

    var applyBox = document.getElementById('apply'), posSel = $('[data-change="onPos"]'), glowT;
    $$('[data-on="j.pick"]').forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var title = $('strong', toggles[i]).textContent.trim();
        if (posSel) posSel.value = title;
        applyBox.style.boxShadow = '0 0 0 4px #b8955a, 0 20px 40px -20px rgba(0,0,0,0.5)';
        applyBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        clearTimeout(glowT); glowT = setTimeout(function () { applyBox.style.boxShadow = '0 0 0 0 rgba(184,149,90,0)'; }, 1600);
      });
    });
    var applyBtn = $('[data-on="apply"]');
    if (applyBtn) applyBtn.addEventListener('click', function () {
      show($('[data-if="applied"]'), true); setText('applyLabel', 'Application sent');
      /* TODO (developer): send the application to email / HR here. */
    });
  }
})();
