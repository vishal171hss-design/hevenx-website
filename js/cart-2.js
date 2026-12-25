(function(){
var CAT=[{"sku":"HVX-CD-2000","name":"Electric Cloth Dryer 2000W","price":7399,"slug":"electric-cloth-dryer-2000w","image":"electric-cloth-dryer","out":0},{"sku":"HVX-OM-750","name":"Omelette Maker 750W","price":2999,"slug":"omelette-maker-750w","image":"omelette-maker","out":0},{"sku":"HVX-BCT-X","name":"Baby Changing Table, X-Frame","price":5799,"slug":"baby-changing-table-x-frame","image":"baby-changing-table-x","out":0},{"sku":"HVX-BCT-H","name":"Baby Changing Table & Diaper Station","price":7399,"slug":"baby-changing-table-diaper-station","image":"baby-changing-table-h","out":0},{"sku":"HVX-EVC-7K","name":"EV Portable Charger 7.2kW (Type 2)","price":18999,"slug":"ev-portable-charger-7-2kw","image":"ev-charger-wallmount","out":0},{"sku":"HVX-EVC-22K","name":"EV Wallbox Charger 22kW (Type 2)","price":25999,"slug":"ev-wallbox-charger-22kw","image":"ev-charger-portable","out":0},{"sku":"HVX-IM-12H","name":"Portable Ice Maker 12kg/24h","price":7999,"slug":"portable-ice-maker-12kg","image":"ice-maker","out":0},{"sku":"HVX-DM-1500","name":"Stand Mixer 1500W, 5L","price":6999,"slug":"stand-mixer-1500w","image":"stand-mixer-1500w","out":0},{"sku":"HVX-DM-1900","name":"Stand Mixer 1900W, 6.2L","price":9999,"slug":"stand-mixer-1900w","image":"stand-mixer-2000w","out":0},{"sku":"HVX-FSP-200","name":"Foldable Solar Panel 200W","price":19999,"slug":"foldable-solar-panel-200w","image":"solar-panel","out":0},{"sku":"HVX-FSP-100","name":"Foldable Solar Panel 100W","price":14999,"slug":"foldable-solar-panel-100w","image":"solar-panel","out":0},{"sku":"HVX-CM-1050","name":"Espresso Coffee Maker 1050W, 15 Bar","price":8999,"slug":"espresso-coffee-maker-1050w","image":"coffee-maker","out":0},{"sku":"HVX-BC-BL","name":"Bathroom Storage Cabinet, 3-Layer Wall Mounted","price":3399,"slug":"bathroom-storage-cabinet","image":"bathroom-cabinet","out":0},{"sku":"HVX-SWR-01","name":"Smart Window Cleaning Robot","price":null,"slug":"window-cleaning-robot","image":"window-cleaner-robot","out":0}];
var WA="919998609761", KEY="hvx_cart", mem=null;
function find(s){for(var i=0;i<CAT.length;i++)if(CAT[i].sku===s)return CAT[i];}
function load(){if(mem)return mem;try{mem=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){mem={};}return mem;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mem));}catch(e){}badge();}
function fmt(n){return "₹"+n.toLocaleString("en-IN");}
function count(){var c=load(),n=0;for(var k in c)if(find(k))n+=c[k];return n;}
function badge(){var n=count();[].forEach.call(document.querySelectorAll("[data-cart-count]"),function(b){b.textContent=n;b.classList.toggle("zero",!n);});}
var tt;function toast(msg){var t=document.getElementById("cartToast");if(!t){t=document.createElement("div");t.id="cartToast";t.className="cart-toast";document.body.appendChild(t);}
t.innerHTML=msg+' <a href="/cart">View cart</a>';t.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("show");},3500);}
function add(s,q){var c=load();c[s]=(c[s]||0)+(q||1);save();}
document.addEventListener("click",function(e){var b=e.target.closest("[data-add-cart]");if(!b)return;e.preventDefault();var p=find(b.getAttribute("data-add-cart"));if(!p)return;add(p.sku,1);toast("Added: "+p.name);});
function render(){
  var root=document.getElementById("cartRoot");if(!root)return;
  var c=load(),items=[],sub=0,quote=0;
  CAT.forEach(function(p){if(c[p.sku]>0){items.push(p);if(p.price)sub+=p.price*c[p.sku];else quote++;}});
  if(!items.length){root.innerHTML='<div class="cart-items"><div class="cart-empty"><p>Your cart is empty.</p><p><a class="btn btn-primary" href="/shop">Browse products</a></p></div></div>';return;}
  var rows=items.map(function(p){var q=c[p.sku];return '<div class="cart-row"><a href="/products/'+p.slug+'"><img src="/images/'+p.image+'-sm.webp" width="76" height="76" alt="'+p.name+'" loading="lazy"></a><div><h3><a href="/products/'+p.slug+'">'+p.name+'</a></h3><span class="mono">'+p.sku+'</span><br><span class="qty"><button type="button" data-q="-1" data-s="'+p.sku+'" aria-label="Decrease">−</button><span>'+q+'</span><button type="button" data-q="1" data-s="'+p.sku+'" aria-label="Increase">+</button></span></div><div class="cart-line">'+(p.price?fmt(p.price*q):'Quote')+'<button type="button" class="cart-rm" data-rm="'+p.sku+'">Remove</button></div></div>';}).join("");
  var saved={};try{saved=JSON.parse(localStorage.getItem("hvx_cust"))||{};}catch(e){}
  root.innerHTML='<div class="cart-wrap"><div class="cart-items">'+rows+'</div><div class="cart-side"><h2>Order summary</h2><div class="cart-sum"><span>Subtotal'+(quote?' (priced items)':'')+'</span><strong>'+fmt(sub)+'</strong></div>'+(quote?'<div class="cart-note">'+quote+' item'+(quote>1?'s are':' is')+' price on request. We will quote it on WhatsApp.</div>':'')+'<div class="cart-note">GST and delivery charges are confirmed by our team on WhatsApp before you pay. Nothing is charged on this website.</div>'
  +'<form class="cart-form" id="cartForm" novalidate><label for="cName">Full name</label><input id="cName" autocomplete="name" value="'+(saved.n||"")+'"><label for="cPhone">Mobile number</label><input id="cPhone" type="tel" inputmode="numeric" autocomplete="tel" value="'+(saved.p||"")+'"><label for="cAddr">Delivery address</label><textarea id="cAddr" rows="3" autocomplete="street-address">'+(saved.a||"")+'</textarea><label for="cPin">City and pincode</label><input id="cPin" autocomplete="postal-code" value="'+(saved.c||"")+'"><label for="cNote">Notes (optional)</label><input id="cNote" placeholder="GST invoice, delivery timing, etc."><div class="cart-err" id="cartErr"></div><button class="btn btn-primary" type="submit">Place order on WhatsApp</button></form><p class="cart-note" style="margin-top:12px">This opens WhatsApp with your order ready to send. <button type="button" class="cart-rm" id="cartClear" style="display:inline">Clear cart</button></p></div></div>';
}
document.addEventListener("click",function(e){
  var q=e.target.closest("[data-q]"),r=e.target.closest("[data-rm]");
  if(q){var c=load(),s=q.getAttribute("data-s");c[s]=Math.max(0,(c[s]||0)+(+q.getAttribute("data-q")));if(!c[s])delete c[s];save();render();}
  if(r){delete load()[r.getAttribute("data-rm")];save();render();}
  if(e.target.id==="cartClear"){mem={};save();render();}
});
document.addEventListener("submit",function(e){
  if(e.target.id!=="cartForm")return;e.preventDefault();
  var g=function(i){return document.getElementById(i).value.trim();},err=document.getElementById("cartErr");
  var n=g("cName"),ph=g("cPhone").replace(/\D/g,""),a=g("cAddr"),c2=g("cPin"),nt=g("cNote");
  if(n.length<2||ph.length<10||a.length<8||c2.length<4){err.textContent="Please fill your name, 10-digit mobile number, full address and city with pincode.";err.style.display="block";return;}
  err.style.display="none";
  try{localStorage.setItem("hvx_cust",JSON.stringify({n:n,p:ph,a:a,c:c2}));}catch(x){}
  var c=load(),lines=[],sub=0,i=0;
  CAT.forEach(function(p){var q=c[p.sku];if(q>0){i++;lines.push(i+". "+p.name+" ("+p.sku+") x "+q+" - "+(p.price?fmt(p.price*q):"price on request"));if(p.price)sub+=p.price*q;}});
  var msg="Hi HevenX, I want to place an order:\n\n"+lines.join("\n")+"\n\nSubtotal (priced items): "+fmt(sub)+"\n\nName: "+n+"\nMobile: "+ph+"\nAddress: "+a+"\nCity/Pincode: "+c2+(nt?"\nNotes: "+nt:"")+"\n\nPlease confirm price, delivery and payment details.";
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank");
});
function init(){badge();render();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
