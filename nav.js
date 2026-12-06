/* ==========================================================
   НАВИГАЦИЯ СИСТЕМЫ · стиль Линиария · два уровня по БЭМ
   Уровень 1 (Блок .snav): сквозное меню — лого системы + разделы
   Уровень 2 (Блок .snav-page): лого страницы + меню страницы
   Самодостаточен: встраивает собственные стили, не зависит от страницы
   ========================================================== */
(function(){
'use strict';

var STYLE_ID='soma-nav-style';
if(!document.getElementById(STYLE_ID)){
  var st=document.createElement('style');
  st.id=STYLE_ID;
  st.textContent=
  ':root{--sn-bg:#12100d;--sn-bg2:#171410;--sn-surf:#1e1a15;--sn-gold:#e0a526;--sn-goldhi:#ffd76a;--sn-bronze:#a08c5b;--sn-cream:#e8dcc0;--sn-muted:#9a8f7a;--sn-dim:#6b6257;--sn-line:#3a352c;--sn-verd:#4f8f7b;--sn-lapis:#5f8fb4;--sn-serif:Georgia,"Times New Roman",serif;--sn-sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'
  +'.snav{position:sticky;top:0;z-index:100;background:rgba(18,16,13,.96);backdrop-filter:blur(14px);border-bottom:1px solid var(--sn-line);font-family:var(--sn-sans)}'
  +'.snav-top{max-width:1620px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}'
  +'.snav-logo{display:flex;align-items:center;gap:10px;text-decoration:none;flex:none}'
  +'.snav-logo-gly{width:36px;height:36px;border:1px solid var(--sn-gold);border-radius:9px;display:grid;place-items:center;background:radial-gradient(circle at 30% 24%,rgba(224,165,38,.24),transparent 72%);box-shadow:0 0 18px rgba(224,165,38,.18)}'
  +'.snav-logo-gly svg{display:block}'
  +'.snav-logo-tx{display:flex;flex-direction:column;line-height:1.1}'
  +'.snav-logo-tx b{font-family:var(--sn-serif);font-size:15px;letter-spacing:.18em;color:var(--sn-goldhi);font-weight:600}'
  +'.snav-logo-tx small{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--sn-dim)}'
  +'.snav-links{display:flex;gap:2px;align-items:center;flex-wrap:wrap;flex:1}'
  +'.snav-link{padding:7px 12px;font-size:12.5px;color:var(--sn-muted);text-decoration:none;border-radius:7px;transition:.15s;border-bottom:2px solid transparent;white-space:nowrap}'
  +'.snav-link:hover{color:var(--sn-cream);background:rgba(224,165,38,.06)}'
  +'.snav-link.on{color:var(--sn-goldhi);border-bottom-color:var(--sn-gold);background:rgba(224,165,38,.08)}'
  +'.snav-page{max-width:1620px;margin:0 auto;padding:8px 22px 10px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;border-top:1px solid rgba(58,53,44,.6)}'
  +'.snav-page-logo{display:flex;align-items:center;gap:9px}'
  +'.snav-page-mark{width:30px;height:30px;border:1px solid var(--sn-bronze);border-radius:8px;display:grid;place-items:center;font-family:var(--sn-serif);font-size:13px;color:var(--sn-goldhi);background:var(--sn-surf);flex:none}'
  +'.snav-page-name{font-family:var(--sn-serif);font-size:14px;letter-spacing:.06em;color:var(--sn-cream)}'
  +'.snav-page-name small{display:block;font-family:var(--sn-sans);font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--sn-dim);margin-top:1px}'
  +'.snav-page-menu{display:flex;gap:2px;align-items:center;flex-wrap:wrap;margin-left:6px}'
  +'.snav-page-link{padding:5px 10px;font-size:11.5px;color:var(--sn-muted);text-decoration:none;border-radius:6px;border:1px solid transparent;transition:.15s;white-space:nowrap}'
  +'.snav-page-link:hover{color:var(--sn-cream);border-color:var(--sn-line);background:var(--sn-bg2)}'
  +'.snav-page-link.on{color:var(--sn-goldhi);border-color:var(--sn-gold);background:rgba(224,165,38,.1)}'
  +'.snav-spacer{flex:1}'
  +'@media(max-width:640px){.snav-top{padding:8px 12px}.snav-page{padding:6px 12px 8px}.snav-logo-tx small{display:none}}';
  document.head.appendChild(st);
}

/* ---------- РЕЕСТР СТРАНИЦ ---------- */
var PAGES=[
  {id:'sota',file:'index.html',title:'Сота Маамада',status:'live',
   pageSub:'матрица 12×12',
   sub:[
     {href:'index.html#sota',text:'Анатомия'},
     {href:'index.html#mirror',text:'Зеркало 144'},
     {href:'index.html#call',text:'Призыв'},
     {href:'index.html#cal',text:'Калибровщик'}
   ]},
  {id:'kartoteka',file:'registry.html',title:'Онтокартотека',status:'live',
   pageSub:'ядро 472 карты',
   sub:[
     {href:'registry.html?view=tree',text:'Древо',view:'tree'},
     {href:'registry.html?view=cards',text:'Картотека',view:'cards'},
     {href:'registry.html?view=table',text:'Реестр',view:'table'},
     {href:'registry.html?view=types',text:'По типам',view:'types'}
   ]},
  {id:'capture',file:'quick-capture.html',title:'Быстрый захват',status:'live',pageSub:'инсайты',sub:[]},
  {id:'inbox',file:'inbox.html',title:'Inbox',status:'live',pageSub:'омниканальная лента',sub:[]},
  {id:'timeline',file:'timeline.html',title:'Таймлайн',status:'live',pageSub:'события',sub:[]},
  {id:'tasks',file:'tasks.html',title:'Задачи',status:'live',pageSub:'канбан',sub:[]},
  {id:'filter',file:'filter.html',title:'Архонт-фильтр',status:'live',pageSub:'v3.7.1',sub:[]},
  {id:'projects',file:'projects.html',title:'Проекты',status:'live',pageSub:'15 проектов',sub:[]},
  {id:'exodus',file:'russian-exodus.html',title:'Русский исход',status:'live',pageSub:'протокол руисх',sub:[]},
  {id:'liniarium',file:'liniarium.html',title:'Линиарий',status:'live',
   pageSub:'карта культурных кодов',
   sub:[
     {href:'liniarium.html',text:'Карта'},
     {href:'liniarium_editor.html',text:'Редактор узлов'}
   ]},
  {id:'liniarium_editor',file:'liniarium_editor.html',title:'Линиарий',status:'live',
   pageSub:'редактор узлов',
   sub:[
     {href:'liniarium.html',text:'Карта'},
     {href:'liniarium_editor.html',text:'Редактор узлов'}
   ]}
];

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

/* ---------- РЕНДЕР ---------- */
function render(){
  var file=currentFile();
  var view=currentView();
  var hash=window.location.hash;
  var old=document.getElementById('somaNav');
  if(old)old.parentNode.removeChild(old);

  var nav=document.createElement('nav');
  nav.id='somaNav';
  nav.className='snav';

  /* Уровень 1: сквозное меню */
  var h='<div class="snav-top">'
    +'<a class="snav-logo" href="index.html">'
    +'<span class="snav-logo-gly"><svg width="20" height="20" viewBox="0 0 26 26" fill="none">'
    +'<path d="M2 8h9v10h13" stroke="#e0a526" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
    +'<path d="M11 8h13" stroke="#8a8578" stroke-width="1.5" stroke-dasharray="3 3"/>'
    +'<path d="M11 5.4 13.6 8 11 10.6 8.4 8Z" fill="#ffd76a"/>'
    +'<circle cx="24" cy="18" r="2.1" fill="#fff8e6"/></svg></span>'
    +'<span class="snav-logo-tx"><b>СОБОРНОЕ ТЕЛО</b><small>онтологическая сеть</small></span>'
    +'</a>'
    +'<div class="snav-links">';

  var i,j,p,s,active,cls;
  for(i=0;i<PAGES.length;i++){
    p=PAGES[i];
    if(p.status!=='live')continue;
    if(p.id==='liniarium_editor')continue;
    active=(p.file===file)||(p.id==='liniarium'&&file==='liniarium_editor.html');
    cls=active?'snav-link on':'snav-link';
    h+='<a class="'+cls+'" href="'+p.file+'">'+esc(p.title)+'</a>';
  }
  h+='</div></div>';

  /* Уровень 2: блок страницы (БЭМ) */
  var cur=null;
  for(i=0;i<PAGES.length;i++){if(PAGES[i].file===file){cur=PAGES[i];break;}}
  if(cur){
    h+='<div class="snav-page">'
      +'<div class="snav-page-logo">'
      +'<span class="snav-page-mark">'+esc(cur.title.charAt(0))+'</span>'
      +'<span class="snav-page-name">'+esc(cur.title)+'<small>'+esc(cur.pageSub||'')+'</small></span>'
      +'</div>';
    if(cur.sub&&cur.sub.length>0){
      h+='<div class="snav-page-menu">';
      for(j=0;j<cur.sub.length;j++){
        s=cur.sub[j];
        var subActive=false;
        if(s.view){subActive=(view===s.view)||(!view&&s.view==='tree');}
        else{
          var sh=s.href.indexOf('#')!==-1?s.href.substring(s.href.indexOf('#')):'';
          var sf=s.href.split('#')[0].split('?')[0];
          subActive=(hash&&sh&&hash===sh)||(!hash&&sf===file&&j===0)||(sf===file&&!sh&&j===0);
          if(file==='liniarium.html'||file==='liniarium_editor.html'){
            subActive=(sf===file);
          }
        }
        cls=subActive?'snav-page-link on':'snav-page-link';
        h+='<a class="'+cls+'" href="'+s.href+'">'+esc(s.text)+'</a>';
      }
      h+='</div>';
    }
    h+='</div>';
  }

  nav.innerHTML=h;
  document.body.insertBefore(nav,document.body.firstChild);
}

document.addEventListener('DOMContentLoaded',render);
window.addEventListener('hashchange',render);
window.addEventListener('popstate',render);
window.addEventListener('navrefresh',render);

})();
