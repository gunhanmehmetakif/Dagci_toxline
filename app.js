/* ─────────────────────────────────────────────
   DAĞCI DOĞAL — ortak arayüz betiği
   Hem ana sayfada hem alt sayfalarda çalışır;
   videosu olmayan sayfalarda ilgili bloklar atlanır.
   ───────────────────────────────────────────── */
(function(){
  'use strict';

  var nav    = document.getElementById('nav');
  var hero   = document.querySelector('.hero');
  var video  = document.getElementById('hero-video');

  /* ── Sinematik açılış ──
     Yalnızca hero videosu olan sayfada çalışır.
     Video: 0–2 sn hızlı iniş (2x), 2. sn'de ürünler masaya oturur. */
  if (document.body.classList.contains('intro')) {
    var INTRO_MS = video ? 2000 : 0;
    var introDone = false;
    var EVENTS = ['click','wheel','touchstart','keydown'];

    var endIntro = function(){
      if (introDone) return;
      introDone = true;
      document.body.classList.remove('intro');
      clearTimeout(introTimer);
      EVENTS.forEach(function(ev){ window.removeEventListener(ev, endIntro); });
    };

    var introTimer = setTimeout(endIntro, INTRO_MS);
    EVENTS.forEach(function(ev){
      window.addEventListener(ev, endIntro, { passive: true });
    });

    /* Sekme arka plandayken video ilerlemez; dönünce açılışı bitir */
    document.addEventListener('visibilitychange', function(){
      if (document.hidden) endIntro();
    });
  }

  /* ── Nav: hero üzerindeyken şeffaf, sonrasında dolu ── */
  var navcta = document.getElementById('navcta');
  if (navcta) {
    var syncCta = function(){
      navcta.style.display = window.matchMedia('(min-width:900px)').matches ? 'inline-flex' : 'none';
    };
    syncCta();
    window.addEventListener('resize', syncCta);
  }

  if (nav) {
    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver(function(entries){
        nav.dataset.mode = entries[0].isIntersecting ? 'over' : 'solid';
      }, { rootMargin: '-72px 0px 0px 0px', threshold: 0 }).observe(hero);
    } else {
      /* Hero videosu olmayan sayfalarda menü hep dolu */
      nav.dataset.mode = 'solid';
    }
  }

  /* ── Mobil menü ── */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  if (burger && drawer) {
    var setMenu = function(open){
      drawer.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      if (open && nav) nav.dataset.mode = 'solid';
    };
    burger.addEventListener('click', function(){
      setMenu(!drawer.classList.contains('open'));
    });
    drawer.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ setMenu(false); });
    });
  }

  /* ── Hero videosu: ses aç/kapat ── */
  var vidbtn = document.getElementById('vidbtn');
  if (video && vidbtn) {
    var vidlbl = document.getElementById('vidlabel');
    var vidico = document.getElementById('vidicon');

    var ICON_OFF = '<path d="M7 2.5 3.8 5.2H1.5v5.6h2.3L7 13.5v-11Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="m10.5 6 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>';
    var ICON_ON  = '<path d="M7 2.5 3.8 5.2H1.5v5.6h2.3L7 13.5v-11Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M10 5.5a3.4 3.4 0 0 1 0 5M12.2 3.4a6.4 6.4 0 0 1 0 9.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>';

    vidbtn.addEventListener('click', function(){
      video.muted = !video.muted;
      var on = !video.muted;
      vidbtn.setAttribute('aria-pressed', String(on));
      if (vidlbl) vidlbl.textContent = on ? 'Sesi Kapat' : 'Sesi Aç';
      if (vidico) vidico.innerHTML = on ? ICON_ON : ICON_OFF;
    });
  }

  /* Otomatik oynatma engellenirse posteri koru, ilk tıklamada tekrar dene */
  if (video) {
    var p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function(){
        document.addEventListener('click', function(){
          video.play().catch(function(){});
        }, { once: true });
      });
    }
  }

  /* ── Scroll reveal ── */
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: .12 });
    items.forEach(function(el){ io.observe(el); });
  } else {
    items.forEach(function(el){ el.classList.add('in'); });
  }
})();

/* ─────────────────────────────────────────────
   KAYDIRMA ÇUBUĞU
   Tarayıcının klasik scrollbar'ı CSS ile tamamen
   gizli (bkz. style.css); genişlik ayırmadığı için
   açılıp kapandığında sayfa asla sıkışmaz. Bunun
   yerine burada, sayfanın üzerinde sabit duran
   (position:fixed) ince bir ray sürülüyor.
   ───────────────────────────────────────────── */
(function(){
  'use strict';

  var rail  = document.getElementById('oscroll');
  var thumb = document.getElementById('oscroll-thumb');
  if (!rail || !thumb) return;

  var MIN_THUMB = 40;   /* tutulabilir en küçük yükseklik */
  var IDLE_MS   = 900;  /* kaydırma bitince sönümlenme süresi */

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* Rayın açık renge dönmesi gereken koyu zeminli bölümler */
  var darkZones = document.querySelectorAll('.hero,.ticker,.dark,.phero,.finale,.foot');

  var dragging = false, dragStartY = 0, dragStartScroll = 0;
  var ticking = false, idleTimer = 0;
  var thumbH = MIN_THUMB, maxThumbTop = 0, maxScroll = 0;

  function docHeight(){
    var d = document.documentElement, b = document.body;
    return Math.max(d.scrollHeight, b.scrollHeight);
  }

  /* Ölçüleri tazele; sayfa kaydırılamıyorsa rayı gizle */
  function measure(){
    var vh = window.innerHeight, dh = docHeight();
    if (dh <= vh + 1) { rail.style.visibility = 'hidden'; return false; }
    rail.style.visibility = 'visible';
    thumbH      = Math.max(MIN_THUMB, Math.round(vh * (vh / dh)));
    maxThumbTop = vh - thumbH;
    maxScroll   = dh - vh;
    return true;
  }

  /* Çubuğun tam arkasındaki bölüm koyu mu? Ray rengini ona göre çevir. */
  function syncTone(thumbTop){
    var mid = thumbTop + thumbH / 2, dark = false, r;
    for (var i = 0; i < darkZones.length; i++) {
      r = darkZones[i].getBoundingClientRect();
      if (mid >= r.top && mid <= r.bottom) { dark = true; break; }
    }
    if (dark) rail.setAttribute('data-tone', 'dark');
    else rail.removeAttribute('data-tone');
  }

  function render(){
    if (!measure()) return;
    var y = window.scrollY || document.documentElement.scrollTop;
    /* Lastik bant (overscroll) etkisinde çubuk raydan taşmasın */
    var ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
    var top = maxThumbTop * ratio;
    thumb.style.height = thumbH + 'px';
    thumb.style.top = top + 'px';
    syncTone(top);
  }

  /* Kaydırma sürerken ray belirginleşir, durunca geri sönümlenir */
  function flagActive(){
    rail.classList.add('is-active');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function(){ rail.classList.remove('is-active'); }, IDLE_MS);
  }

  function onScroll(){
    flagActive();
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function(){ render(); ticking = false; });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', render);
  window.addEventListener('load', render);
  if ('ResizeObserver' in window) {
    new ResizeObserver(render).observe(document.body);
  }

  /* Sürüklerken html'in "smooth" davranışı kapatılmalı; açık kalırsa
     her scrollTo animasyona girer ve çubuk imleci geriden takip eder. */
  function setDrag(on){
    dragging = on;
    thumb.classList.toggle('is-dragging', on);
    document.body.classList.toggle('is-railing', on);
    document.documentElement.style.scrollBehavior = on ? 'auto' : '';
  }

  thumb.addEventListener('pointerdown', function(e){
    if (!measure()) return;
    dragStartY = e.clientY;
    dragStartScroll = window.scrollY;
    setDrag(true);
    thumb.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  window.addEventListener('pointermove', function(e){
    if (!dragging) return;
    var delta = maxThumbTop > 0 ? ((e.clientY - dragStartY) / maxThumbTop) * maxScroll : 0;
    window.scrollTo(0, Math.min(Math.max(dragStartScroll + delta, 0), maxScroll));
  });
  function endDrag(){ if (dragging) setDrag(false); }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* Boş şeride tıklayınca o noktaya git */
  rail.addEventListener('pointerdown', function(e){
    if (e.target === thumb || !measure()) return;
    var targetTop = Math.min(Math.max(e.clientY - thumbH / 2, 0), maxThumbTop);
    var ratio = maxThumbTop > 0 ? targetTop / maxThumbTop : 0;
    window.scrollTo({ top: ratio * maxScroll, behavior: reduce ? 'auto' : 'smooth' });
  });

  render();
})();

/* ─────────────────────────────────────────────
   ÇEREZ ONAYI
   Google Consent Mode ile çalışır: <head>'teki varsayılan
   'denied' durumu, "Kabul Et"e basınca 'granted'e güncellenir;
   tercih localStorage'da kalıcı tutulur, banner bir daha çıkmaz.
   ───────────────────────────────────────────── */
(function(){
  'use strict';

  var KEY = 'toxline-cerez-onay';
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch(e){}

  /* GTM, onay komutunu yalnızca gtag()'in ürettiği arguments nesnesinden okur.
     Düz dizi (dataLayer.push(['consent',...])) sessizce yok sayılır — o yüzden
     <head>'te tanımlı global gtag() üzerinden gönderiyoruz. */
  function pushConsent(state){
    var cfg = {
      analytics_storage: state,
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state
    };
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', cfg);
    } else {
      window.dataLayer = window.dataLayer || [];
      (function(){ window.dataLayer.push(arguments); })('consent', 'update', cfg);
    }
  }

  /* Gizlilik sayfasındaki "tercihimi değiştir" butonu: kayıtlı tercihi
     siler ve sayfayı yeniler, banner tekrar sorar. */
  var resetBtn = document.querySelector('[data-cerez-sifirla]');
  if (resetBtn) {
    resetBtn.addEventListener('click', function(){
      try { localStorage.removeItem(KEY); } catch(e){}
      location.reload();
    });
  }

  if (stored === 'granted') { pushConsent('granted'); return; }
  if (stored === 'denied')  { return; }

  var bar = document.createElement('div');
  bar.className = 'cookiebar';
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-label', 'Çerez tercihi');
  bar.innerHTML =
    '<p>Ziyaret istatistiklerini ölçmek için çerez kullanıyoruz. Detaylar: ' +
    '<a href="/gizlilik.html">Gizlilik Politikası</a>.</p>' +
    '<div class="cookiebar__row">' +
    '<button type="button" class="btn btn--light" data-act="accept">Kabul Et</button>' +
    '<button type="button" class="btn btn--ghost" data-act="reject">Reddet</button>' +
    '</div>';
  document.body.appendChild(bar);
  /* Dar ekranda banner tam genişlik kaplar ve WhatsApp balonu "Reddet"in
     üstüne biner; banner açıkken balonu gizlemek için işaret bırakıyoruz. */
  document.body.classList.add('has-cookiebar');

  bar.addEventListener('click', function(e){
    var act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
    if (!act) return;
    var state = act === 'accept' ? 'granted' : 'denied';
    pushConsent(state);
    try { localStorage.setItem(KEY, state); } catch(err){}
    bar.remove();
    document.body.classList.remove('has-cookiebar');
  });
})();
