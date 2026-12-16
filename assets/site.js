(function(){
  var nav=document.getElementById('nav');
  var onS=function(){nav.classList.toggle('solid',window.scrollY>40)};onS();addEventListener('scroll',onS,{passive:true});
  document.getElementById('yr').textContent=new Date().getFullYear();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  // language toggle (EN <-> SW)
  var els=document.querySelectorAll('[data-sw],[data-sw-html]');
  els.forEach(function(el){el.dataset.en=el.innerHTML});
  var btn=document.getElementById('lang');
  function set(l){
    els.forEach(function(el){
      if(l==='sw'){el.innerHTML=el.dataset.swHtml||el.dataset.sw}else{el.innerHTML=el.dataset.en}
    });
    document.documentElement.lang=l==='sw'?'sw':'en';btn.textContent=l==='sw'?'EN':'SW';
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  var cur='en';try{cur=localStorage.getItem('lang')||'en'}catch(e){}
  if(cur==='sw')set('sw');
  btn.addEventListener('click',function(){cur=cur==='sw'?'en':'sw';set(cur)});
})();
