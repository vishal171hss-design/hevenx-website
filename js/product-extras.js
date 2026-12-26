document.addEventListener('DOMContentLoaded', function(){
  // Photo gallery: swipe on phones, hover or click a small photo, or use the arrows
  const first = document.getElementById('pdMain');
  const thumbs = Array.from(document.querySelectorAll('.pd-thumb'));
  if(first && thumbs.length > 1){
    const main = first.parentElement;
    const track = document.createElement('div');
    track.className = 'pd-track';
    track.tabIndex = 0;
    track.setAttribute('role', 'region');
    track.setAttribute('aria-label', 'Product photos, swipe or use arrow keys');
    const slides = thumbs.map(function(b, n){
      if(n === 0) return first;
      const im = document.createElement('img');
      im.dataset.src = b.dataset.full;
      im.alt = b.dataset.alt;
      im.width = im.height = 1200;
      return im;
    });
    track.append.apply(track, slides);
    const count = document.createElement('span');
    count.className = 'pd-count';
    main.append(track, count);
    let now = -1;
    const load = function(n){
      const im = slides[n];
      if(im && im.dataset.src){ im.src = im.dataset.src; delete im.dataset.src; }
    };
    const mark = function(n){
      if(n === now) return;
      now = n;
      load(n); load(n + 1); load(n - 1);
      count.textContent = (n + 1) + ' / ' + slides.length;
      thumbs.forEach(function(x, m){
        x.classList.toggle('active', m === n);
        x.setAttribute('aria-pressed', String(m === n));
      });
      const row = thumbs[n].parentElement;
      row.scrollLeft = thumbs[n].offsetLeft - row.offsetLeft - row.clientWidth / 2 + 38;
    };
    const go = function(n, smooth){
      n = (n + slides.length) % slides.length;
      load(n);
      track.scrollTo({ left: n * track.clientWidth, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' });
      if(!smooth) mark(n);
    };
    track.addEventListener('scroll', function(){ mark(Math.round(track.scrollLeft / track.clientWidth)); }, { passive: true });
    track.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); go(now + (e.key === 'ArrowRight' ? 1 : -1), true); }
    });
    thumbs.forEach(function(b, n){
      b.addEventListener('click', function(){ go(n); });
      b.addEventListener('pointerenter', function(e){ if(e.pointerType === 'mouse') go(n); });
    });
    [['prev', '\u2039', 'Previous photo', -1], ['next', '\u203a', 'Next photo', 1]].forEach(function(a){
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pd-arrow ' + a[0];
      b.textContent = a[1];
      b.setAttribute('aria-label', a[2]);
      b.addEventListener('click', function(){ go(now + a[3], true); });
      main.append(b);
    });
    window.addEventListener('resize', function(){ track.scrollTo({ left: now * track.clientWidth, behavior: 'instant' }); });
    mark(0);
  }
});
