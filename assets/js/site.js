/* news.ufukozdemir.dev: theme, language choice, copy link. */
(function(){
  var root=document.documentElement;
  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var theme=document.getElementById('theme');
  function dark(){return root.dataset.theme? root.dataset.theme==='dark' : matchMedia('(prefers-color-scheme: dark)').matches}
  function paint(){if(!theme)return;var d=dark();theme.textContent=d?'☀':'☾';theme.setAttribute('aria-label',d?'Light theme':'Dark theme')}
  if(theme){paint();theme.addEventListener('click',function(){var n=dark()?'light':'dark';root.dataset.theme=n;store('theme',n);paint()})}
  var lang=document.getElementById('lang');
  if(lang)lang.addEventListener('click',function(){store('lang',lang.dataset.lang)});
  document.querySelectorAll('button.copy').forEach(function(b){
    b.addEventListener('click',function(){
      var label=b.textContent;
      (navigator.clipboard?navigator.clipboard.writeText(b.dataset.url):Promise.reject()).then(function(){
        b.textContent=document.documentElement.lang==='tr'?'Kopyalandı':'Copied';setTimeout(function(){b.textContent=label},1600)
      },function(){prompt('',b.dataset.url)})
    })
  });
})();
