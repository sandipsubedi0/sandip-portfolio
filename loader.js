(function(){
  var loader=document.getElementById('site-loader');
  if(!loader)return;

  var started=Date.now();
  var finished=false;
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var minimumDuration=reduced?300:950;

  function finish(){
    if(finished)return;
    finished=true;

    window.setTimeout(function(){
      loader.classList.add('is-leaving');
      loader.setAttribute('aria-hidden','true');
      document.body.removeAttribute('aria-busy');

      window.setTimeout(function(){
        if(loader.parentNode)loader.parentNode.removeChild(loader);
      },reduced?0:650);
    },Math.max(0,minimumDuration-(Date.now()-started)));
  }

  window.addEventListener('load',finish,{once:true});
  window.setTimeout(finish,5000);
})();
