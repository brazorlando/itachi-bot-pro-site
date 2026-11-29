(function(){
  var THEMES=[{id:'noite',nome:'Noite Dourada',bg:'#0B0D12',ac:'#F8B962'},{id:'oceano',nome:'Oceano',bg:'#06121D',ac:'#2EC4F1'},{id:'carmesim',nome:'Carmesim',bg:'#110A0C',ac:'#E63946'}];
  function valid(t){return THEMES.some(function(x){return x.id===t;});}
  function read(){try{var t=localStorage.getItem('itachiTheme');if(valid(t))return t;}catch(e){}return 'noite';}
  function apply(t){
    document.documentElement.setAttribute('data-theme',t);
    var m=document.querySelector('meta[name="theme-color"]');
    var th=THEMES.filter(function(x){return x.id===t;})[0];if(m&&th)m.setAttribute('content',th.bg);
    var b=document.querySelectorAll('.theme-picker button');
    for(var i=0;i<b.length;i++)b[i].setAttribute('aria-pressed',String(b[i].dataset.t===t));
  }
  window.setTheme=function(t){if(!valid(t))t='noite';try{localStorage.setItem('itachiTheme',t);}catch(e){}apply(t);};
  window.cycleTheme=function(){var c=read(),i=THEMES.map(function(x){return x.id;}).indexOf(c);window.setTheme(THEMES[(i+1)%THEMES.length].id);};
  apply(read());
  document.addEventListener('DOMContentLoaded',function(){
    var hosts=document.querySelectorAll('[data-theme-picker]');
    for(var h=0;h<hosts.length;h++){
      var box=document.createElement('div');box.className='theme-picker';box.setAttribute('role','group');box.setAttribute('aria-label','Tema');
      THEMES.forEach(function(x){
        var b=document.createElement('button');b.type='button';b.dataset.t=x.id;
        var d=document.createElement('i');d.style.background='linear-gradient(135deg,'+x.bg+' 50%,'+x.ac+' 50%)';
        b.appendChild(d);b.appendChild(document.createTextNode(x.nome));
        b.addEventListener('click',function(){window.setTheme(x.id);});box.appendChild(b);
      });
      hosts[h].appendChild(box);
    }
    apply(read());
  });
})();
