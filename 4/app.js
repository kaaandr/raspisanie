
(function(){
const DAYS=[['mon','Понедельник','Пн'],['tue','Вторник','Вт'],['wed','Среда','Ср'],['thu','Четверг','Чт'],['fri','Пятница','Пт'],['sat','Суббота','Сб'],['sun','Воскресенье','Вс']];
const TYPES0={
  lesson:{label:'Урок',bg:'#DCE7F6',fg:'#0D2850',bd:'#A9C0E0',style:'solid',weight:700,stripes:false,dur:40},
  extra:{label:'Допзанятие',bg:'#CDEBDF',fg:'#083B2D',bd:'#8CC7B1',style:'solid',weight:700,stripes:false,dur:40},
  meal:{label:'Приём пищи',bg:'#F5E9D8',fg:'#583F22',bd:'#D9BF98',style:'solid',weight:700,stripes:false,dur:20},
  road:{label:'Дорога',bg:'#ECECE7',fg:'#2F2F2A',bd:'#CFCFC8',style:'solid',weight:600,stripes:true,dur:20},
  hw:{label:'Домашнее задание',bg:'#EEE7FB',fg:'#28185E',bd:'#8B74CF',style:'dashed',weight:700,stripes:false,dur:120},
  self:{label:'Самостоятельная подготовка',bg:'#DCD0F7',fg:'#24145A',bd:'#9F88DD',style:'solid',weight:700,stripes:false,dur:60},
  sport:{label:'Спорт',bg:'#E2E5B5',fg:'#3A3D0E',bd:'#B8BD6E',style:'solid',weight:700,stripes:false,dur:90},
  other:{label:'Прочее',bg:'#F1EFE9',fg:'#33322D',bd:'#CFCBC0',style:'solid',weight:600,stripes:false,dur:30}
};
const TORDER=['lesson','extra','meal','road','hw','self','sport','other'];
const KEY='school-week-4';
const TRAY=[['lesson','Урок'],['extra','Кружок'],['meal','Обед'],['road','Дорога в лицей'],['road','Дорога домой'],['hw','Домашнее задание'],['self','Самоподготовка'],['sport','Секция'],['other','Репетитор']];
const BAG='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"></path><path d="M9 5V4a3 3 0 0 1 6 0v1"></path><path d="M8 14h8v3"></path></svg>';
const ICO_DUP='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h8"></path></svg>';
const ICO_DEL='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>';

let uid=Date.now()%100000;
const nid=()=> 'b'+(uid++).toString(36)+Math.random().toString(36).slice(2,5);

function preset(name){
  const days=DAYS.map((d,i)=>({id:d[0],on:i<5}));
  const blocks=[];
  const add=(day,s,e,type,title,room,paid)=>blocks.push({id:nid(),day,start:s,end:e,type,title,room:room||'',paid:!!paid,note:'',bg:null,fg:null});
  let title='Неделя ученика', sub='2026/27 учебный год';
  const schedules = {
    '4.3': [
      ["mon",540,580,"lesson","«Разговоры о важном»","",false],
      ["tue",540,580,"lesson","Русский язык","",false],
      ["wed",540,580,"lesson","Математика","",false],
      ["thu",540,580,"lesson","Математика","",false],
      ["fri",540,580,"lesson","Музыка","",false],
      ["mon",595,635,"lesson","Математика","",false],
      ["tue",595,635,"lesson","Математика","",false],
      ["wed",595,635,"lesson","Русский язык","",false],
      ["thu",595,635,"lesson","Русский язык","",false],
      ["fri",595,635,"lesson","Русский язык","",false],
      ["mon",655,695,"lesson","Русский язык","",false],
      ["tue",655,695,"lesson","Окружающий мир","",false],
      ["wed",655,695,"lesson","Английский язык","",false],
      ["thu",655,695,"lesson","Литература","",false],
      ["fri",655,695,"lesson","Окружающий мир","",false],
      ["mon",715,755,"lesson","Литература","",false],
      ["tue",715,755,"lesson","Физкультура (Бассейн)","",false],
      ["wed",715,755,"lesson","Физкультура","",false],
      ["thu",715,755,"lesson","Труд","",false],
      ["fri",715,755,"lesson","Литература","",false],
      ["mon",775,815,"lesson","ОРКСЭ","",false],
      ["tue",775,815,"lesson","ИЗО","",false],
      ["wed",775,815,"lesson","Литература","",false],
      ["thu",775,815,"lesson","Английский язык","",false],
      ["fri",775,815,"extra","Логика и алгоритмика","",false],
      ["mon",830,870,"extra","Орлята","",false],
      ["tue",830,870,"extra","Орлята","",false],
      ["wed",830,870,"extra","Функциональная грамотность","",false],
      ["thu",830,870,"extra","Занимательная математика","",true],
      ["fri",830,870,"extra","Речевой навигатор","",true],
      ["fri",880,920,"extra","Занимательная информатика","",false]
    ],
    '9.4': [
      ["wed",500,530,"lesson","ИИ и ИБ","",false],
      ["mon",540,580,"lesson","Разговоры о важном","",false],
      ["tue",540,580,"lesson","Алгебра","",false],
      ["wed",540,580,"lesson","Физическая культура","",false],
      ["thu",540,580,"lesson","Иностранный язык (англ)","",false],
      ["fri",540,580,"lesson","Биология","",false],
      ["mon",595,635,"lesson","Физическая культура","",false],
      ["tue",595,635,"lesson","Вероятность и статистика","",false],
      ["wed",595,635,"lesson","Иностранный язык (англ)","",false],
      ["thu",595,635,"lesson","Русский язык","",false],
      ["fri",595,635,"lesson","История","",false],
      ["mon",655,695,"lesson","Алгебра","",false],
      ["tue",655,695,"lesson","Иностранный язык (англ)","",false],
      ["wed",655,695,"lesson","Физика","",false],
      ["thu",655,695,"lesson","Алгебра","",false],
      ["fri",655,695,"lesson","Литература","",false],
      ["mon",715,755,"lesson","Геометрия","",false],
      ["tue",715,755,"lesson","Геометрия","",false],
      ["wed",715,755,"lesson","География","",false],
      ["thu",715,755,"lesson","Химия","",false],
      ["fri",715,755,"lesson","Обществознание","",false],
      ["mon",775,815,"lesson","Химия","",false],
      ["tue",775,815,"lesson","Информатика","",false],
      ["wed",775,815,"lesson","Русский язык","",false],
      ["thu",775,815,"lesson","ОБЗР","",false],
      ["fri",775,815,"lesson","Физика","",false],
      ["mon",830,870,"lesson","Литература","",false],
      ["tue",830,870,"lesson","Физика","",false],
      ["wed",830,870,"lesson","Литература","",false],
      ["thu",830,870,"lesson","География","",false],
      ["fri",830,870,"lesson","Труд (технология)","",false],
      ["mon",880,920,"lesson","Информатика","",false],
      ["tue",880,920,"lesson","Биология","",false],
      ["wed",880,920,"lesson","История","",false],
      ["fri",880,920,"lesson","Русский язык","",false],
      ["thu",880,920,"lesson","Россия - мои горизонты","",false]
    ]
  };
  if (schedules[name]) {
    sub='Класс '+name+' · 2026/27 учебный год';
    schedules[name].forEach(event=>add(...event));
    for (const [day] of DAYS.slice(0,5)) {
      const school = blocks.filter(block=>block.day===day);
      const first = Math.min(...school.map(block=>block.start));
      const last = Math.max(...school.map(block=>block.end));
      if (name==='4.3') add(day,635,655,'meal','Завтрак');
      add(day,815,830,'meal','Обед');
      add(day,first-25,first-5,'road','Дорога в лицей');
      add(day,last,last+20,'road','Дорога домой');
    }
  }
  return {v:1,title,sub,font:'Manrope',from:name==='9.4'?7:8,to:21,days,types:JSON.parse(JSON.stringify(TYPES0)),blocks};
}

/* ---------- state ---------- */
let S=null, hist=[], fut=[], selId=null, tipHidden=false;
function load(){try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);if(o&&o.blocks&&o.days)return o;}}catch(e){}return null}
let askedPersist=false;
function persist(){if(!askedPersist){askedPersist=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(_){}}
  try{localStorage.setItem(KEY+'-edited',String(Date.now()))}catch(_){}
  try{localStorage.setItem(KEY,JSON.stringify(S));$('saved').textContent='Сохранено в этом браузере';}catch(e){$('saved').textContent='Браузер не даёт сохранять — используйте «Сохранить в файл»';}}
const HEX=/^#[0-9a-fA-F]{6}$/, FONTS=['Manrope','PT Sans','Nunito','Golos Text'], DAYIDS=DAYS.map(d=>d[0]);
const str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const int=(v,lo,hi,d)=>{v=Math.round(Number(v));if(!Number.isFinite(v))v=d;return Math.min(hi,Math.max(lo,v))};
function fix(o){
  if(!o||typeof o!=='object'||!Array.isArray(o.blocks)||!Array.isArray(o.days))throw new Error('bad');
  const r={v:1,title:str(o.title,120)||'Неделя ученика',sub:str(o.sub,200),font:FONTS.includes(o.font)?o.font:'Manrope'};
  r.from=int(o.from,5,22,8); r.to=int(o.to,r.from+1,23,Math.max(21,r.from+1));
  r.types={};
  for(const k of TORDER){const t0=TYPES0[k],t=(o.types&&typeof o.types[k]==='object'&&o.types[k])||{};
    r.types[k]={label:str(t.label,40)||t0.label,bg:HEX.test(t.bg)?t.bg:t0.bg,fg:HEX.test(t.fg)?t.fg:t0.fg,bd:HEX.test(t.bd)?t.bd:t0.bd,
      style:['solid','dashed','dotted'].includes(t.style)?t.style:t0.style,weight:[500,600,700,800].includes(+t.weight)?+t.weight:t0.weight,
      stripes:typeof t.stripes==='boolean'?t.stripes:t0.stripes,dur:int(t.dur,5,600,t0.dur)};}
  r.days=DAYS.map(d=>{const x=o.days.find(y=>y&&y.id===d[0]);return {id:d[0],on:x?!!x.on:false}});
  r.blocks=o.blocks.slice(0,1500).filter(b=>b&&DAYIDS.includes(b.day)).map(b=>{
    const st=int(b.start,0,1435,540), en=int(b.end,st+5,1440,st+40);
    return {id:/^[a-z0-9]{1,24}$/i.test(b.id)?b.id:nid(),day:b.day,start:st,end:en,type:TORDER.includes(b.type)?b.type:'other',
      title:str(b.title,120),room:str(b.room,20),paid:!!b.paid,note:str(b.note,300),bg:HEX.test(b.bg)?b.bg:null,fg:HEX.test(b.fg)?b.fg:null};});
  return r;
}
function snap(){hist.push(JSON.stringify(S));if(hist.length>80)hist.shift();fut=[];}
function commit(fn,skipRender){snap();fn();persist();if(!skipRender)render();}
function undo(){if(!hist.length)return;fut.push(JSON.stringify(S));S=JSON.parse(hist.pop());persist();render();syncEditor();}
function redo(){if(!fut.length)return;hist.push(JSON.stringify(S));S=JSON.parse(fut.pop());persist();render();syncEditor();}

const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
const pad=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const parseT=v=>{const m=/^(\d{1,2}):(\d{2})/.exec(v||'');return m?(+m[1])*60+(+m[2]):null};
const r5=m=>Math.round(m/5)*5;
const blk=id=>S.blocks.find(b=>b.id===id);
const dayName=id=>(DAYS.find(d=>d[0]===id)||[])[1];
const short=id=>(DAYS.find(d=>d[0]===id)||[])[2];
const ppm=()=>1.15;

function styleOf(b,t){
  const bg=b.bg||t.bg, fg=b.fg||t.fg;
  let s='background-color:'+bg+';color:'+fg+';border-style:'+t.style+';border-color:'+t.bd+';font-weight:'+t.weight+';';
  if(t.stripes)s+='background-image:repeating-linear-gradient(135deg,transparent 0 6px,rgba(0,0,0,.06) 6px 12px);';
  return s;
}
function inner(b,t,h,forPrint){
  const time=fmt(b.start)+'–'+fmt(b.end);
  const rub=b.paid?'<span class="rub">₽</span>':'';
  const showCab=(b.type==='lesson'||b.type==='extra');
  const cab=showCab?(b.room?'<span class="cab">каб. '+esc(b.room)+'</span>':'<span class="cab">каб.<i></i></span>'):'';
  if(h<34){
    return '<div class="bc"><div class="bt">'+esc(b.title||t.label)+rub+'</div><div class="bm">'+time+(b.room?' · каб. '+esc(b.room):'')+'</div></div>';
  }
  const lines=Math.floor((h-8)/14);
  const wrap=lines>=3?' bwrap':'';
  let html='<div class="bc"><div class="bt'+wrap+'">'+esc(b.title||t.label)+rub+'</div><div class="bm">'+time+cab+'</div>';
  if(b.note&&h>=48)html+='<div class="bn">'+BAG+'<span>'+esc(b.note)+'</span></div>';
  return html+'</div>';
}

/* ---------- render ---------- */
function render(){
  document.documentElement.style.setProperty('--f-body',"'"+S.font+"',system-ui,sans-serif");
  if(document.activeElement!==$('title'))$('title').textContent=S.title;
  if(document.activeElement!==$('subtitle'))$('subtitle').textContent=S.sub;
  // legend
  const used=TORDER.filter(k=>S.blocks.some(b=>b.type===k&&S.days.find(d=>d.id===b.day&&d.on)));
  let lg=used.map(k=>{const t=S.types[k];return '<span><i class="sw" style="background:'+t.bg+';border-color:'+t.bd+';border-style:'+t.style+'"></i>'+esc(t.label)+'</span>'}).join('');
  if(S.blocks.some(b=>b.paid))lg+='<span><span class="rub" style="margin:0">₽</span>Платное</span>';
  $('legend').innerHTML=lg;
  // board
  const vis=S.days.filter(d=>d.on), hidden=S.days.filter(d=>!d.on);
  const from=S.from*60, to=S.to*60, H=(to-from)*ppm();
  const board=$('board');
  board.style.gridTemplateColumns='52px repeat('+vis.length+',minmax(150px,1fr))'+(hidden.length?' auto':'');
  let h='<div style="grid-row:1;grid-column:1"></div>';
  vis.forEach((d,i)=>{h+='<div class="dhead" style="grid-row:1;grid-column:'+(i+2)+'">'+dayName(d.id)+'<button class="x" data-hide="'+d.id+'" title="Скрыть день" aria-label="Скрыть '+dayName(d.id)+'">'+ICO_DEL+'</button></div>'});
  if(hidden.length)h+='<div class="adddays" style="grid-row:1 / span 2;grid-column:'+(vis.length+2)+'">'+hidden.map(d=>'<button class="addday" data-show="'+d.id+'">+ '+short(d.id)+'</button>').join('')+'</div>';
  h+='<div class="axis" style="grid-row:2;grid-column:1;height:'+H+'px">';
  for(let m=from+60;m<to;m+=60)h+='<span style="top:'+((m-from)*ppm())+'px">'+fmt(m)+'</span>';
  h+='</div>';
  vis.forEach((d,i)=>{
    h+='<div class="col" data-day="'+d.id+'" style="grid-row:2;grid-column:'+(i+2)+';height:'+H+'px">';
    S.blocks.filter(b=>b.day===d.id).sort((a,b)=>a.start-b.start).forEach(b=>{
      const t=S.types[b.type]; const top=(b.start-from)*ppm(), hh=Math.max(10,(b.end-b.start)*ppm());
      if(b.end<=from||b.start>=to)return;
      h+='<div class="blk'+(hh<34?' compact':'')+(b.id===selId?' sel':'')+'" data-id="'+b.id+'" style="top:'+top+'px;height:'+hh+'px;'+styleOf(b,t)+'">'+
        '<div class="h h-top" data-h="top"></div>'+inner(b,t,hh)+
        '<div class="tools"><button data-act="paid" class="'+(b.paid?'on':'')+'" title="Платное">₽</button><button data-act="dup" title="Дублировать">'+ICO_DUP+'</button><button data-act="del" title="Удалить">'+ICO_DEL+'</button></div>'+
        '<div class="h h-bot" data-h="bot"></div></div>';
    });
    h+='</div>';
  });
  board.innerHTML=h;
  $('undo').disabled=!hist.length; $('redo').disabled=!fut.length;
  $('tray').innerHTML=TRAY.map((x,i)=>{const t=S.types[x[0]];return '<div class="tcard" data-tray="'+i+'" style="'+styleOf({},t)+'" title="'+esc(t.label)+'"><div class="bc"><div class="bt">'+esc(x[1])+'</div><div class="bm">'+t.dur+' мин</div></div></div>'}).join('');
  backupBanner();
}

/* ---------- toast ---------- */
let tt=null;
function toast(msg,withUndo){$('toastText').textContent=msg;$('toastUndo').hidden=!withUndo;$('toast').classList.add('show');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('show'),3800);}
$('toastUndo').onclick=()=>{undo();$('toast').classList.remove('show')};

/* ---------- board interactions ---------- */
const board=$('board');
let drag=null, hintEl=null;
function colAt(x){const cols=[...board.querySelectorAll('.col')];for(const c of cols){const r=c.getBoundingClientRect();if(x>=r.left-4&&x<=r.right+4)return c;}let best=null,bd=1e9;for(const c of cols){const r=c.getBoundingClientRect();const dd=Math.min(Math.abs(x-r.left),Math.abs(x-r.right));if(dd<bd){bd=dd;best=c}}return best;}
function clearHint(){if(hintEl){hintEl.remove();hintEl=null}}

let lastDrag=0;
board.addEventListener('contextmenu',e=>{if(e.target.closest('.blk')||drag||Date.now()-lastDrag<800)e.preventDefault()});
board.addEventListener('pointerdown',e=>{
  const hide=e.target.closest('[data-hide]'), show=e.target.closest('[data-show]');
  if(hide){commit(()=>{S.days.find(d=>d.id===hide.dataset.hide).on=false});toast('День скрыт — вернуть можно кнопкой «+» справа',true);return}
  if(show){commit(()=>{S.days.find(d=>d.id===show.dataset.show).on=true});return}
  const act=e.target.closest('[data-act]');
  if(act){e.preventDefault();e.stopPropagation();const id=act.closest('.blk').dataset.id;doAct(act.dataset.act,id);return}
  const el=e.target.closest('.blk');
  if(el){
    if(e.button!==0&&e.button!==2)return;
    e.preventDefault();
    const b=blk(el.dataset.id); const hd=e.target.closest('[data-h]');
    drag={id:b.id,el,mode:e.button===2?'copy':(hd?'rs-'+hd.dataset.h:'move'),x:e.clientX,y:e.clientY,s:b.start,en:b.end,day:b.day,active:false,pid:e.pointerId,ns:b.start,ne:b.end,nd:b.day};
    el.setPointerCapture(e.pointerId);
    clearHint();
    return;
  }
});
board.addEventListener('click',e=>{
  if(Date.now()-lastDrag<350||e.target.closest('.blk'))return;
  const col=e.target.closest('.col'); if(!col)return;
  const r=col.getBoundingClientRect();
  const m=Math.floor(((e.clientY-r.top)/ppm()+S.from*60)/5)*5;
  addAt(col.dataset.day,m);
});
$('tray').addEventListener('pointerdown',e=>{const c=e.target.closest('[data-tray]');if(!c||e.button!==0)return;e.preventDefault();
  drag={mode:'new',spec:TRAY[+c.dataset.tray],el:c,x:e.clientX,y:e.clientY,active:false,pid:e.pointerId};try{c.setPointerCapture(e.pointerId)}catch(_){}});
function colUnder(x,y){return document.elementsFromPoint(x,y).find(el=>el.classList&&el.classList.contains('col'))}
document.addEventListener('pointermove',e=>{
  if(drag&&drag.mode==='new'){
    if(!drag.active){if(Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)<5)return;drag.active=true;const t=S.types[drag.spec[0]];
      const g=document.createElement('div');g.className='newghost';g.setAttribute('style',styleOf({},t));g.style.height=Math.max(22,t.dur*ppm())+'px';
      g.innerHTML='<div class="bc"><div class="bt">'+esc(drag.spec[1])+'</div><div class="bm"></div></div>';document.body.appendChild(g);drag.g=g;}
    drag.g.style.left=(e.clientX-20)+'px';drag.g.style.top=(e.clientY-10)+'px';
    const c=colUnder(e.clientX,e.clientY);const bm=drag.g.querySelector('.bm');
    if(c){const r=c.getBoundingClientRect();const m=r5((e.clientY-10-r.top)/ppm()+S.from*60);const d=S.types[drag.spec[0]].dur;bm.textContent=dayName(c.dataset.day)+', '+fmt(m)+'–'+fmt(m+d);}else bm.textContent='отпустите над днём';
    return;
  }
  if(drag){
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if(!drag.active){if(Math.abs(dx)+Math.abs(dy)<5)return;drag.active=true;
      if(drag.mode==='copy'){const g=drag.el.cloneNode(true);g.classList.add('ghost');g.classList.remove('sel');drag.el.parentNode.appendChild(g);drag.g=g}else drag.el.classList.add('drag');}
    const dm=r5(dy/ppm()); const from=S.from*60,to=S.to*60; const len=drag.en-drag.s;
    const t=drag.mode==='copy'?drag.g:drag.el;
    if(drag.mode==='move'||drag.mode==='copy'){
      let ns=Math.min(Math.max(drag.s+dm,from),to-len); drag.ns=ns; drag.ne=ns+len;
      const c=colAt(e.clientX); if(c&&t.parentNode!==c){c.appendChild(t)} drag.nd=c?c.dataset.day:drag.day;
    } else if(drag.mode==='rs-top'){drag.ns=Math.min(Math.max(drag.s+dm,from),drag.en-5);drag.ne=drag.en}
    else {drag.ne=Math.max(Math.min(drag.en+dm,to),drag.s+5);drag.ns=drag.s}
    t.style.top=((drag.ns-from)*ppm())+'px'; t.style.height=((drag.ne-drag.ns)*ppm())+'px';
    const bm=t.querySelector('.bm'); if(bm&&bm.firstChild&&bm.firstChild.nodeType===3)bm.firstChild.nodeValue=fmt(drag.ns)+'–'+fmt(drag.ne)+(t.classList.contains('compact')&&blk(drag.id).room?' · каб. '+blk(drag.id).room:'');
    return;
  }
  const col=e.target.closest('.col');
  if(!col||e.target.closest('.blk')||e.pointerType==='touch'){clearHint();return}
  const r=col.getBoundingClientRect();
  const m=Math.floor(((e.clientY-r.top)/ppm()+S.from*60)/5)*5;
  if(!hintEl){hintEl=document.createElement('div');hintEl.className='addhint';}
  if(hintEl.parentNode!==col)col.appendChild(hintEl);
  hintEl.style.top=((m-S.from*60)*ppm()-2)+'px';
  hintEl.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>'+fmt(m);
});
board.addEventListener('pointerleave',()=>{if(!drag)clearHint()});
function endDrag(e){
  if(!drag)return; const d=drag; drag=null; if(d.active)lastDrag=Date.now();
  try{d.el.releasePointerCapture(d.pid)}catch(_){}
  if(d.mode==='new'){ if(d.g)d.g.remove();
    if(!d.active){const day=(S.days.find(x=>x.on)||{}).id||'mon';addSpec(d.spec,day,16*60);return}
    const c=colUnder(e.clientX,e.clientY); if(!c){toast('Отпустите карточку над нужным днём');return}
    const r=c.getBoundingClientRect(); addSpec(d.spec,c.dataset.day,r5((e.clientY-10-r.top)/ppm()+S.from*60)); return }
  if(!d.active){ if(d.mode!=='copy')select(d.id); return }
  if(d.mode==='copy'){ if(d.g)d.g.remove();
    commit(()=>{const b=blk(d.id);S.blocks.push(Object.assign({},b,{id:nid(),day:d.nd,start:d.ns,end:d.ne}))});
    toast('Скопировано: '+dayName(d.nd)+', '+fmt(d.ns)+'–'+fmt(d.ne),true); return }
  commit(()=>{const b=blk(d.id);b.start=d.ns;b.end=d.ne;b.day=d.nd});
  syncEditor();
}
document.addEventListener('pointerup',endDrag);
document.addEventListener('pointercancel',e=>{if(drag){const d=drag;drag=null;if(d.g)d.g.remove();render()}});

function addSpec(spec,day,m){
  const t=S.types[spec[0]],dur=t.dur,from=S.from*60,to=S.to*60; const s0=Math.max(from,Math.min(m,to-dur));
  const b={id:nid(),day,start:s0,end:s0+dur,type:spec[0],title:spec[1],room:'',paid:false,note:'',bg:null,fg:null};
  commit(()=>S.blocks.push(b)); select(b.id,true);
}
function addAt(day,m){
  const from=S.from*60,to=S.to*60; const t='lesson'; const dur=S.types[t].dur;
  let s=Math.max(from,Math.min(m,to-dur));
  const b={id:nid(),day,start:s,end:s+dur,type:t,title:'',room:'',paid:false,note:'',bg:null,fg:null};
  commit(()=>S.blocks.push(b));
  select(b.id,true);
}
function doAct(a,id){
  const b=blk(id); if(!b)return;
  if(a==='paid'){commit(()=>{b.paid=!b.paid});syncEditor();}
  if(a==='dup'){duplicate(b)}
  if(a==='del'){del(id)}
}
function duplicate(b){
  const len=b.end-b.start; let s=b.end; if(s+len>S.to*60)s=Math.max(S.from*60,b.start-len);
  const c=Object.assign({},b,{id:nid(),start:s,end:s+len});
  commit(()=>S.blocks.push(c)); select(c.id); toast('Плашка продублирована',true);
}
function del(id){const b=blk(id);commit(()=>{S.blocks=S.blocks.filter(x=>x.id!==id)});if(selId===id)closeEd();toast('Удалено: '+(b.title||S.types[b.type].label),true);}

/* ---------- editor ---------- */
function select(id,focusTitle){
  selId=id; $('tp').classList.remove('open'); render(); syncEditor(); $('ed').classList.add('open');
  if(focusTitle)setTimeout(()=>{$('edTitle').focus()},60);
}
function closeEd(){selId=null;$('ed').classList.remove('open');render()}
function syncEditor(){
  const b=selId&&blk(selId); if(!b){if(selId)closeEd();return}
  const t=S.types[b.type];
  $('edHead').textContent=dayName(b.day)+', '+fmt(b.start)+'–'+fmt(b.end);
  $('edTypes').innerHTML=TORDER.map(k=>{const x=S.types[k];return '<button class="chip'+(k===b.type?' on':'')+'" data-type="'+k+'"><i class="sw" style="background:'+x.bg+';border-color:'+x.bd+';border-style:'+x.style+'"></i>'+esc(x.label)+'</button>'}).join('');
  const set=(id,v)=>{if(document.activeElement!==$(id))$(id).value=v};
  set('edTitle',b.title); $('edTitle').placeholder=t.label;
  set('edStart',pad(b.start)); set('edEnd',pad(b.end)); set('edRoom',b.room); set('edNote',b.note);
  $('edPaid').checked=!!b.paid; $('edBg').value=b.bg||t.bg; $('edFg').value=b.fg||t.fg;
  $('edCopy').innerHTML=S.days.filter(d=>d.on&&d.id!==b.day).map(d=>'<button class="chip" data-copy="'+d.id+'">'+short(d.id)+'</button>').join('')||'<span class="hint">Других дней нет</span>';
}
function live(fn){fn();persist();render();}
let typing=false;
function liveField(id,apply){
  $(id).addEventListener('focus',()=>{typing=false});
  $(id).addEventListener('input',()=>{const b=blk(selId);if(!b)return;if(!typing){snap();typing=true}apply(b,$(id).value);persist();render();$('undo').disabled=false;});
  $(id).addEventListener('change',()=>{typing=false;syncEditor()});
}
liveField('edTitle',(b,v)=>b.title=v);
liveField('edRoom',(b,v)=>b.room=v.trim());
liveField('edNote',(b,v)=>b.note=v);
liveField('edBg',(b,v)=>b.bg=v);
liveField('edFg',(b,v)=>b.fg=v);
function timeField(id,isStart){
  $(id).addEventListener('change',()=>{const b=blk(selId);if(!b)return;let v=parseT($(id).value);if(v==null){syncEditor();return}v=r5(v);
    commit(()=>{if(isStart){const len=b.end-b.start;b.start=Math.max(S.from*60,Math.min(v,S.to*60-5));if(b.end<=b.start)b.end=Math.min(S.to*60,b.start+len)}else{b.end=Math.min(S.to*60,Math.max(v,b.start+5))}});syncEditor();});
}
timeField('edStart',true); timeField('edEnd',false);
$('edPaid').addEventListener('change',()=>{const b=blk(selId);if(b)commit(()=>{b.paid=$('edPaid').checked})});
$('edTypes').addEventListener('click',e=>{const c=e.target.closest('[data-type]');const b=blk(selId);if(!c||!b)return;commit(()=>{b.type=c.dataset.type;b.bg=null;b.fg=null});syncEditor();});
$('edCopy').addEventListener('click',e=>{const c=e.target.closest('[data-copy]');const b=blk(selId);if(!c||!b)return;commit(()=>{S.blocks.push(Object.assign({},b,{id:nid(),day:c.dataset.copy}))});toast('Скопировано в '+dayName(c.dataset.copy).toLowerCase(),true);});
$('edColorReset').onclick=()=>{const b=blk(selId);if(b){commit(()=>{b.bg=null;b.fg=null});syncEditor()}};
$('edDup').onclick=()=>{const b=blk(selId);if(b)duplicate(b)};
$('edDel').onclick=()=>{if(selId)del(selId)};
$('edClose').onclick=closeEd;

/* ---------- types panel ---------- */
function openTypes(){selId=null;$('ed').classList.remove('open');render();syncTypes();$('tp').classList.add('open')}
function syncTypes(){
  $('tpFont').value=S.font;
  const hrs=a=>{let o='';for(let h=5;h<=23;h++)o+='<option value="'+h+'"'+(h===a?' selected':'')+'>'+h+':00</option>';return o};
  $('tpFrom').innerHTML=hrs(S.from); $('tpTo').innerHTML=hrs(S.to);
  $('tpList').innerHTML=TORDER.map(k=>{const t=S.types[k];return '<div class="trow" data-k="'+k+'">'+
    '<input class="inp" data-f="label" value="'+esc(t.label)+'" aria-label="Название типа" style="height:32px">'+
    '<span class="hint" style="align-self:center">'+t.dur+' мин</span>'+
    '<div class="prev" style="'+styleOf({},t)+'">'+esc(t.label)+' · 9:00–9:40</div>'+
    '<div class="opts"><label>Фон <input type="color" data-f="bg" value="'+t.bg+'"></label><label>Текст <input type="color" data-f="fg" value="'+t.fg+'"></label><label>Рамка <input type="color" data-f="bd" value="'+t.bd+'"></label>'+
    '<select data-f="style" aria-label="Линия рамки"><option value="solid"'+(t.style==='solid'?' selected':'')+'>сплошная</option><option value="dashed"'+(t.style==='dashed'?' selected':'')+'>пунктир</option><option value="dotted"'+(t.style==='dotted'?' selected':'')+'>точки</option></select>'+
    '<select data-f="weight" aria-label="Насыщенность шрифта"><option value="500"'+(t.weight==500?' selected':'')+'>обычный</option><option value="600"'+(t.weight==600?' selected':'')+'>средний</option><option value="700"'+(t.weight==700?' selected':'')+'>жирный</option><option value="800"'+(t.weight==800?' selected':'')+'>очень жирный</option></select>'+
    '<label><input type="checkbox" data-f="stripes"'+(t.stripes?' checked':'')+'> штриховка</label></div></div>'}).join('');
}
$('tpList').addEventListener('input',e=>{const row=e.target.closest('.trow');const f=e.target.dataset.f;if(!row||!f)return;const t=S.types[row.dataset.k];
  if(!typing){snap();typing=true}
  t[f]=f==='stripes'?e.target.checked:(f==='weight'?+e.target.value:e.target.value);
  row.querySelector('.prev').setAttribute('style',styleOf({},t)); row.querySelector('.prev').textContent=t.label+' · 9:00–9:40';
  persist();render();});
$('tpList').addEventListener('change',()=>{typing=false});
$('tpFont').onchange=()=>commit(()=>{S.font=$('tpFont').value});
$('tpFrom').onchange=()=>commit(()=>{S.from=Math.min(+$('tpFrom').value,S.to-1)});
$('tpTo').onchange=()=>commit(()=>{S.to=Math.max(+$('tpTo').value,S.from+1)});
$('tpReset').onclick=()=>{commit(()=>{S.types=JSON.parse(JSON.stringify(TYPES0))});syncTypes();toast('Стандартные цвета возвращены',true)};
$('btnTypes').onclick=openTypes; $('tpClose').onclick=()=>$('tp').classList.remove('open');

/* ---------- presets ---------- */
$('presetChips').innerHTML=[['4.3','Шаблон класса 4.3'],['empty','Пустая неделя']].map(p=>'<button class="chip" data-p="'+p[0]+'">'+p[1]+'</button>').join('');
$('btnPreset').onclick=()=>{$('presetModal').hidden=false};
$('presetCancel').onclick=()=>{$('presetModal').hidden=true};
$('presetModal').addEventListener('click',e=>{if(e.target===$('presetModal'))$('presetModal').hidden=true;const c=e.target.closest('[data-p]');if(!c)return;
  const keep={font:S.font,types:S.types};commit(()=>{S=preset(c.dataset.p);S.font=keep.font;S.types=keep.types});closeEd();$('presetModal').hidden=true;toast('Загружен шаблон',true);});

/* ---------- title ---------- */
['title','subtitle'].forEach(id=>{
  $(id).addEventListener('paste',e=>{e.preventDefault();const t=((e.clipboardData&&e.clipboardData.getData('text/plain'))||'').replace(/\s+/g,' ').slice(0,200);document.execCommand('insertText',false,t)});
  $(id).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$(id).blur()}});
  $(id).addEventListener('blur',()=>{const v=$(id).textContent.trim();const k=id==='title'?'title':'sub';if(v!==S[k])commit(()=>{S[k]=v||(k==='title'?'Неделя ученика':'')})});
});

/* ---------- keyboard ---------- */
document.addEventListener('keydown',e=>{
  const inField=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||document.activeElement.isContentEditable;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!inField){e.preventDefault();e.shiftKey?redo():undo();return}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'&&!inField){e.preventDefault();redo();return}
  if(e.key==='Escape'){closeEd();$('tp').classList.remove('open');$('presetModal').hidden=true}
  if((e.key==='Delete'||e.key==='Backspace')&&selId&&!inField){e.preventDefault();del(selId)}
});
$('undo').onclick=undo; $('redo').onclick=redo;
$('tipX').onclick=()=>{$('tip').hidden=true;try{localStorage.setItem(KEY+'-tip','1')}catch(e){}};

/* ---------- export ---------- */
function posterDoc(){
  const vis=S.days.filter(d=>d.on);
  const bl=S.blocks.filter(b=>vis.some(d=>d.id===b.day));
  let a=Math.min(8*60,...bl.map(b=>b.start)), z=Math.max(18*60,...bl.map(b=>b.end));
  a=Math.floor(a/60)*60; z=Math.ceil(z/60)*60;
  const W=1587,H=1123,P=34,gridH=H-2*P-96-44-30-28; const k=gridH/(z-a);
  let cols='';
  vis.forEach(d=>{
    cols+='<div class="col" style="height:'+gridH+'px">';
    bl.filter(b=>b.day===d.id).forEach(b=>{const t=S.types[b.type];const hh=(b.end-b.start)*k;
      cols+='<div class="blk'+(hh<34?' compact':'')+'" style="top:'+((b.start-a)*k)+'px;height:'+hh+'px;'+styleOf(b,t)+'">'+inner(b,t,hh,true)+'</div>'});
    cols+='</div>';
  });
  let axis='';for(let m=a+60;m<z;m+=60)axis+='<span style="top:'+((m-a)*k)+'px">'+fmt(m)+'</span>';
  const lines='repeating-linear-gradient(to bottom,rgba(40,40,30,.09) 0 1px,transparent 1px '+(60*k)+'px)';
  const css=$('appcss').textContent.match(/\.blk\{[\s\S]*?\.h\{/)[0].replace(/\.h\{$/,'');
  return '<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>'+esc(S.title)+'</title>'+
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family='+encodeURIComponent(S.font).replace(/%20/g,'+')+':wght@400;500;600;700;800&family=Unbounded:wght@700&display=swap">'+
  '<style>@page{size:A3 landscape;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;background:#fff;color:#1D1C19;font-family:\''+S.font+'\',system-ui,sans-serif}'+
  '.page{width:'+W+'px;height:'+H+'px;padding:'+P+'px;display:flex;flex-direction:column;gap:12px;overflow:hidden;background:#FBFAF6}'+
  'h1{margin:0;font-family:Unbounded,sans-serif;font-size:42px;color:#14305A;line-height:1}.sub{font-size:15px;font-weight:500;color:#4A4943}'+
  '.top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;height:96px}.legend{display:flex;flex-wrap:wrap;gap:8px 18px;max-width:640px;font-size:12.5px;font-weight:600;color:#2B2A26}.legend span{display:inline-flex;gap:7px;align-items:center}.sw{width:15px;height:15px;border-radius:4px;border:1.5px solid;display:inline-block}'+
  '.grid{display:grid;grid-template-columns:48px repeat('+vis.length+',minmax(0,1fr));column-gap:10px}.dh{background:#fff;border:1px solid #ECEAE3;border-radius:10px;padding:9px 10px;font-family:Unbounded,sans-serif;font-weight:700;font-size:15px;height:40px}'+
  '.axis{position:relative}.axis span{position:absolute;right:6px;transform:translateY(-7px);font-size:11px;font-weight:600;color:#6E6D66}'+
  '.col{position:relative;background:#fff;border:1px solid #ECEAE3;border-radius:10px;background-image:'+lines+'}'+
  css+'.blk{cursor:default}.foot{font-size:12px;color:#6E6D66;display:flex;justify-content:space-between}'+
  '.note{position:fixed;top:8px;right:8px;background:#14305A;color:#fff;padding:8px 12px;border-radius:8px;font:600 13px system-ui}@media print{.note{display:none}}</style></head><body>'+
  '<div class="note">Печать: Ctrl+P → размер A3, альбомная, поля «нет», фон включить</div>'+
  '<div class="page"><div class="top"><div style="display:flex;flex-direction:column;gap:8px"><h1>'+esc(S.title)+'</h1><div class="sub">'+esc(S.sub)+'</div></div><div class="legend">'+$('legend').innerHTML+'</div></div>'+
  '<div class="grid"><div></div>'+vis.map(d=>'<div class="dh">'+dayName(d.id)+'</div>').join('')+'</div>'+
  '<div class="grid"><div class="axis" style="height:'+gridH+'px">'+axis+'</div>'+cols+'</div>'+
  '<div class="foot"><span>«каб.» — впишите номер кабинета</span><span>'+esc(S.title)+'</span></div></div></body></html>';
}
function save(filename,data,ok){
  try{const blob=new Blob([data],{type:filename.endsWith('.json')?'application/json':'text/html'});const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(ok)}catch(e){toast('Не получилось сохранить файл')}
}
function printPoster(){
  try{let f=document.getElementById('printFrame');if(f)f.remove();f=document.createElement('iframe');f.id='printFrame';f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
    const d=f.contentWindow.document;d.open();d.write(posterDoc());d.close();
    const go=()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){save(fname(S.title)+' — A3.html',posterDoc(),'Плакат скачан — откройте файл и напечатайте')}};
    (f.contentWindow.document.fonts?f.contentWindow.document.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,300));
  }catch(e){save(fname(S.title)+' — A3.html',posterDoc(),'Плакат скачан — откройте файл и напечатайте')}
}
const fname=s=>(s||'Расписание').replace(/[\\/:*?"<>|]+/g,' ').trim().slice(0,80);
$('btnPrint').onclick=printPoster;
$('btnPoster').onclick=()=>save(fname(S.title)+' — A3.html',posterDoc(),'Плакат скачан. Откройте файл и напечатайте на A3');
$('btnSave').onclick=()=>{save(fname(S.title)+'.json',JSON.stringify(S,null,1),'Файл расписания сохранён');lsSet(KEY+'-backup',String(Date.now()));backupBanner()};
$('fileIn').addEventListener('change',()=>{const f=$('fileIn').files[0];if(!f)return;if(f.size>1e6){toast('Файл слишком большой: файл расписания весит меньше 1 МБ');$('fileIn').value='';return}const r=new FileReader();r.onload=()=>{try{const o=fix(JSON.parse(r.result));commit(()=>{S=o});closeEd();toast('Расписание загружено из файла',true)}catch(e){toast('Это не файл расписания: нужен .json, сохранённый этой страницей')}$('fileIn').value=''};r.readAsText(f)});

/* ---------- backup reminder ---------- */
const lsGet=k=>{try{return localStorage.getItem(k)}catch(_){return null}}, lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
function backupBanner(){
  const edited=+lsGet(KEY+'-edited')||0, backup=+lsGet(KEY+'-backup')||0, snooze=+lsGet(KEY+'-snooze')||0, now=Date.now(), DAY=864e5;
  let msg='';
  if(edited&&edited>backup&&now>snooze&&(!backup||now-backup>14*DAY)&&now-edited<60*DAY) msg=backup?'Резервной копии нет уже '+Math.floor((now-backup)/DAY)+' дн. Расписание хранится только в этом браузере.':'Расписание хранится только в этом браузере. Сохраните копию файлом, чтобы не потерять.';
  if(msg&&IOS&&!STANDALONE) msg+=' На iPhone добавьте страницу на экран «Домой» (Поделиться → «На экран Домой») — так Safari не сотрёт данные.';
  $('bannerText').textContent=msg; $('banner').hidden=!msg;
}
$('bannerSave').onclick=()=>$('btnSave').click();
$('bannerLater').onclick=()=>{lsSet(KEY+'-snooze',String(Date.now()+7*864e5));backupBanner()};

/* ---------- boot ---------- */
S=(()=>{try{const o=load();if(o)return fix(o)}catch(e){}return fix(preset('4.3'))})();
try{if(localStorage.getItem(KEY+'-tip'))$('tip').hidden=true}catch(e){}
render();
$('saved').textContent='Изменения сохраняются в этом браузере';
})();
