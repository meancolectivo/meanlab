/* Código compartido por todas las páginas de MEAN lab */
(function(){

  /* menú móvil y aparición de elementos al hacer scroll (.rv) */
  var nav=document.getElementById('nav'),tg=document.getElementById('navtoggle');
  tg.addEventListener('click',function(){
    var o=nav.classList.toggle('open');
    tg.setAttribute('aria-expanded',o);
    tg.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');
  });
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el,i){
    el.style.transitionDelay=(i%3)*90+'ms';io.observe(el);});

  /* video (reel) — solo actúa en páginas con #reel */
  var reel=document.getElementById('reel'),play=document.getElementById('play');
  if(reel){
    if(!reel.dataset.embed)play.setAttribute('title','Video pendiente de publicar');
    play.addEventListener('click',function(){
      var src=reel.dataset.embed;if(!src)return;
      var f=document.createElement('iframe');
      f.src=src+(src.indexOf('?')>-1?'&':'?')+'autoplay=1';
      f.allow='autoplay; fullscreen; picture-in-picture';
      f.setAttribute('title','Video MEAN lab');
      reel.innerHTML='';reel.appendChild(f);
    });
  }

})();
