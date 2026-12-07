/* ==========================================================
   НАВИГАЦИЯ СИСТЕМЫ · логика рендеринга
   Данные: data/navigation.json (единственный источник истины)
   Стили: встраиваются здесь, палитра Линиария
   Уровни: 1 — разделы, 2 — блок страницы (БЭМ)
   Принцип P-022: компонент самодостаточен
   ========================================================== */
(function(){
'use strict';

var NAV_DATA=null;
var STYLE_ID='soma-nav-style';

/* ---------- СТИЛИ (палитра Линиария) ---------- */
function injectStyles(){
  if(document.getElementById(STYLE_ID))return;
  var st=document.createElement('style');
  st.id=STYLE_ID;
  st.textContent=
  ':root{--sn-bg:#12100d;--sn-bg2:#171410;--sn-surf:#1e1a15;--sn-gold:#e0a526;--sn-goldhi:#ffd76a;--sn-bronze:#a08c5b;--sn-cream:#e8dcc0;--sn-muted:#9a8f7a;--sn-dim:#6b6257;--sn-line:#3a352c;--sn-verd:#4f8f7b;--sn-serif:Georgia,"Times New Roman",serif;--sn-sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'
  +'.snav{position:sticky;top:0;z-index:100;background:rgba(18,16,13,.96);backdrop-filter:blur(14px);border-bottom:1px solid var(--sn-line);font-family:var(--sn-sans)}'
  +'.snav__top{max-width:1620px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}'
  +'.snav__logo{display:flex;align-items:center;gap:10px;text-decoration:none;flex:none}'
  +'.snav__logo-gly{width:36px;height:36px;border:1px solid var(--sn-gold);border-radius:9px;display:grid;place-items:center;background:radial-gradient(circle at 30% 24%,rgba(224,165,38,.24),transparent 72%);box-shadow:0 0 18px rgba(224,165,38,.18)}'
  +'.snav__logo-gly svg{display:block}'
  +'.snav__logo-tx{display:flex;flex-direction:column;line-height:1.1}'
  +'.snav__logo-tx b{font-family:var(--sn-serif);font-size:15px;letter-spacing:.18em;color:var(--sn-goldhi);font-weight:600}'
  +'.snav__logo-tx small{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--sn-dim)}'
  +'.snav__links{display:flex;gap:2px;align-items:center;flex-wrap:wrap;flex:1}'
  +'.snav__link{padding:7px 12px;font-size:12.5px;color:var(--sn-muted);text-decoration:none;border-radius:7px;transition:.15s;border-bottom:2px solid transparent;white-space:nowrap}'
  +'.snav__link:hover{color:var(--sn-cream);background:rgba(224,165,38,.06)}'
  +'.snav__link--on{color:var(--sn-goldhi);border-bottom-color:var(--sn-gold);background:rgba(224,165,38,.08)}'
  +'.snav__page{max-width:1620px;margin:0 auto;padding:8px 22px 10px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;border-top:1px solid rgba(58,53,44,.6)}'
  +'.snav__page-logo{display:flex;align-items:center;gap:9px}'
  +'.snav__page-mark{width:30px;height:30px;border:1px solid var(--sn-bronze);border-radius:8px;display:grid;place-items:center;font-family:var(--sn-serif);font-size:14px;color:var(--sn-goldhi);background:var(--sn-surf);flex:none}'
  +'.snav__page-name{font-family:var(--sn-serif);font-size:14px;letter-spacing:.06em;color:var(--sn-cream)}'
  +'.snav__page-name small{display:block;font-family:var(--sn-sans);font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--sn-dim);margin-top:1px}'
  +'.snav__page-menu{display:flex;gap:2px;align-items:center;flex-wrap:wrap;margin-left:6px}'
  +'.snav__page-link{padding:5px 10px;font-size:11.5px;color:var(--sn-muted);text-decoration:none;border-radius:6px;border:1px solid transparent;transition:.15s;white-space:nowrap}'
  +'.snav__page-link:hover{color:var(--sn-cream);border-color:var(--sn-line);background:var(--sn-bg2)}'
  +'.snav__page-link--on{color:var(--sn-goldhi);border-color:var(--sn-gold);background:rgba(224,165,38,.1)}'
  +'.snav__err{max-width:1620px;margin:0 auto;padding:8px 22px;font-size:11px;color:#eec978}'
  +'@media(max-width:640px){.snav__top{padding:8px 12px}.snav__page{padding:6px 12px 8px}.snav__logo-tx small{display:none}}';
  document.head.appendChild(st);
}

/* ---------- УТИЛИТЫ ---------- */
function currentFile(){
  var f=window.location.pathname.split('/').pop();
  return (f===''?'index.html':f);
}
function currentView(){
  var m=window.location.search.match(/[?&]view=([^&]+)/);
  return m?decodeURIComponent(m[1]):null;
}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function byOrder(a,b){return (a.order||999)-(b.order||999);}

/* ---------- РЕНДЕР ---------- */
function render(){
  injectStyles();
  var old=document.getElementById('somaNav');
  if(old)old.parentNode.removeChild(old);

  var nav=document.createElement('nav');
  nav.id='somaNav';
  nav.className='snav';

  var file=currentFile();
  var view=currentView();
  var hash=window.location.hash;

  /* Логотип системы — всегда */
  var h='<div class="snav__top">'
    +'<a class="snav__logo" href="index.html">'
    +'<span class="snav__logo-gly"><svg width="20" height="20" viewBox="0 0 26 26" fill="none">'
    +'<path d="M2 8h9v10h13" stroke="#e0a526" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
    +'<path d="M11 8h13" stroke="#8a8578" stroke-width="1.5" stroke-dasharray="3 3"/>'
    +'<path d="M11 5.4 13.6 8 11 10.6 8.4 8Z" fill="#ffd76a"/>'
    +'<circle cx="24" cy="18" r="2.1" fill="#fff8e6"/></svg></span>'
    +'<span class="snav__logo-tx"><b>СОБОРНОЕ ТЕЛО</b><small>онтологическая сеть</small></span>'
    +'</a>';

  if(!NAV_DATA){
    h+='<div class="snav__links"></div></div>'
      +'<div class="snav__err">Навигация не загружена: проверьте data/navigation.json</div>';
    nav.innerHTML=h;
    document.body.insertBefore(nav,document.body.firstChild);
    return;
  }

  var pages=NAV_DATA.pages||[];
  var i,j,p,s,active,cls,cur=null;

  /* Уровень 1: разделы */
  h+='<div class="snav__links">';
  var top=pages.filter(function(x){return x.status==='live'&&x.in_top_menu;}).sort(byOrder);
  for(i=0;i<top.length;i++){
    p=top[i];
    active=(p.file===file);
    if(!active&&p.id==='liniarium'&&file==='liniarium_editor.html')active=true;
    cls=active?'snav__link snav__link--on':'snav__link';
    h+='<a class="'+cls+'" href="'+esc(p.file)+'">'+esc(p.title)+'</a>';
  }
  h+='</div></div>';

  /* Уровень 2: блок страницы */
  for(i=0;i<pages.length;i++){if(pages[i].file===file){cur=pages[i];break;}}
  if(cur){
    h+='<div class="snav__page">'
      +'<div class="snav__page-logo">'
      +'<span class="snav__page-mark">'+esc(cur.mark||cur.title.charAt(0))+'</span>'
      +'<span class="snav__page-name">'+esc(cur.title)+(cur.page_sub?'<small>'+esc(cur.page_sub)+'</small>':'')+'</span>'
      +'</div>';
    if(cur.submenu&&cur.submenu.length){
      h+='<div class="snav__page-menu">';
      for(j=0;j<cur.submenu.length;j++){
        s=cur.submenu[j];
        var on=false;
        var sf=s.href.split('#')[0].split('?')[0];
        if(s.view){
          on=(view===s.view);
        }else if(s.anchor){
          on=(hash===s.anchor);
        }else{
          on=(sf===file&&!hash);
        }
        cls=on?'snav__page-link snav__page-link--on':'snav__page-link';
        h+='<a class="'+cls+'" href="'+esc(s.href)+'">'+esc(s.text)+'</a>';
      }
      h+='</div>';
    }
    h+='</div>';
  }

  nav.innerHTML=h;
  document.body.insertBefore(nav,document.body.firstChild);
}

/* ---------- ЗАГРУЗКА ДАННЫХ ---------- */
function load(){
  injectStyles();
  fetch('data/navigation.json?v='+Date.now())
    .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
    .then(function(json){
      NAV_DATA=json;
      window.SOMANAV={
        data:json,
        page:function(id){
          var ps=json.pages||[];
          for(var i=0;i<ps.length;i++){if(ps[i].id===id)return ps[i];}
          return null;
        },
        current:function(){
          var f=currentFile(),ps=json.pages||[];
          for(var i=0;i<ps.length;i++){if(ps[i].file===f)return ps[i];}
          return null;
        },
        modes:function(id){
          var p=window.SOMANAV.page(id);
          return p&&p.modes?p.modes:[];
        },
        refresh:render
      };
      render();
    })
    .catch(function(e){
      try{console.error('[NAV] не удалось загрузить data/navigation.json',e);}catch(_){}
      render();
    });
}

document.addEventListener('DOMContentLoaded',load);
window.addEventListener('hashchange',render);
window.addEventListener('popstate',render);
window.addEventListener('navrefresh',render);

})();
