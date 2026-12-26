document.addEventListener('DOMContentLoaded', function(){
  // Photo gallery
  const main = document.getElementById('pdMain');
  const thumbs = document.querySelectorAll('.pd-thumb');
  thumbs.forEach(function(b){
    b.addEventListener('click', function(){
      main.src = b.dataset.full;
      main.alt = b.dataset.alt;
      thumbs.forEach(function(x){
        x.classList.toggle('active', x === b);
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
    });
  });

  // Reviews
  const box = document.getElementById('reviews');
  if(!box) return;
  const list = (window.HEVENX_REVIEWS || {})[box.dataset.sku] || [];
  const el = function(tag, cls, text){
    const n = document.createElement(tag);
    if(cls) n.className = cls;
    if(text != null) n.textContent = text;
    return n;
  };
  const stars = function(n){ return '★'.repeat(n) + '☆'.repeat(5 - n); };

  const head = el('div', 'rv-head');
  head.append(el('h2', '', 'Customer reviews'));
  const open = el('button', 'rv-open', 'Write a review');
  open.type = 'button';
  open.setAttribute('aria-expanded', 'false');
  head.append(open);
  box.append(head);

  if(list.length){
    const avg = list.reduce(function(s, r){ return s + r.rating; }, 0) / list.length;
    box.append(el('p', 'rv-sum', avg.toFixed(1) + ' out of 5 (' + list.length + (list.length === 1 ? ' review)' : ' reviews)')));
    list.forEach(function(r){
      const c = el('article', 'rv-item');
      const s = el('div', 'rv-stars', stars(r.rating));
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', r.rating + ' out of 5 stars');
      c.append(s, el('p', '', r.text), el('small', '', [r.name, r.city, r.date].filter(Boolean).join(', ')));
      box.append(c);
    });
  } else {
    box.append(el('p', 'rv-sum', 'No reviews yet. Bought this product? Be the first to share your experience.'));
  }

  const form = el('form', 'rv-form');
  form.hidden = true;
  form.innerHTML =
    '<fieldset><legend>Your rating</legend><div class="rv-rate">' +
    [5,4,3,2,1].map(function(n){
      return '<input type="radio" name="rating" id="rv' + n + '" value="' + n + '" required><label for="rv' + n + '" title="' + n + ' out of 5"><span class="rv-sr">' + n + ' stars</span>★</label>';
    }).join('') + '</div></fieldset>' +
    '<label>Name<input name="name" required maxlength="60" autocomplete="name"></label>' +
    '<label>City<input name="city" maxlength="60" autocomplete="address-level2"></label>' +
    '<label class="rv-wide">Review<textarea name="text" rows="3" required maxlength="800"></textarea></label>' +
    '<label class="rv-wide rv-ok"><input type="checkbox" name="ok" required> I bought this product, and HevenX may show my review with my name and city.</label>' +
    '<button class="btn btn-primary" type="submit">Send on WhatsApp</button>';
  box.append(form);
  open.addEventListener('click', function(){
    form.hidden = !form.hidden;
    open.setAttribute('aria-expanded', String(!form.hidden));
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const d = new FormData(form);
    const msg = 'Product review: ' + box.dataset.name + ' (' + box.dataset.sku + ')\n' +
      'Rating: ' + d.get('rating') + '/5\nName: ' + d.get('name') + '\nCity: ' + (d.get('city') || '-') +
      '\nReview: ' + d.get('text') + '\nI bought this product and agree to my review being shown on hevenx.in.';
    window.open('https://wa.me/919998609761?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
});
