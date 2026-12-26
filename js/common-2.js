document.addEventListener('DOMContentLoaded', function(){
  const burger = document.getElementById('hamburger');
  const mnav = document.getElementById('mobileNav');
  if(burger && mnav){
    burger.addEventListener('click', function(){
      burger.classList.toggle('open');
      mnav.classList.toggle('open');
    });
    mnav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        mnav.classList.remove('open');
      });
    });
  }

  // WhatsApp popup bubble
  const waFloat = document.querySelector('.wa-float');
  // Not on phones or over the homepage photos, where it would cover products
  if(waFloat && window.innerWidth > 768 && !document.getElementById('heroCollage') && !sessionStorage.getItem('waPopupShown')){
    const popup = document.createElement('div');
    popup.className = 'wa-popup';
    popup.innerHTML = `
      <button class="wp-close" aria-label="Close">✕</button>
      <p class="wp-title">Need help choosing?</p>
      <p class="wp-text">Chat with the HevenX team on WhatsApp — retail or bulk, we reply fast.</p>
      <span class="wp-btn">💬 Chat now</span>
    `;
    document.body.appendChild(popup);
    popup.addEventListener('click', (e) => {
      if(e.target.closest('.wp-close')){
        popup.classList.remove('show');
        return;
      }
      window.open(waFloat.href, '_blank');
    });
    setTimeout(() => popup.classList.add('show'), 4000);
    setTimeout(() => popup.classList.remove('show'), 14000);
    sessionStorage.setItem('waPopupShown', '1');
  }
});
