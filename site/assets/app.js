/* TaapGuard concept storefront — shared behaviour */
(function () {
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/app\.js.*$/, '');
  var IMG = BASE + 'img/';
  var HOOK = 'https://fwo5871.app.n8n.cloud/webhook/taapguard-quote';
  var page = document.body.getAttribute('data-page') || '';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  var usd = function (n) { return '$' + Math.round(n / 85).toLocaleString('en-US'); };
  window.TG = { IMG: IMG, inr: inr, usd: usd };

  var ICON = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    menu: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    mark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M12 8v5"/><circle cx="12" cy="16" r=".6" fill="#fff"/></svg>'
  };

  /* ---------- header, footer, drawer ---------- */
  var nav = [['index.html', 'Home', 'home'], ['shop.html', 'Shop', 'shop'], ['index.html#how', 'How it works', 'how'], ['about.html', 'About us', 'about'], ['partners.html', 'Partner with us', 'partners']];
  var hdr = $('#hdr');
  if (hdr) {
    hdr.outerHTML =
      '<div class="concept"><b>Concept storefront</b> for a Shenzhen University marketing project. Not a real shop and not affiliated with CMN Technology or ROOTFIT. <a href="https://github.com/cocoo645783-tech/heat-wearables-india" target="_blank" rel="noopener">See the project</a></div>' +
      '<header class="site"><div class="wrap">' +
      '<a class="logo" href="index.html"><span class="mark">' + ICON.mark + '</span><span>TaapGuard<small>Heat safety · India</small></span></a>' +
      '<span class="tagline">Heat safety built for Indian sites.<svg viewBox="0 0 150 10" preserveAspectRatio="none"><path d="M2 8 C 50 2, 100 1, 148 5" fill="none" stroke="#F0560F" stroke-width="2.5" stroke-linecap="round"/></svg></span>' +
      '<nav class="main">' + nav.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === page ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="hdr-cta"><a class="btn primary sm" href="shop.html#quote">Get a quote</a>' +
      '<button class="basket" aria-label="Quote basket">' + ICON.bag + '<span class="n">0</span></button>' +
      '<button class="menu-btn" aria-label="Menu">' + ICON.menu + '</button></div>' +
      '</div></header>';
  }
  var ftr = $('#ftr');
  if (ftr) {
    ftr.outerHTML =
      '<footer><div class="wrap"><div class="cols">' +
      '<div><a class="logo" href="index.html"><span class="mark">' + ICON.mark + '</span><span>TaapGuard<small>Heat safety · India</small></span></a>' +
      '<p style="margin:18px 0 0;max-width:340px">Personal heat-risk alert bands for Indian construction sites, sold with a site protocol in Hindi and regional languages.</p></div>' +
      '<div><h4>Shop</h4><ul><li><a href="shop.html">Heat alert band</a></li><li><a href="shop.html?plan=rent">Rent for the season</a></li><li><a href="shop.html?plan=pilot">Pilot kit</a></li><li><a href="shop.html#calc">Fleet calculator</a></li></ul></div>' +
      '<div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="partners.html">Distributors</a></li><li><a href="partners.html#oem">Supply partner</a></li><li><a href="shop.html#quote">Contact sales</a></li></ul></div>' +
      '<div><h4>Project files</h4><ul><li><a href="https://github.com/cocoo645783-tech/heat-wearables-india" target="_blank" rel="noopener">GitHub repository</a></li><li><a href="https://github.com/cocoo645783-tech/heat-wearables-india/blob/main/presentation/heat-wearables-india-deck.pdf" target="_blank" rel="noopener">Pitch deck</a></li><li><a href="https://github.com/cocoo645783-tech/heat-wearables-india/blob/main/docs/sources.md" target="_blank" rel="noopener">Sources</a></li><li><a href="https://github.com/cocoo645783-tech/heat-wearables-india/blob/main/docs/ai-use-log.md" target="_blank" rel="noopener">AI use log</a></li></ul></div>' +
      '</div><div class="legal">TaapGuard is a concept brand created by Sid (丽春) for the International Marketing Strategy course at Shenzhen University, taught by Prof. Dr. Xieer Dai (December 2026). It shows how the ROOTFIT CMZ-RF11, made by CMN Technology (Shenzhen), could be adapted and sold in India under a local brand, as ROOTFIT offers to distributors. No orders are processed and nothing is for sale. Product facts from <a href="https://heatstrokewear.com/cmz-rf11-wearable/" target="_blank" rel="noopener">the maker\'s public page</a>; product drawing © CMN Tech. Site photos from Unsplash (credits on each photo). The band is a warning tool, not a medical device. Prices in rupees, excluding GST; dollars at ₹85 = $1.</div>' +
      '</div></footer>' +
      '<div class="mcta"><a class="btn primary" href="shop.html#quote">Get a quote ' + ICON.arrow + '</a></div>';
  }
  document.body.insertAdjacentHTML('beforeend',
    '<div class="scrim"></div><aside class="drawer" aria-label="Quote basket"><header><h3>Your quote basket</h3><button class="x" aria-label="Close">×</button></header>' +
    '<div class="items"></div><footer><div class="sum"><span>Estimated total, excl. GST</span><b class="tot">₹0</b></div><div class="sum"><span></span><span class="totusd muted">$0</span></div>' +
    '<a class="btn primary" href="shop.html#quote">Request this quote ' + ICON.arrow + '</a><p class="fine" style="color:var(--muted);margin:10px 0 0">No payment now. Our team confirms stock, delivery and a GST invoice.</p></footer></aside>' +
    '<div class="toast"><i></i><span></span></div>');

  var menuBtn = $('.menu-btn');
  if (menuBtn) menuBtn.addEventListener('click', function () { $('nav.main').classList.toggle('open'); });

  /* ---------- basket ---------- */
  var KEY = 'taapguard_basket';
  var mem = [];
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return mem; } }
  function save(b) { mem = b; try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) {} render(); }
  function lineTotal(it) { return it.unit * it.qty * (it.months || 1); }
  function render() {
    var b = load(), n = $('.basket .n'), box = $('.drawer .items');
    var count = b.reduce(function (s, i) { return s + i.qty; }, 0);
    if (n) { n.textContent = count > 999 ? '999+' : count; n.classList.toggle('show', count > 0); }
    if (!box) return;
    if (!b.length) box.innerHTML = '<div class="empty">Your basket is empty.<br><a href="shop.html" style="color:var(--heat)">Browse the shop</a></div>';
    else box.innerHTML = b.map(function (it, i) {
      return '<div class="item"><div class="th"><img src="' + IMG + 'band.webp" alt=""></div><div><b>' + it.name + '</b><span>' + it.qty + ' × ' + inr(it.unit) + (it.months ? ' × ' + it.months + ' months' : '') + ' = ' + inr(lineTotal(it)) + '</span></div><button class="rm" data-i="' + i + '">Remove</button></div>';
    }).join('');
    var tot = b.reduce(function (s, i) { return s + lineTotal(i); }, 0);
    $('.drawer .tot').textContent = inr(tot); $('.drawer .totusd').textContent = 'about ' + usd(tot);
    $$('.drawer .rm').forEach(function (btn) { btn.addEventListener('click', function () { var x = load(); x.splice(+btn.dataset.i, 1); save(x); }); });
    var sum = $('#basketSummary');
    if (sum) sum.value = b.map(function (it) { return it.qty + ' × ' + it.name + (it.months ? ' (' + it.months + ' months)' : ''); }).join('; ');
  }
  function open() { $('.drawer').classList.add('on'); $('.scrim').classList.add('on'); }
  function close() { $('.drawer').classList.remove('on'); $('.scrim').classList.remove('on'); }
  $('.basket') && $('.basket').addEventListener('click', open);
  $('.drawer .x').addEventListener('click', close);
  $('.scrim').addEventListener('click', close);
  $$('.drawer a').forEach(function (a) { a.addEventListener('click', close); });
  function toast(t) { var el = $('.toast'); el.querySelector('span').textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 2600); }
  window.TG.add = function (item) { var b = load(); var same = b.filter(function (x) { return x.id === item.id && x.months === item.months; })[0]; if (same) same.qty += item.qty; else b.push(item); save(b); toast('Added to your quote basket'); setTimeout(open, 350); };
  window.TG.clear = function () { save([]); };
  render();

  /* ---------- reveal and counters ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]', e.target).concat(e.target.hasAttribute('data-count') ? [e.target] : []).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: .15 }) : null;
  $$('.reveal').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    var end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, t0 = null;
    function step(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / 1400); var v = end * (1 - Math.pow(1 - p, 3)); el.textContent = v.toFixed(dec); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  window.addEventListener('scroll', function () { var h = $('header.site'); if (h) h.style.background = window.scrollY > 40 ? 'rgba(15,18,22,.95)' : ''; }, { passive: true });

  /* ---------- alert simulator ---------- */
  var simT = $('#simT');
  if (simT) {
    var simH = $('#simH'), simS = $('#simS');
    var L = {
      ok: ['सामान्य', 'Normal · keep working', ['Drink water regularly', 'Know where the shade point is'], 'on-g', '', false],
      or: ['सावधानी', 'Orange · Caution', ['Slow down', 'Drink about 1 litre of water an hour', 'Buddy check, move off the hottest task'], 'on-o', '', false],
      rd: ['रुकें', 'Red · Stop work', ['Rest 10–15 minutes in shade', 'Cool down and tell the supervisor', 'The rest break is paid'], 'on-o', 'on-r', true],
      em: ['आपातकाल', 'Emergency', ['Call 108 or 112 now', 'Cool the worker on site with water or ice', 'Never leave them alone'], 'on-o', 'on-r', true]
    };
    var hi = function (tc, rh) {
      var f = tc * 9 / 5 + 32, x = .5 * (f + 61 + ((f - 68) * 1.2) + rh * .094);
      if ((x + f) / 2 >= 80) {
        x = -42.379 + 2.04901523 * f + 10.14333127 * rh - .22475541 * f * rh - .00683783 * f * f - .05481717 * rh * rh + .00122874 * f * f * rh + .00085282 * f * rh * rh - .00000199 * f * f * rh * rh;
        if (rh < 13 && f >= 80 && f <= 112) x -= ((13 - rh) / 4) * Math.sqrt((17 - Math.abs(f - 95)) / 17);
        else if (rh > 85 && f >= 80 && f <= 87) x += ((rh - 85) / 10) * ((87 - f) / 5);
      }
      return (x - 32) * 5 / 9;
    };
    var upd = function () {
      var tc = +simT.value, rh = +simH.value, x = hi(tc, rh);
      $('#simTv').textContent = tc + '°C'; $('#simHv').textContent = rh + '%';
      $('#simFeel').textContent = 'Feels like (heat index): ' + Math.round(x) + '°C';
      var k = simS.checked ? 'em' : x >= 41 ? 'rd' : x >= 32 ? 'or' : 'ok', a = L[k];
      $('#simHi').textContent = a[0]; $('#simEn').textContent = a[1];
      $('#simList').innerHTML = a[2].map(function (s) { return '<li>' + s + '</li>'; }).join('');
      $('#simL1').className = a[3]; $('#simL2').className = 'l2 ' + a[4];
      $('#simFace').classList.toggle('shake', a[5]);
    };
    [simT, simH, simS].forEach(function (e) { e.addEventListener('input', upd); }); upd();
  }

  /* ---------- fleet calculator ---------- */
  var cW = $('#cW');
  if (cW) {
    var cP = $('#cP'), cM = $('#cM');
    var calc = function () {
      var w = +cW.value, p = +cP.value, m = +cM.value, bands = Math.ceil(w * p / 100);
      var buy = bands * 2299, rent = bands * 249 * m, best = rent <= buy ? 'rent' : 'buy';
      var perWorker = Math.min(buy, rent) / Math.max(w, 1);
      $('#cWv').textContent = w.toLocaleString('en-IN'); $('#cPv').textContent = p + '%'; $('#cMv').textContent = m + (m === 1 ? ' month' : ' months');
      $('#cBands').textContent = bands.toLocaleString('en-IN');
      $('#cBuy').textContent = inr(buy); $('#cRent').textContent = inr(rent);
      $('#cPer').textContent = inr(perWorker) + ' per worker';
      var share = perWorker / 3026 * 100;
      $('#cShare').textContent = Math.round(share) + '% of the average ₹3,026 yearly PPE spend per worker';
      $('#cBar').style.width = Math.min(100, share) + '%';
      $('#cRec').innerHTML = best === 'rent'
        ? '<b>Rent is cheaper</b> for a ' + m + '-month season: ' + inr(rent) + ' (about ' + usd(rent) + '). Buying pays off after 10 months of use.'
        : '<b>Buying is cheaper</b> over ' + m + ' months: ' + inr(buy) + ' (about ' + usd(buy) + '). Bands last several seasons.';
      $('#cAdd').dataset.bands = bands; $('#cAdd').dataset.best = best; $('#cAdd').dataset.m = m;
    };
    [cW, cP, cM].forEach(function (e) { e.addEventListener('input', calc); }); calc();
    $('#cAdd').addEventListener('click', function () {
      var d = this.dataset;
      window.TG.add(d.best === 'rent' ? { id: 'rent', name: 'Heat alert band, season rental', unit: 249, qty: +d.bands, months: +d.m } : { id: 'buy', name: 'Heat alert band, India edition', unit: 2299, qty: +d.bands });
    });
  }

  /* ---------- product page ---------- */
  var pdp = $('#pdp');
  if (pdp) {
    var mainImg = $('#gMain'), lbl = $('#gLabel');
    $$('.thumbs button').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.thumbs button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        mainImg.style.opacity = 0;
        setTimeout(function () { mainImg.src = b.dataset.src; mainImg.className = b.dataset.wide ? 'wide' : ''; lbl.textContent = b.dataset.label; mainImg.style.opacity = 1; }, 200);
      });
    });
    var PLANS = {
      buy: { id: 'buy', name: 'Heat alert band, India edition', unit: 2299, per: 'per band', note: 'One-time price. Bands last several seasons.', months: 0, min: 1 },
      rent: { id: 'rent', name: 'Heat alert band, season rental', unit: 249, per: 'per band / month', note: 'Rent for the heat season. Cleaning and strap swap included.', months: 5, min: 10 },
      pilot: { id: 'pilot', name: '60-day site pilot kit (100 bands)', unit: 49800, per: 'per kit', note: '100 bands for 60 days, site training and an accuracy report. Credited if you roll out.', months: 0, min: 1 }
    };
    var plan = 'buy', qty = $('#qty');
    var draw = function () {
      var p = PLANS[plan], q = Math.max(p.min, parseInt(qty.value, 10) || p.min); qty.value = q;
      $('#pPrice').textContent = inr(p.unit); $('#pPer').textContent = p.per + ' · about ' + usd(p.unit);
      $('#pNote').textContent = p.note;
      $('#mRow').style.display = p.months ? 'flex' : 'none';
      var months = p.months ? +$('#months').value : 1;
      var t = p.unit * q * months;
      $('#pTotal').innerHTML = 'Total <b>' + inr(t) + '</b> excl. GST · about ' + usd(t);
    };
    $$('.opt').forEach(function (o) { o.addEventListener('click', function () { $$('.opt').forEach(function (x) { x.classList.remove('on'); }); o.classList.add('on'); plan = o.dataset.plan; qty.value = PLANS[plan].min; draw(); }); });
    $('#minus').addEventListener('click', function () { qty.value = (+qty.value || 1) - (plan === 'pilot' ? 1 : 10); draw(); });
    $('#plus').addEventListener('click', function () { qty.value = (+qty.value || 0) + (plan === 'pilot' ? 1 : 10); draw(); });
    qty.addEventListener('input', draw); $('#months').addEventListener('input', function () { $('#monthsV').textContent = this.value + ' months'; draw(); });
    $('#addQuote').addEventListener('click', function () { var p = PLANS[plan]; window.TG.add({ id: p.id, name: p.name, unit: p.unit, qty: +qty.value, months: p.months ? +$('#months').value : 0 }); });
    $$('[data-pick]').forEach(function (b) { b.addEventListener('click', function () { var o = $('.opt[data-plan="' + b.dataset.pick + '"]'); if (o) o.click(); pdp.scrollIntoView({ behavior: 'smooth' }); }); });
    draw();
    $$('.tabs button').forEach(function (b) { b.addEventListener('click', function () { $$('.tabs button,.tabpane').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); $('#' + b.dataset.tab).classList.add('on'); }); });
  }

  /* ---------- quote / partner form ---------- */
  $$('form.lead').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.formmsg'), btn = f.querySelector('button[type=submit]');
      var data = new URLSearchParams(new FormData(f));
      btn.disabled = true; btn.style.opacity = .6;
      fetch(HOOK, { method: 'POST', body: data })
        .then(function (r) { if (!r.ok) throw new Error(r.status); })
        .then(function () {
          msg.className = 'formmsg ok';
          msg.textContent = 'Thank you. Your request has reached our sales team. In a real launch we would reply within one working day with a quote and a pilot date.';
          f.reset(); if (f.dataset.clear) window.TG.clear(); render();
        })
        .catch(function () { msg.className = 'formmsg err'; msg.textContent = 'Sorry, the request did not go through. Please try again in a minute.'; })
        .then(function () { btn.disabled = false; btn.style.opacity = 1; });
    });
  });
  var planQ = ((location.search + location.hash).match(/plan=(\w+)/) || [])[1];
  if (planQ) {
    var r = $('input[name=plan][value=' + planQ + ']'); if (r) r.checked = true;
    var o = $('.opt[data-plan="' + planQ + '"]'); if (o) o.click();
  }
  /* safety net: never leave hero text hidden if animations are paused (background tabs, low-power mode) */
  /* hero v2: pointer + scroll parallax on the team photo */
  var h2 = document.querySelector('.hero2'), art = document.querySelector('.hero-art');
  if (h2 && art && matchMedia('(min-width:821px) and (prefers-reduced-motion:no-preference)').matches) {
    var mx = 0, my = 0, sy = 0, raf = 0;
    var paint = function () { raf = 0; art.style.transform = 'translate3d(' + (mx * -14) + 'px,' + (my * -10 + sy * 0.18) + 'px,0)'; };
    h2.addEventListener('pointermove', function (e) { var r = h2.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; if (!raf) raf = requestAnimationFrame(paint); });
    addEventListener('scroll', function () { sy = Math.min(scrollY, 900); if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
  }
  setTimeout(function () { $$('.h1x .ln>span').forEach(function (e) { e.style.animation = e.parentNode.classList.contains('hot') ? 'shine 6s linear infinite' : 'none'; e.style.transform = 'none'; }); $$('.swoosh path,.tagline path').forEach(function (p) { p.style.animation = 'none'; p.style.strokeDashoffset = 0; }); $$('.hero-art-in img').forEach(function (i) { i.style.animation = 'none'; i.style.opacity = 1; }); }, 3200);
  setTimeout(function () { $$('.enter').forEach(function (e) { e.style.animation = 'none'; e.style.opacity = 1; e.style.transform = 'none'; }); }, 2600);
  setTimeout(function () { $$('.reveal').forEach(function (e) { var r = e.getBoundingClientRect(); if (r.top < innerHeight) e.classList.add('in'); }); }, 1500);
  /* jump to #section after the page is built (also when loaded by the deploy loader) */
  if (location.hash.length > 1) { var tgt = document.getElementById(location.hash.slice(1)); if (tgt) setTimeout(function () { tgt.scrollIntoView({ behavior: 'smooth' }); }, 400); }
})();
