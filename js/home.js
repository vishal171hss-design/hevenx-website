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

  // EV charging time
  var ev = document.getElementById('ev');
  if(ev){
    var CH = {
      '7.2': { url: '/products/ev-portable-charger-7-2kw', img: '/images/products/ev-portable-charger-7-2kw/card.webp', alt: 'HevenX 7.2 kW portable EV charger' },
      '22': { url: '/products/ev-wallbox-charger-22kw', img: '/images/products/ev-wallbox-charger-22kw/card.webp', alt: 'HevenX 22 kW EV wallbox charger' }
    };
    var kw = '7.2', $ = function(id){ return document.getElementById(id); };
    var draw = function(){
      var kwh = Number($('evBat').value);
      var min = Math.round(kwh / (Number(kw) * 0.9) * 60 / 5) * 5;
      $('evKwh').textContent = kwh + ' kWh';
      $('evTime').textContent = Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + (min % 60) + ' min' : '');
      ev.style.setProperty('--fill', Math.max(2, Math.min(12, min / 60)).toFixed(1) + 's');
      ev.style.setProperty('--flow', kw === '22' ? '.45s' : '1.1s');
    };
    $('evBat').addEventListener('input', draw);
    ev.querySelectorAll('[data-kw]').forEach(function(b){
      b.addEventListener('click', function(){
        kw = b.dataset.kw;
        ev.querySelectorAll('[data-kw]').forEach(function(x){ x.setAttribute('aria-pressed', String(x === b)); });
        $('evImg').src = CH[kw].img; $('evImg').alt = CH[kw].alt;
        $('evLink').href = CH[kw].url; $('evLink').textContent = 'See the ' + kw + ' kW charger';
        draw();
      });
    });
    draw();
  }
})();
