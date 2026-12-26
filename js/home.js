(function(){
  var root = document.documentElement;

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

  // Moving product strip
  var tick = document.querySelector('.tick'), tb = tick && tick.querySelector('.tick-btn');
  if(tb) tb.addEventListener('click', function(){
    var off = tick.classList.toggle('off');
    tb.setAttribute('aria-pressed', String(off));
    tb.blur();
  });

  // Closer look: points on the photo and the list beside it work together
  var spot = document.getElementById('spot');
  if(spot){
    var tabs = Array.from(spot.querySelectorAll('[role=tab]')), panels = Array.from(spot.querySelectorAll('.sp-panel'));
    var cur = 0, step = 0, auto = !matchMedia('(prefers-reduced-motion: reduce)').matches, visible = false;
    var mark = function(n){
      step = n;
      panels[cur].querySelectorAll('[data-n]').forEach(function(b){ b.classList.toggle('on', Number(b.dataset.n) === n); });
    };
    var pick = function(n, focus){
      cur = n;
      tabs.forEach(function(t, k){ t.setAttribute('aria-selected', String(k === n)); t.tabIndex = k === n ? 0 : -1; });
      panels.forEach(function(p, k){ p.hidden = k !== n; p.classList.toggle('swap', k === n); });
      if(focus) tabs[n].focus();
      mark(0);
    };
    tabs.forEach(function(t, k){
      t.addEventListener('click', function(){ pick(k); });
      t.addEventListener('keydown', function(e){
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if(d){ e.preventDefault(); pick((k + d + tabs.length) % tabs.length, true); }
      });
    });
    spot.querySelectorAll('[data-n]').forEach(function(b){
      var on = function(){ auto = false; mark(Number(b.dataset.n)); };
      b.addEventListener('click', on);
      b.addEventListener('focus', on);
      b.addEventListener('pointerenter', function(e){ if(e.pointerType === 'mouse') on(); });
    });
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }, { threshold: 0.3 }).observe(spot);
    // Shows each point in turn until the visitor picks one
    setInterval(function(){ if(auto && visible && !document.hidden) mark((step + 1) % 4); }, 2400);
    mark(0);
  }
})();
