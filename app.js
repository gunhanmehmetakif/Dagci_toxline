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
   ÖZEL KAYDIRMA ÇUBUĞU
   Tarayıcının klasik scrollbar'ı CSS ile tamamen
   gizli (bkz. style.css); genişlik ayırmadığı için
   açılıp kapandığında sayfa asla sıkışmaz. Bunun
   yerine burada, sayfanın üzerinde sabit duran
   (position:fixed) bir çubuk sürülüyor.
   ───────────────────────────────────────────── */
(function(){
  'use strict';

  var wrap  = document.getElementById('oscroll');
  var thumb = document.getElementById('oscroll-thumb');
  if (!wrap || !thumb) return;

  var dragging = false, dragStartY = 0, dragStartScroll = 0, ticking = false;

  function docHeight(){
    var d = document.documentElement, b = document.body;
    return Math.max(d.scrollHeight, b.scrollHeight);
  }

  function render(){
    var vh = window.innerHeight;
    var dh = docHeight();
    if (dh <= vh + 1) { wrap.style.visibility = 'hidden'; return; }
    wrap.style.visibility = 'visible';

    var thumbH = Math.max(36, vh * (vh / dh));
    var maxThumbTop = vh - thumbH;
    var maxScroll = dh - vh;
    var ratio = maxScroll > 0 ? (window.scrollY || document.documentElement.scrollTop) / maxScroll : 0;

    thumb.style.height = thumbH + 'px';
    thumb.style.top = (maxThumbTop * ratio) + 'px';
  }

  function onScroll(){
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

  /* Çubuğu sürükle */
  thumb.addEventListener('pointerdown', function(e){
    dragging = true;
    dragStartY = e.clientY;
    dragStartScroll = window.scrollY;
    thumb.classList.add('is-dragging');
    thumb.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  window.addEventListener('pointermove', function(e){
    if (!dragging) return;
    var vh = window.innerHeight, dh = docHeight();
    var thumbH = thumb.offsetHeight;
    var maxThumbTop = vh - thumbH;
    var maxScroll = dh - vh;
    var scrollDelta = maxThumbTop > 0 ? ((e.clientY - dragStartY) / maxThumbTop) * maxScroll : 0;
    window.scrollTo(0, dragStartScroll + scrollDelta);
  });
  window.addEventListener('pointerup', function(){
    if (!dragging) return;
    dragging = false;
    thumb.classList.remove('is-dragging');
  });

  /* İzin şeridine tıklayınca o noktaya atla */
  wrap.addEventListener('pointerdown', function(e){
    if (e.target === thumb) return;
    var vh = window.innerHeight, dh = docHeight();
    var thumbH = thumb.offsetHeight;
    var maxThumbTop = vh - thumbH;
    var targetTop = Math.min(Math.max(e.clientY - thumbH / 2, 0), maxThumbTop);
    var ratio = maxThumbTop > 0 ? targetTop / maxThumbTop : 0;
    window.scrollTo({ top: ratio * (dh - vh), behavior: 'smooth' });
  });

  render();
})();
