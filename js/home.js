(function(){
  var root = document.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sections rise into view once while scrolling
  if('IntersectionObserver' in window){
    root.classList.add('anim');
    var seen = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); seen.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function(el){
      el.style.setProperty('--i', Array.prototype.indexOf.call(el.parentElement.children, el) % 4);
      seen.observe(el);
    });
  }

  // Product showcase
  var box = document.getElementById('show');
  if(!box) return;
  var slides = Array.from(box.querySelectorAll('.show-slide'));
  var ctl = box.querySelector('.show-ctl'), pause = box.querySelector('.show-pause');
  var name = box.querySelector('.show-name'), price = box.querySelector('.show-price');
  var now = 0, timer, left = 4500, began;
  var load = function(n){ var im = slides[n % slides.length].querySelector('img'); if(im.dataset.src){ im.src = im.dataset.src; im.removeAttribute('data-src'); } };
  var dots = slides.map(function(s, n){
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'show-dot'; b.innerHTML = '<span></span>';
    b.setAttribute('aria-label', 'Show ' + s.dataset.name);
    b.addEventListener('click', function(){ play(false); go(n); });
    ctl.insertBefore(b, pause);
    return b;
  });
  function go(n){
    n = (n + slides.length) % slides.length;
    load(n); load(n + 1);
    slides.forEach(function(s, k){
      s.classList.toggle('was', k === now && k !== n);
      s.classList.toggle('on', k === n);
      dots[k].classList.toggle('on', k === n);
      if(k === n) dots[k].setAttribute('aria-current', 'true'); else dots[k].removeAttribute('aria-current');
    });
    now = n;
    name.textContent = slides[n].dataset.name;
    name.href = slides[n].getAttribute('href');
    price.textContent = slides[n].dataset.price;
    left = 4500; run();
  }
  function run(){
    clearTimeout(timer);
    if(!box.classList.contains('play') || box.classList.contains('hold')) return;
    began = Date.now();
    timer = setTimeout(function(){ go(now + 1); }, left);
  }
  function hold(yes){
    if(yes === box.classList.contains('hold')) return;
    if(yes && box.classList.contains('play')) left = Math.max(300, left - (Date.now() - began));
    box.classList.toggle('hold', yes); run();
  }
  function play(yes){
    box.classList.toggle('play', yes);
    pause.setAttribute('aria-label', yes ? 'Pause product slideshow' : 'Play product slideshow');
    left = 4500; run();
  }
  pause.addEventListener('click', function(){ play(!box.classList.contains('play')); });
  box.addEventListener('pointerenter', function(e){ if(e.pointerType === 'mouse') hold(true); });
  box.addEventListener('pointerleave', function(){ hold(document.hidden); });
  document.addEventListener('visibilitychange', function(){ hold(document.hidden); });
  var x0 = null, stage = box.querySelector('.show-stage');
  stage.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function(e){
    if(x0 === null) return;
    var d = e.changedTouches[0].clientX - x0; x0 = null;
    if(Math.abs(d) > 40) go(now + (d < 0 ? 1 : -1));
  }, { passive: true });
  play(!still); go(0);
})();
