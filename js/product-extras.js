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

  // Reviews
  const box = document.getElementById('reviews');
  if(!box) return;
  const API = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(window.HEVENX_REVIEWS_URL || '') ? window.HEVENX_REVIEWS_URL : '';
  let list = ((window.HEVENX_REVIEWS || {})[box.dataset.sku] || []).slice();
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
  const sum = el('p', 'rv-sum');
  const form = el('form', 'rv-form');
  const done = el('p', 'rv-done');
  done.setAttribute('role', 'status');
  const items = el('div', 'rv-list');
  box.append(head, sum, form, done, items);

  const draw = function(){
    items.textContent = '';
    if(!list.length){
      sum.textContent = 'No reviews yet. Bought this product? Be the first to share your experience.';
      return;
    }
    const avg = list.reduce(function(s, r){ return s + r.rating; }, 0) / list.length;
    sum.textContent = avg.toFixed(1) + ' out of 5 (' + list.length + (list.length === 1 ? ' review)' : ' reviews)');
    list.forEach(function(r){
      const c = el('article', 'rv-item');
      const s = el('div', 'rv-stars', stars(r.rating));
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', r.rating + ' out of 5 stars');
      c.append(s, el('p', '', r.text), el('small', '', [r.name, r.date].filter(Boolean).join(', ')));
      items.append(c);
    });
  };
  draw();
  if(API){
    fetch(API + '?sku=' + encodeURIComponent(box.dataset.sku)).then(function(r){ return r.json(); }).then(function(d){
      if(!Array.isArray(d.reviews)) return;
      list = d.reviews.filter(function(r){ return r.rating >= 1 && r.rating <= 5; }).concat(list);
      draw();
    }).catch(function(){});
  }

  form.hidden = true;
  form.innerHTML =
    '<fieldset><legend>Your rating</legend><div class="rv-rate">' +
    [5,4,3,2,1].map(function(n){
      return '<input type="radio" name="rating" id="rv' + n + '" value="' + n + '" required><label for="rv' + n + '" title="' + n + ' out of 5"><span class="rv-sr">' + n + ' stars</span>★</label>';
    }).join('') + '</div></fieldset>' +
    '<label class="rv-wide">Name<input name="name" required maxlength="60" autocomplete="name"></label>' +
    '<label class="rv-wide">Review<textarea name="text" rows="3" required minlength="5" maxlength="800"></textarea></label>' +
    '<input class="rv-sr" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<label class="rv-wide rv-ok"><input type="checkbox" name="ok" required> I bought this product, and HevenX may show my review with my name.</label>' +
    '<button class="btn btn-primary" type="submit"></button>';
  const send = form.querySelector('button');
  const label = API ? 'Post review' : 'Send on WhatsApp';
  send.textContent = label;
  const show = function(yes){
    form.hidden = !yes;
    open.setAttribute('aria-expanded', String(yes));
  };
  open.addEventListener('click', function(){ done.textContent = ''; show(form.hidden); });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const d = new FormData(form);
    if(!API){
      const msg = 'Product review: ' + box.dataset.name + ' (' + box.dataset.sku + ')\n' +
        'Rating: ' + d.get('rating') + '/5\nName: ' + d.get('name') +
        '\nReview: ' + d.get('text') + '\nI bought this product and agree to my review being shown on hevenx.in.';
      window.open('https://wa.me/919998609761?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      return;
    }
    send.disabled = true;
    send.textContent = 'Posting...';
    done.textContent = '';
    fetch(API, { method: 'POST', body: JSON.stringify({
      sku: box.dataset.sku, rating: Number(d.get('rating')), name: d.get('name'), text: d.get('text'), website: d.get('website')
    }) }).then(function(r){ return r.json(); }).then(function(r){
      if(!r.ok) throw new Error(r.error || '');
      list.unshift(r.review);
      draw();
      form.reset();
      show(false);
      done.classList.remove('err');
      done.textContent = 'Thank you. Your review is now on this page.';
    }).catch(function(err){
      done.classList.add('err');
      const known = { link: 'Please remove links from your review and try again.', busy: 'Too many reviews right now. Please try again later.' };
      done.textContent = known[err.message] || 'Your review could not be posted. Please try again.';
    }).finally(function(){
      send.disabled = false;
      send.textContent = label;
    });
  });
});
