(function(){
var c=window.LANDING||{},$=function(s,r){return(r||document).querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
$$("[data-price]").forEach(function(e){if(c.price)e.textContent=c.price});$$("[data-old]").forEach(function(e){if(c.oldPrice)e.textContent=c.oldPrice;else e.remove()});$$("[data-note]").forEach(function(e){if(c.priceNote)e.textContent=c.priceNote;else e.remove()});
$$(".buy").forEach(function(b){
 if(c.purchaseUrl){b.href=c.purchaseUrl;b.target="_blank";b.rel="noopener";return}
 b.addEventListener("click",function(e){e.preventDefault();$$(".soft").forEach(function(s){s.classList.add("on")})})
});
function el(t,cl,tx){var e=document.createElement(t);if(cl)e.className=cl;if(tx)e.textContent=tx;return e}
function banners(list,grid,box,btn){if(!list||!list.length)return;var g=$(grid);list.forEach(function(b){
 var d=el(b.url?"a":"div","ban"+(b.image||b.cover?" img":""));if(b.url){d.href=b.url;d.target="_blank";d.rel="noopener"+(b.tag?" sponsored":"")}
 var im=b.image||b.cover;if(im){var i=el("img");i.src=im;i.alt="";i.loading="lazy";d.appendChild(i)}else if(b.icon){d.appendChild(el("div","bico",b.icon))}
 var x=el("div","btx");if(b.tag)x.appendChild(el("small","btag",b.tag));x.appendChild(el("h3","",b.title||""));if(b.description)x.appendChild(el("p","",b.description));
 x.appendChild(el("span","bgo",b.url?(b.button||btn):"Скоро"));d.appendChild(x);g.appendChild(d)});$(box).hidden=false}
banners(c.books,"#books-grid","#books","Подробнее");banners(c.ads,"#ads-grid","#ads","Перейти");
var bar=$(".bar"),h=$(".hero-cta"),f=$("#final");
if("IntersectionObserver"in window){var hid=false,fin=false;function upd(){bar.classList.toggle("on",hid&&!fin)}
new IntersectionObserver(function(e){hid=!e[0].isIntersecting;upd()}).observe(h);
new IntersectionObserver(function(e){fin=e[0].isIntersecting;upd()}).observe(f);
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}})},{threshold:.1});
$$(".rv").forEach(function(e){o.observe(e)})}else{bar.classList.add("on");$$(".rv").forEach(function(e){e.classList.add("in")})}
})();
