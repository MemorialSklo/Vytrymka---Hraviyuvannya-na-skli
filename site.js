(function(){
  // Налаштування аналітики. Замініть заглушки на свої ідентифікатори.
  var CFG={
    GA_ID:'G-XXXXXXXXXX',     // Google Analytics 4: Measurement ID
    ADS_ID:'AW-XXXXXXXXX',    // Google Ads: ID конверсій (необов'язково)
    ADS_LEAD:'',              // Google Ads: мітка конверсії для заявок і дзвінків (необов'язково)
    KEY:'vt_cookie_consent'
  };
  var d=document,w=window,loaded=false;
  var script=d.currentScript;
  var PRIV=(script&&script.getAttribute('data-privacy'))||'privacy.html';
  w.dataLayer=w.dataLayer||[];
  function gtag(){w.dataLayer.push(arguments);}
  function real(id){return !!id&&id.indexOf('XXXX')===-1;}
  function get(){try{return localStorage.getItem(CFG.KEY);}catch(e){return null;}}
  function set(v){try{localStorage.setItem(CFG.KEY,v);}catch(e){}}
  function load(){
    if(loaded)return;
    var id=real(CFG.GA_ID)?CFG.GA_ID:(real(CFG.ADS_ID)?CFG.ADS_ID:null);
    if(!id)return;
    loaded=true;
    var s=d.createElement('script');s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
    d.head.appendChild(s);
    gtag('js',new Date());
    if(real(CFG.GA_ID))gtag('config',CFG.GA_ID,{anonymize_ip:true});
    if(real(CFG.ADS_ID))gtag('config',CFG.ADS_ID);
  }
  w.vtTrack=function(name,p){
    if(!loaded||get()!=='granted')return;
    gtag('event',name,p||{});
    if(real(CFG.ADS_ID)&&CFG.ADS_LEAD&&(name==='generate_lead'||name==='phone_click')){
      gtag('event','conversion',{send_to:CFG.ADS_ID+'/'+CFG.ADS_LEAD});
    }
  };
  function close(){var b=d.getElementById('vt-cookie');if(b)b.remove();}
  function choose(v){
    var was=get();
    set(v);
    if(v==='granted'){load();}
    else if(was==='granted'&&real(CFG.GA_ID)){w['ga-disable-'+CFG.GA_ID]=true;}
    close();
  }
  function banner(){
    if(d.getElementById('vt-cookie'))return;
    var b=d.createElement('div');
    b.id='vt-cookie';b.className='cookie';
    b.setAttribute('role','dialog');b.setAttribute('aria-label','Налаштування cookie');
    b.innerHTML='<p>Ми використовуємо cookie для аналітики, щоб розуміти, які розділи сайту корисні. Без вашої згоди аналітика не вмикається. Докладніше в <a href="'+PRIV+'">політиці конфіденційності</a>.</p><div class="row"><button type="button" class="ok">Прийняти</button><button type="button" class="no">Відхилити</button></div>';
    b.querySelector('.ok').addEventListener('click',function(){choose('granted');});
    b.querySelector('.no').addEventListener('click',function(){choose('denied');});
    d.body.appendChild(b);
  }
  var st=get();
  if(st==='granted')load();else if(!st)banner();
  d.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-cookie-open]');
    if(t){e.preventDefault();banner();}
  });
  var mb=d.getElementById('menuBtn'),nav=d.getElementById('nav');
  if(mb&&nav){
    function toggle(open){nav.classList.toggle('open',open);mb.setAttribute('aria-expanded',open?'true':'false');mb.setAttribute('aria-label',open?'Закрити меню':'Відкрити меню');}
    mb.addEventListener('click',function(){toggle(!nav.classList.contains('open'));});
    nav.addEventListener('click',function(e){if(e.target.closest('a'))toggle(false);});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false);});
  }
})();
