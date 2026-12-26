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
})();
