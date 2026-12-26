(function(){
  var WA = '919998609761', GA = window.HEVENX_GA_ID;
  if(/^G-[A-Z0-9]+$/.test(GA || '')){
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA);
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
  }
  // Only the page and the button are recorded, never what the customer typed.
  function track(place){
    if(window.gtag) gtag('event', 'generate_lead', { method: 'WhatsApp', place: place, page: location.pathname });
  }
  function link(text){ return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  document.addEventListener('DOMContentLoaded', function(){
    var sku = document.querySelector('.pd-sku'), crumb = document.querySelector('#pdRoot .breadcrumb span');
    var topic = sku && crumb ? crumb.textContent.trim() + ' (' + sku.textContent.trim() + ')' : '';
    var h1 = document.querySelector('.article h1, .page-banner h1');
    var hello = topic ? 'Hi HevenX, I want to know more about: ' + topic + '. '
      : location.pathname.indexOf('/blog/') === 0 && h1 ? 'Hi HevenX, I was reading "' + h1.textContent.trim() + '" and have a question: '
      : 'Hi HevenX, I have an enquiry: ';
    // Plain WhatsApp links open with the product or page already mentioned
    document.querySelectorAll('a[href="https://wa.me/' + WA + '"]').forEach(function(a){ a.href = link(hello); });
  });

  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href^="https://wa.me/' + WA + '"]');
    if(a) track(a.classList.contains('wa-float') ? 'floating button' : a.textContent.trim().slice(0, 40));
  });

  document.addEventListener('submit', function(e){
    var f = e.target;
    if(f.id === 'enquiryForm') return track('contact form');
    if(!f.matches('[data-enquiry]')) return;
    e.preventDefault();
    var lines = ['Hi HevenX, ' + f.dataset.enquiry];
    f.querySelectorAll('[data-label]').forEach(function(i){
      if(i.value.trim()) lines.push(i.dataset.label + ': ' + i.value.trim());
    });
    track(f.dataset.place);
    window.open(link(lines.join('\n')), '_blank', 'noopener');
  });
})();
