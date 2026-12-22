/* BoardReady UI layer: new navbars, home, subject page, themes, search, streak and timer.
   It replaces some functions from index.html, so it must load after the inline script. */
(function(){
const root=document.documentElement,$=id=>document.getElementById(id);
const P={home:'M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6',plan:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',book:'M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14',chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',paper:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',palette:'M12 3a9 9 0 1 0 0 18c2 0 2-1 1.5-2.5S14 16 16 16h2c2 0 3-1 3-4a9 9 0 0 0-9-9zM7.5 11h.01M10 7.5h.01M15 7.5h.01',down:'M6 9l6 6 6-6',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-4 4-6 8-6s7 2 8 6'};
const icon=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const SYM={hindi:'अ',english:'Aa',maths:'π',science:'⚛\uFE0E',it:'</>',sst:'§'};

/* ---------- saved preferences (this device) ---------- */
let UI={palette:'mono',mode:'',subjectColor:false,days:[],last:null};
try{Object.assign(UI,JSON.parse(localStorage.getItem('boardready.ui')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('boardready.ui',JSON.stringify(UI))}catch(e){}};
/* Graphite became the default: move devices still on the old default, keep any other chosen theme */
if(!UI.v2){if(UI.palette==='indigo')UI.palette='mono';UI.subjectColor=false;UI.v2=1;keep()}

/* ---------- colour themes: [name, light bg, dark bg, light accent, dark accent, orb1, orb2, orb3] ---------- */
const PAL={
 indigo:['Indigo','#e9eefb','#0d1226','#3a5bff','#8aa4ff','#7aa2ff','#ff9ec4','#7fe0c3'],
 aurora:['Aurora','#e6f6f4','#06181c','#00786c','#4fe3cd','#4fd8c4','#8aa8ff','#b6f09c'],
 sunset:['Sunset','#fff0e8','#1d0f16','#c2410c','#ff9d6c','#ffb37a','#ff7aa8','#ffd86b'],
 berry:['Berry','#f7ecfb','#170c22','#8b2fc9','#d394ff','#c792ff','#ff8fcf','#8fb4ff'],
 forest:['Forest','#ecf5e9','#0b160f','#2f7a3a','#86dc8e','#93d68a','#e6d36f','#6fcfb0'],
 crimson:['Crimson','#fbecee','#1a0b10','#c01f45','#ff859c','#ff8a9b','#ffbe7a','#c9a0ff'],
 gold:['Royal gold','#f8f3e4','#12100a','#8a6100','#ffcc4d','#f2cb62','#9db4ff','#e8a27c'],
 mono:['Graphite','#eef0f3','#0e0f12','#23262d','#e8eaf0','#b9bfca','#d6dae2','#a8b0bd']};
const isDark=()=>UI.mode?UI.mode==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const lum=h=>[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4}).reduce((a,c,i)=>a+c*[.2126,.7152,.0722][i],0);
const page=()=>(location.hash||'#home').slice(1).split('/');
function paint(){
  if(UI.mode)root.dataset.theme=UI.mode;else delete root.dataset.theme;
  const d=isDark(),p=PAL[UI.palette]||PAL.mono,[h,a]=page(),s=UI.subjectColor&&SUBJECTS.find(x=>x.id===(h==='insights'?a:h));
  let acc=d?p[4]:p[3],orbs=p.slice(5),bg=d?p[2]:p[1];
  if(s){acc=mix(s.color,d?'#ffffff':'#000000',d?.35:.25);orbs=[s.color,mix(s.color,'#ffffff',.4),mix(s.color,d?'#000000':'#ffffff',.25)]}
  const set=(k,v)=>root.style.setProperty(k,v);
  set('--bg',bg);set('--accent',acc);set('--accent-fg',lum(acc)>.3?'#10131c':'#ffffff');
  orbs.forEach((c,i)=>set('--orb'+(i+1),d?mix(c,'#000000',.45):c));
}

/* ---------- popovers ---------- */
const closePops=()=>document.querySelectorAll('.pop,.veil').forEach(e=>e.remove());
function pop(id,btn,html){
  const open=$(id);closePops();if(open)return;
  const el=document.createElement('div');el.id=id;el.className='pop';el.innerHTML=html;document.body.append(el);
  const r=btn.getBoundingClientRect();el.style.top=r.bottom+14+'px';
  el.style.left=Math.max(10,Math.min(r.left+r.width/2-el.offsetWidth/2,innerWidth-el.offsetWidth-10))+'px';
}
const tiles=()=>`<div class="tiles">${mine().map(s=>`<a class="tile" href="#${s.id}" style="--sc:${s.color}">${ring(stat(s).pct,s.color)}<span>${short(s)}</span></a>`).join('')}</div>`;
const themeHtml=()=>`<h3>Colour theme</h3><div class="swatches">${Object.entries(PAL).sort((a,b)=>(b[0]==='mono')-(a[0]==='mono')).map(([k,p])=>`<button type="button" class="sw" data-pal="${k}" aria-pressed="${UI.palette===k}"><i style="background:linear-gradient(135deg,${p[3]},${p[6]})"></i>${p[0]}</button>`).join('')}</div>
 <div class="seg">${[['','Auto'],['light','Light'],['dark','Dark']].map(([k,l])=>`<button type="button" data-mode="${k}" aria-pressed="${UI.mode===k}">${l}</button>`).join('')}</div>
 <label class="chk2"><input type="checkbox" id="subcol" ${UI.subjectColor?'checked':''}>Use each subject's colour on its pages</label>`;

/* ---------- navbars ---------- */
const section=h=>['schedule','roadmap'].includes(h)?'plan':SUBJECTS.some(s=>s.id===h)?'study':['insights','question-bank','chat','account','admin'].includes(h)?h:'home';
const cur=(a,b)=>a===b?'aria-current="page"':'';
function drawNav(){
  const h=page()[0],c=section(h);
  $('nav').innerHTML=`<span id="slider"></span><a href="#home" ${cur(c,'home')}>Home</a><button type="button" id="subbtn" aria-haspopup="true" ${cur(c,'study')}>Subjects ${icon('down')}</button><a href="#schedule" ${cur(c,'plan')}>Plan</a><a href="#insights" ${cur(c,'insights')}>Insights</a><a href="#question-bank" ${cur(c,'question-bank')}>Papers</a><a href="#chat" ${cur(c,'chat')}>Chat</a>${USER&&USER.isAdmin?`<a href="#admin" ${cur(c,'admin')}>Admin</a>`:''}`;
  moveSlider();
  const item=(id,ic,l,k)=>`<a href="#${id}" ${cur(c,k)}>${icon(ic)}${l}</a>`;
  $('tabs').innerHTML=`<div class="dock">${item('home','home','Home','home')}${item('schedule','plan','Plan','plan')}<span>Study</span>${item('insights','chart','Insights','insights')}${item('question-bank','paper','Papers','question-bank')}<a href="#chat" ${cur(c,'chat')}><svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/></svg><span>Chat</span></a></div><button type="button" class="fab" id="fab" aria-label="Study: choose a subject">${icon('book')}</button>`;
}
let lastPill=null;
function moveSlider(){
  const a=document.querySelector('#nav [aria-current]'),s=$('slider');if(!s)return;
  const to=a&&a.offsetWidth?[a.offsetLeft,a.offsetWidth]:null;
  const put=v=>{s.style.transform=`translateX(${v[0]}px)`;s.style.width=v[1]+'px'};
  if(lastPill){s.style.transition='none';put(lastPill);s.offsetWidth;s.style.transition=''}
  if(to){put(to);lastPill=to}else{s.style.width='0px';lastPill=null}
}
renderTabs=drawNav;

/* ---------- streak and focus timer ---------- */
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString('en-CA')};
const streak=()=>{let i=UI.days.includes(day())?0:1,n=0;while(UI.days.includes(day(i++)))n++;return n};
let T={end:0,left:1500};
const left=()=>T.end?Math.max(0,Math.round((T.end-Date.now())/1000)):T.left;
const clock=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
setInterval(()=>{if(!T.end)return;const s=left(),e=$('clock');if(e)e.textContent=clock(s);
  if(!s){T={end:0,left:1500};toast('Focus session done. Take a 5 minute break.');const b=$('tgo');if(b)b.textContent='Start';if(e)e.textContent=clock(1500)}},1000);

/* ---------- home ---------- */
const examDate=id=>SCHED.find(r=>r[0]===id)[1];
function todo(){return mine().slice().sort((a,b)=>examDate(a.id).localeCompare(examDate(b.id))).map(s=>({s,c:items(s).find(c=>!get(s.id,c).every(Boolean))})).filter(x=>x.c)}
const chLink=(s,c,extra)=>`<a class="task" style="--sc:${s.color}" href="#${s.id}" data-goto="${esc(c)}"><span class="${s.hi?'hi':''}"><b>${short(s)}</b> · ${esc(c)}${extra||''}</span></a>`;
home=function(){
  const dl=daysLeft(),list=todo(),ls=UI.last&&mine().find(s=>s.id===UI.last[0]);
  const next=ls&&!get(ls.id,UI.last[1]).every(Boolean)?{s:ls,c:UI.last[1]}:list[0];
  const today=day(),coming=SCHED.filter(r=>r[1]>=today&&mine().some(s=>s.id===r[0])).slice(0,4);
  const cards=mine().map(s=>{const x=stat(s);return`<a class="card glass" href="#${s.id}" style="--sc:${s.color}" data-sym="${esc(SYM[s.id])}">
    <div class="row">${ring(x.pct,s.color)}<div><h3>${s.name}</h3><div class="meta">${s.sub}</div></div></div>
    <div class="bar"><i style="width:${x.pct}%"></i></div><div class="meta">${x.full} of ${x.n} chapters fully revised</div></a>`}).join('');
  return`<div class="bento">
   <section class="glass b-count"><h1>Your Class 10 board roadmap</h1>
    <div class="giant">${dl==null||dl<0?'--':dl}<small>${dl===0?'Exam day. Good luck!':'days to go'}</small></div>
    <div class="days"><label for="exam">First board exam on</label><input type="date" id="exam" value="${S.exam||''}"></div></section>
   <section class="glass b-ring">${ring(overall(),'var(--accent)')}<p class="muted">of the full syllabus done</p></section>
   <section class="glass b-next"><h3>Continue studying</h3>${next?chLink(next.s,next.c)+`<p class="muted">${get(next.s.id,next.c).filter(Boolean).length} of 3 steps done</p>`:'<p class="muted">Every chapter is revised. Great work!</p>'}</section>
   <section class="glass b-today"><h3>Today's target</h3>${list.slice(0,3).map(x=>chLink(x.s,x.c)).join('')||'<p class="muted">Nothing pending.</p>'}</section>
   <section class="glass b-line"><h3>Exam timeline</h3><ul class="line">${coming.map(r=>{const s=SUBJECTS.find(x=>x.id===r[0]);return`<li style="--sc:${s.color}"><b>${fmt(new Date(r[1]+'T00:00:00'))}</b><span>${short(s)}</span><span class="muted">${stat(s).pct}%</span></li>`}).join('')||'<li>No exams left.</li>'}</ul></section>
   <section class="glass b-streak"><h3>Study streak</h3><div><span class="num">${streak()}</span> <span class="muted">day${streak()===1?'':'s'} in a row</span></div>
    <div class="week">${[6,5,4,3,2,1,0].map(i=>`<span class="${UI.days.includes(day(i))?'on':''}">${new Date(Date.now()-i*864e5).toLocaleDateString('en-IN',{weekday:'narrow'})}</span>`).join('')}</div>
    <p class="muted">Tick at least one step a day to keep it going.</p></section>
   <section class="glass b-timer"><h3>Focus timer</h3><div class="num" id="clock">${clock(left())}</div>
    <div class="row"><button type="button" class="btn" id="tgo" style="border:0">${T.end?'Pause':'Start'}</button><button type="button" class="ghost" id="treset">Reset</button></div></section></div>
   ${USER?'':`<div class="note glass">Create a free account to save your progress and see it again whenever you log in. <a href="#account">Sign up or log in</a></div>`}
   <div class="sec-title"><h2>Subjects</h2><p>Tap a subject to open its chapters</p></div>
   <div class="grid subjects">${cards}</div>
   <p class="note glass">Chapter lists follow the NCERT Class 10 books. Always compare with the latest official syllabus on <a href="${CBSE}" target="_blank" rel="noopener">cbseacademic.nic.in</a> before you start, because CBSE can revise topics.</p>`;
};

/* ---------- subject page: sticky sidebar + collapsible units ---------- */
const shut=new Set();
subject=function(s){
  const x=stat(s);
  const groups=s.groups.map((g,i)=>{const gd=g.i.filter(c=>get(s.id,c).every(Boolean)).length;
    const rows=g.i.map(c=>{const v=get(s.id,c);return`<div class="ch ${v.every(Boolean)?'full':''}" data-ch="${esc(c)}"><div class="name ${s.hi?'hi':''}">${esc(c)}</div>
      <div class="steps">${STAGES.map((st,k)=>`<label class="step"><input type="checkbox" data-s="${s.id}" data-c="${esc(c)}" data-k="${k}" ${v[k]?'checked':''}>${st}</label>`).join('')}</div></div>`}).join('');
    return`<details class="group glass" id="u${i}" data-u="${s.id}${i}" ${shut.has(s.id+i)?'':'open'}><summary class="${s.hi?'hi':''}">${g.t}<span>${gd}/${g.i.length} done</span></summary>${rows}</details>`}).join('');
  return`<div class="chips">${mine().map(o=>`<a class="ghost" href="#${o.id}" ${cur(o.id,s.id)}>${short(o)}</a>`).join('')}</div>
  <div class="subj"><aside class="side"><section class="subj-head glass" style="--sc:${s.color}">${ring(x.pct,s.color)}<div><h1>${s.name}</h1><p>${s.sub}</p><p>${x.full} of ${x.n} chapters fully revised</p></div>
    <div class="links"><a class="ghost" style="text-decoration:none" href="${SYL[s.id]}" target="_blank" rel="noopener">Syllabus (PDF)</a><a class="ghost" style="text-decoration:none" href="${SQP}" target="_blank" rel="noopener">Sample papers</a></div></section>
    <nav class="units glass" aria-label="Units">${s.groups.map((g,i)=>`<button type="button" data-unit="u${i}">${g.t}</button>`).join('')}</nav></aside>
  <div class="chapters">${groups}</div></div>`;
};
document.addEventListener('toggle',e=>{const u=e.target.dataset&&e.target.dataset.u;if(u)e.target.open?shut.delete(u):shut.add(u)},true);

/* ---------- Plan = Schedule + Roadmap ---------- */
const planSeg=h=>`<div class="seg planseg"><a href="#schedule" ${cur(h,'schedule')}>Schedule</a><a href="#roadmap" ${cur(h,'roadmap')}>Roadmap</a></div>`;
const oSch=schedule,oRoad=roadmap;
schedule=()=>planSeg('schedule')+oSch();
roadmap=()=>planSeg('roadmap')+oRoad();

/* label table cells so they can show as cards on phones (also covers async admin tables) */
new MutationObserver(()=>document.querySelectorAll('.tbl table').forEach(t=>{const h=[...t.querySelectorAll('th')].map(x=>x.textContent);
  t.querySelectorAll('tbody tr').forEach(r=>[...r.cells].forEach((c,i)=>{if(c.colSpan===1)c.dataset.label=h[i]||''}))})).observe($('view'),{childList:true,subtree:true});

const oRoute=route;
route=function(){closePops();paint();oRoute()};

/* ---------- toast, undo, celebration ---------- */
let tt;
function toast(text,undo){
  let t=$('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}
  t.textContent=text;if(undo){const b=document.createElement('button');b.type='button';b.textContent='Undo';b.onclick=()=>{undo();t.remove()};t.append(b)}
  clearTimeout(tt);tt=setTimeout(()=>t.remove(),5000);
}
function confetti(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  for(let i=0;i<60;i++){const c=document.createElement('i');c.className='conf';c.style.cssText=`left:${Math.random()*100}vw;top:-20px;background:hsl(${Math.random()*360} 90% 60%)`;document.body.append(c);
    c.animate([{transform:'none'},{transform:`translate(${Math.random()*160-80}px,${innerHeight+40}px) rotate(${Math.random()*720}deg)`}],{duration:1400+Math.random()*1200,easing:'ease-in'}).onfinish=()=>c.remove()}
}
/* capture phase runs before the app saves the tick, so we can remember the old value */
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='subcol'){UI.subjectColor=t.checked;keep();paint();return}
  if(!t.dataset||!t.dataset.s)return;
  const {s,c}=t.dataset,old=get(s,c).slice(),now=old.slice();now[+t.dataset.k]=t.checked?1:0;
  UI.last=[s,c];if(t.checked&&!UI.days.includes(day()))UI.days=[...UI.days,day()].slice(-400);keep();
  const done=now.every(Boolean)&&!old.every(Boolean);
  setTimeout(()=>{toast(done?'Chapter complete! 🎉':'Saved',()=>{S.done[key(s,c)]=old;save();route()});if(done)confetti()},0);
},true);

/* ---------- search and study sheet ---------- */
function veil(cls,html){closePops();const v=document.createElement('div');v.className='veil '+cls;v.innerHTML=`<div class="panel" role="dialog" aria-modal="true">${html}</div>`;document.body.append(v);return v}
function search(){
  const v=veil('','<input type="search" id="q" placeholder="Search any chapter" aria-label="Search chapters"><div id="qr"></div>');
  const q=v.querySelector('#q'),run=()=>{const w=q.value.trim().toLowerCase(),out=[];
    mine().forEach(s=>items(s).forEach(c=>{if(w&&c.toLowerCase().includes(w))out.push(`<a class="res" style="--sc:${s.color}" href="#${s.id}" data-goto="${esc(c)}">${esc(c)}<small>${s.name}</small></a>`)}));
    v.querySelector('#qr').innerHTML=out.slice(0,20).join('')||`<p class="muted" style="margin:12px">${w?'No chapter found.':'Type part of a chapter name.'}</p>`};
  q.oninput=run;run();q.focus();
}
function goto(name){
  const el=[...document.querySelectorAll('.ch')].find(x=>x.dataset.ch===name);if(!el)return;
  el.closest('details').open=true;el.scrollIntoView({block:'center'});el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),2500);
}
document.addEventListener('click',e=>{
  const t=e.target,hit=s=>t.closest&&t.closest(s);let b;
  if(b=hit('#subbtn'))return pop('subpop',b,tiles());
  if(b=hit('#theme'))return pop('thpop',b,themeHtml());
  if(b=hit('[data-pal],[data-mode]')){if(b.dataset.pal)UI.palette=b.dataset.pal;else UI.mode=b.dataset.mode;keep();paint();$('thpop').innerHTML=themeHtml();return}
  if(hit('#fab')){veil('sheet','<h3 style="margin:0 4px 12px">What are you studying?</h3>'+tiles());return}
  if(hit('#find'))return search();
  if(b=hit('[data-unit]')){const d=$(b.dataset.unit);d.open=true;d.scrollIntoView({behavior:'smooth'});return}
  if(hit('#tgo')){T=T.end?{end:0,left:left()}:{end:Date.now()+T.left*1000,left:T.left};$('tgo').textContent=T.end?'Pause':'Start';return}
  if(hit('#treset')){T={end:0,left:1500};$('clock').textContent=clock(1500);$('tgo').textContent='Start';return}
  if(b=hit('[data-goto]')){const n=b.dataset.goto;closePops();setTimeout(()=>goto(n),60);return}
  if(t.isConnected&&(t.classList.contains('veil')||!hit('.pop,.veil')))closePops();
  else if(hit('.tile'))closePops();
});
addEventListener('keydown',e=>{
  if(e.key==='Escape')closePops();
  if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))){e.preventDefault();search()}
});

/* ---------- scroll: shrink top bar, hide mobile dock ---------- */
let y0=0;
addEventListener('scroll',()=>{const y=scrollY;document.querySelector('header.top').classList.toggle('small',y>40);
  if(Math.abs(y-y0)>12){$('tabs').classList.toggle('hide',y>y0&&y>120&&y+innerHeight<document.body.scrollHeight-60);y0=y}},{passive:true});
addEventListener('resize',()=>{lastPill=null;moveSlider()});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',paint);

/* ---------- header buttons ---------- */
const th=$('theme');th.onclick=null;th.className='iconbtn';th.innerHTML=icon('palette');th.setAttribute('aria-label','Colour theme');
th.insertAdjacentHTML('beforebegin',`<button type="button" class="iconbtn" id="find" aria-label="Search chapters">${icon('search')}</button>`);
route();
document.fonts&&document.fonts.ready.then(()=>{lastPill=null;moveSlider()});
})();
/* line icon instead of the emoji in the signed-out account button */
(function(){const old=updateAcct;updateAcct=function(){old();const a=document.querySelector('#acct .ai');
  if(a&&!USER)a.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-4 4-6 8-6s7 2 8 6"/></svg>'};updateAcct()})();

/* ========== compact pages: Plan, Papers, Insights, Account ========== */
(function(){
const OPEN={};
const fold=(key,head,body,open,cls)=>`<details class="fold glass ${cls||''}" data-f="${key}" ${(key in OPEN?OPEN[key]:open)?'open':''}><summary>${head}</summary><div class="fbody">${body}</div></details>`;
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.f;if(k)OPEN[k]=e.target.open},true);
const title=(t,s)=>`<div class="ph"><h1>${t}</h1>${s?`<p>${s}</p>`:''}</div>`;
const ext=(label,url,cls)=>`<a class="${cls||'mini'}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
const row=(main,sub,acts)=>`<div class="lr"><div><b>${main}</b>${sub?`<small>${sub}</small>`:''}</div><div class="la">${acts||''}</div></div>`;
const planSeg=h=>`<div class="seg planseg"><a href="#schedule" ${h==='schedule'?'aria-current="page"':''}>Schedule</a><a href="#roadmap" ${h==='roadmap'?'aria-current="page"':''}>Roadmap</a></div>`;
const pills=(attr,sel,href)=>`<div class="pills">${mine().map(s=>href?`<a href="${href(s)}" style="--sc:${s.color}" ${s.id===sel?'aria-current="page"':''}><i></i>${short(s)}</a>`:`<button type="button" ${attr}="${s.id}" style="--sc:${s.color}" ${s.id===sel?'aria-current="page"':''}><i></i>${short(s)}</button>`).join('')}</div>`;

/* ---------- Plan: schedule ---------- */
schedule=function(){
  const today=new Date(new Date().toDateString());let next=null;
  const SC=SCHED.filter(r=>mine().some(s=>s.id===r[0]));
  const rows=SC.map(([id,d,t,label],i)=>{const s=SUBJECTS.find(x=>x.id===id),dt=new Date(d+'T00:00:00'),n=Math.round((dt-today)/864e5),x=stat(s);
    const isNext=n>=0&&!next;if(isNext)next=id;
    const gap=i?Math.round((dt-new Date(SC[i-1][1]+'T00:00:00'))/864e5)-1:0;
    const when=n>0?`in ${n} day${n>1?'s':''}`:n===0?'today':'done';
    return fold('ex-'+id,`<span class="date"><b>${dt.getDate()}</b>${dt.toLocaleDateString('en-IN',{month:'short'})}</span>
      <span class="grow"><b>${s.name}</b>${isNext?' <span class="tag">Next</span>':''}<small>${when} · ${x.pct}% prepared</small><span class="bar"><i style="width:${x.pct}%"></i></span></span>`,
      `<p>${label}</p><p>${dt.toLocaleDateString('en-IN',{weekday:'long'})}, ${t}${gap>0?` · ${gap} free day${gap>1?'s':''} before it`:''}</p>
       <div class="la">${ext('Detailed syllabus',SYL[id])}<a class="mini" href="#${id}">Open chapters</a></div>`,isNext,'exam')}).join('');
  return planSeg('schedule')+title('Exam schedule','CBSE Class 10 · 2027 · papers start 10:30 AM')+`<div class="stack timeline">${rows}</div>
  <p class="foot">Dates and timings follow the CBSE Class 10 date sheet released in November 2026. IT is a 2-hour paper (10:30 AM to 12:30 PM). CBSE also plans a second board exam window in May 2027. Always confirm on ${ext('cbse.gov.in','https://www.cbse.gov.in/','plain')}.</p>`;
};

/* ---------- Plan: roadmap ---------- */
roadmap=function(){
  const dl=daysLeft();
  const base=[
   ['Learn','Cover every chapter once',['Read the NCERT chapter, then solve all in-text and exercise questions.','Make short notes and formula or date sheets.','Tick "Study" the day you finish a chapter.'],.5],
   ['Practise','Question-by-question work',['Solve NCERT exemplar and chapter-wise questions.','Attempt CBSE sample papers by subject.','Tick "Practise" once you can solve without looking.'],.2],
   ['Revise','Second and third pass',['Revise from your own notes only.','Redo the questions you got wrong.','Tick "Revise" when a chapter feels easy.'],.2],
   ['Mock tests','Full papers in exam timing',['One full sample paper per day in 3 hours.','Check with the marking scheme and fix weak spots.','Sleep well and keep the last two days light.'],.1]];
  let acc=0;const t=new Date(new Date().toDateString());
  const phases=base.map((p,i)=>{let when=Math.round(p[3]*100)+'% of your time';
    if(dl>0){const n=Math.max(1,Math.round(dl*p[3])),a=new Date(+t+acc*864e5);acc+=n;when=`${fmt(a)} to ${fmt(new Date(+t+(acc-1)*864e5))} · ${n} days`}
    return fold('ph-'+i,`<span class="step-no">${i+1}</span><span class="grow"><b>${p[0]}</b><small>${when}</small></span>`,`<p><b>${p[1]}</b></p><ul>${p[2].map(x=>`<li>${x}</li>`).join('')}</ul>`,i===0)}).join('');
  const rem=mine().map(s=>{const x=stat(s),todo=x.n-x.full;return`<a class="lr" href="#${s.id}" style="--sc:${s.color}"><div><b>${s.name}</b><small>${todo} of ${x.n} chapters left${dl>0?` · ${(todo/dl*7).toFixed(1)} per week needed`:''}</small><span class="bar"><i style="width:${x.pct}%"></i></span></div><b>${x.pct}%</b></a>`}).join('');
  return planSeg('roadmap')+title('Roadmap',dl>0?`${dl} days until ${fmt(new Date(S.exam+'T00:00:00'))}. Phases are scaled to your date.`:'Set your exam date on the Home page to scale this plan to your calendar.')+
  `<div class="stack">${phases}</div><h2 class="h">Where you stand</h2><section class="list glass">${rem}</section>`;
};

/* ---------- Papers ---------- */
let QB='';
paperRows=sid=>PAPERS[sid].sqp.map(([n,a,b])=>row(esc(n),'2026-27',ext('Paper',a,'mini solid')+ext('Marking scheme',b))).join('');
const pyqRows=sid=>PAPERS[sid].pyq.map(([n,u])=>row(esc(n),'',ext(/\.pdf$/.test(u)?'PDF':'ZIP',u))).join('');
const ZIP='<p class="foot">CBSE publishes most previous year papers as a ZIP for each exam. Open the ZIP on your phone or computer to get the PDFs. These links go straight to the official files on cbse.gov.in.</p>';
qbank=function(){
  if(!mine().some(s=>s.id===QB))QB=mine()[0].id;
  const s=SUBJECTS.find(x=>x.id===QB),P=PAPERS[QB];
  const links=[['Sample question papers 2026-27','Latest SQPs and marking schemes for the 2027 board exam, all subjects.',SQP],['Syllabus and curriculum','Official curriculum PDFs: pattern, marks per unit and internal assessment.',CBSE],['Science curriculum PDF','Direct link to the Class 10 Science syllabus for 2026-27.',SCI_SYL],['Main CBSE site','Date sheets, circulars and notices for board exams.','https://www.cbse.gov.in/']];
  return title('Papers','Every paper is hosted by CBSE.')+pills('data-qb',QB)+
  `<section class="list glass"><h3>Sample paper</h3>${paperRows(QB)}${P.sqpNote?`<p class="foot">${esc(P.sqpNote)}</p>`:''}</section>`+
  fold('pyq',`<span class="grow"><b>Previous year papers (PYQ)</b><small>${s.name} · ${P.pyq.length} downloads</small></span>`,pyqRows(QB)+ZIP+`<a class="mini" href="#insights/${QB}/papers">Open in Insights</a>`,true)+
  fold('qhow','<span class="grow"><b>How to practise a paper</b></span>','<ol><li>Open the sample question papers page.</li><li>Choose your subject (Hindi A, English Language &amp; Literature, Mathematics Standard or Basic, Science, IT 402, Social Science).</li><li>Download both the paper and its marking scheme.</li><li>Solve in 3 hours, then check with the scheme.</li></ol>')+
  fold('qlinks','<span class="grow"><b>Official CBSE links</b></span>',links.map(([a,b,u])=>row(a,b,ext('Open',u))).join('')+`<p><b>Sample paper list by subject</b></p><div class="la">${SUBJECTS.map(x=>ext(short(x),SQP)).join('')}</div><p class="foot">All six open the same CBSE class X page, where each subject has its own paper and marking scheme.</p>`)+
  `<p class="foot">This site only links to CBSE. If a link moves, search "CBSE Academic sample question papers class X" and use the cbseacademic.nic.in result.</p>`;
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-qb]');if(b){QB=b.dataset.qb;route()}});

/* ---------- Insights ---------- */
const oIns=insights;
insights=function(sid,tab){
  if(!sid||!INS[sid])return title('Exam insights','Pattern, important topics, trends and PDFs')+
    `<section class="list glass">${mine().map(s=>{const d=INS[s.id],a=d.ch.filter(c=>c.t==='A').length;return`<a class="lr" href="#insights/${s.id}/pattern" style="--sc:${s.color}"><div><b><i class="dot"></i>${s.name}</b><small>${d.ch.length} chapters analysed · ${a} must-do</small></div><span class="chev">›</span></a>`}).join('')}</section>`+
    fold('ihow','<span class="grow"><b>How to use Insights</b></span>','<ol><li>Pick a subject.</li><li>See the paper pattern and which chapters carry the most marks.</li><li>Open a chapter to see what was asked, how often, and how to prepare it.</li><li>Use Must-do topics for the last weeks, and download papers and PYQs.</li></ol>')+
    `<p class="foot">This analysis is compiled by BoardReady from the CBSE blueprint and the pattern of recent board and sample papers. Marks are typical ranges, not official figures, and CBSE can change the pattern. Always check the latest sample paper and syllabus.</p>`;
  const tmp=document.createElement('div');tmp.innerHTML=oIns(sid,tab);
  const s=SUBJECTS.find(x=>x.id===sid),cur=['pattern','chapters','must','papers'].includes(tab)?tab:'pattern';
  tmp.querySelector('.chips').outerHTML=pills('',sid,o=>`#insights/${o.id}/${cur}`);
  tmp.querySelector('.subj-head').outerHTML=title(s.name,`${INS[sid].ch.length} chapters analysed · <a href="#insights">All subjects</a>`);
  const seg=tmp.querySelector('.itabs');seg.className='seg itabseg';
  seg.querySelectorAll('a').forEach(a=>{a.className='';a.textContent={'Paper pattern':'Pattern','Must-do topics':'Must-do','Papers (PDF)':'Papers'}[a.textContent]||a.textContent});
  return tmp.innerHTML;
};
insPattern=function(s){
  const d=INS[s.id],p=d.pattern,umax=Math.max(...p.units.map(u=>u[1]));
  const chs=d.ch.map(c=>[c.n,avgM(c.m),c.t]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]),cmax=Math.max(...chs.map(x=>x[1]));
  const h=(a,b)=>`<span class="grow"><b>${a}</b><small>${b}</small></span>`;
  return fold('p-table-'+s.id,h('Question paper pattern',p.rows.length+' rows'),`<p>${esc(p.note)}</p><div class="tbl"><table><thead><tr><th>Section</th><th>Type of question</th><th>Questions × marks</th><th>Marks</th></tr></thead><tbody>${p.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,true)+
   fold('p-unit-'+s.id,h('Marks by unit','approximate'),p.units.map(u=>insBar(u[0],u[1],umax)).join(''),true)+
   fold('p-ch-'+s.id,h('Chapter weightage','typical marks · shade = priority'),chs.map(x=>insBar(x[0],x[1],cmax,x[2])).join(''))+
   fold('p-tr-'+s.id,h('Trends from recent papers',d.trend.length+' points'),`<ul>${d.trend.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`);
};
insMust=function(s){
  const d=INS[s.id],hi=s.hi?'hi':'';
  return fold('m-about','<span class="grow"><b>About must-do topics</b></span>',`<p>These chapters carry the most marks and their topics have appeared in almost every recent paper. No one can promise a particular question, so treat this as "very high chance", and still cover the rest. Videos open YouTube search for that chapter. Channels that cover the CBSE syllabus well: ${esc(d.channels)}.</p>`)+
  d.ch.filter(c=>c.t==='A').sort((a,b)=>avgM(b.m)-avgM(a.m)).map((c,i)=>{const t=c.hot.filter(h=>h.f===3);
    return fold('m-'+s.id+i,`<span class="grow"><b class="${hi}">${esc(c.n)}</b><small>${/\d/.test(c.m)?esc(c.m)+' marks':esc(c.m)}</small></span>`,
    `<ul class="hot">${(t.length?t:c.hot.filter(h=>h.f>=2)).map(h=>topicLi(s,h)).join('')}</ul>${c.prep?`<p class="${hi}"><b>How to prepare:</b> ${esc(c.prep)}</p>`:''}${vids(s,c)}`,i===0)}).join('');
};
insPapers=function(s){
  const P=PAPERS[s.id];
  return`<section class="list glass"><h3>Sample paper 2026-27</h3>${paperRows(s.id)}${P.sqpNote?`<p class="foot">${esc(P.sqpNote)}</p>`:''}</section>`+
   fold('ip-'+s.id,`<span class="grow"><b>Previous year papers (PYQ)</b><small>${P.pyq.length} downloads</small></span>`,pyqRows(s.id)+ZIP,true)+
   `<section class="list glass">${row('Detailed syllabus 2026-27','',ext('PDF',SYL[s.id]))}</section>`;
};

/* ---------- Account: fold the long sections (same forms and buttons inside) ---------- */
function tidyAccount(){
  if(page()[0]!=='account'||!USER)return;
  document.querySelectorAll('#view section.auth').forEach(sec=>{
    const h=sec.querySelector(':scope>h2');if(!h)return;
    const name=h.textContent,key='acc-'+name,d=document.createElement('details');d.className='fold glass auth-fold';d.dataset.f=key;
    d.open=key in OPEN?OPEN[key]:(name==='Username'||name==='Profile'||(name==='Sign-in'&&!USER.hasGoogle));
    d.innerHTML=`<summary><span class="grow"><b>${name}</b></span></summary><div class="fbody"></div>`;
    h.remove();d.lastChild.append(...sec.childNodes);sec.replaceWith(d);
  });
}
const page=()=>(location.hash||'#home').slice(1).split('/');
const oRoute=route;
route=function(){oRoute();const h=page()[0];$view().dataset.page=h;tidyAccount();if(document.querySelector('.auth-fold'))renderGoogle()};
const $view=()=>document.getElementById('view');
route();
})();

/* ========== activity tracking (read by the admin site) ========== */
(function(){
const q=[];
async function flush(){if(!q.length||typeof TOKEN==='undefined'||!TOKEN)return;const ev=q.splice(0,20);
  try{await fetch('/api/activity',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',Authorization:'Bearer '+TOKEN},body:JSON.stringify({events:ev})})}catch(e){}}
const track=(t,d)=>{if(typeof TOKEN==='undefined'||!TOKEN)return;q.push({t,d:String(d||'').slice(0,120)});if(q.length>=15)flush()};
let lastHash='';const view=()=>{if(location.hash!==lastHash){lastHash=location.hash;track('view',location.hash||'#home')}};
addEventListener('hashchange',view);setTimeout(view,2500);
setInterval(flush,10000);addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('#tgo'))track('timer',T.end?'started':'paused');
  else if(t.closest('#treset'))track('timer','reset');
  else if(t.closest('#find'))track('search','opened search');
  else{const g=t.closest('[data-goto]');if(g)track('open_chapter',g.dataset.goto)}});
})();

/* ========== welcome page for new students (shown to signed-out visitors) ========== */
(function(){
const GUEST='boardready.guest';
const isGuest=()=>{try{return localStorage.getItem(GUEST)==='1'}catch(e){return false}};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${{book:'M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14',plan:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',paper:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-4 4-6 8-6s7 2 8 6',check:'M5 12l5 5 9-10'}[n]}"/></svg>`;
const cta=(where)=>GCID?`<div class="gwrap"><div data-gbtn="login" class="gbtn"></div></div>`:`<a class="btn" href="#account">Sign in</a>`;
const FEATURES=[
 ['book','Chapter tracker','Every chapter of all six subjects with three steps each: Study, Practise, Revise. Tick them off and watch your progress rings fill.'],
 ['plan','Roadmap and exam schedule','A study plan scaled to your exam date, plus the CBSE date sheet with free days between papers.'],
 ['chart','Exam insights','Paper pattern, marks by unit, chapter weightage and the topics that come up again and again.'],
 ['paper','Sample papers and PYQs','Direct links to official CBSE sample papers, marking schemes and previous year papers.'],
 ['search','Search and today\'s target','Jump to any chapter in seconds. Each day, see the next chapters worth finishing.'],
 ['user','Saved to your account','Sign in with Google and continue on any phone or laptop. Your streak, focus timer and themes are built in.']];
const FAQ=[
 ['Is BoardReady free?','Yes. Creating an account and using every feature is free.'],
 ['Do I need an account?','No. You can start without one and your ticks are saved on this device. An account keeps them safe and lets you use any device.'],
 ['What do you store about me?','Only your name, email and profile picture from Google, plus the progress you tick. We never see your Google password. Read the Privacy Policy for details.'],
 ['Is this the official CBSE app?','No. BoardReady is an independent study tracker. Chapter lists follow the NCERT books, and papers link to cbse.gov.in. Always check the latest syllabus on the official site.'],
 ['Does it work on my phone?','Yes. It is built for phones first, with a bottom navigation bar, and also works on laptops.']];
function landing(){
  const dl=daysLeft(),n=SUBJECTS.reduce((a,s)=>a+items(s).length,0);
  return`<section class="glass l-hero"><span class="l-tag">CBSE Class 10 · 2027 Boards</span>
    <h1>Be board ready, one chapter at a time.</h1>
    <p>Track every chapter, follow a plan built around your exam date, and see what is most likely to be asked. Free for every student.</p>
    <div class="l-cta">${cta()}<button type="button" class="mini" id="guest">Continue without an account</button></div>
    ${dl>0?`<div class="l-count"><b>${dl}</b><span>days until your first board exam<br><small>${fmt(new Date(S.exam+'T00:00:00'))}</small></span></div>`:''}</section>
  <div class="l-stats glass"><div><b>6</b><span>subjects</span></div><div><b>${n}</b><span>chapters</span></div><div><b>3</b><span>steps per chapter</span></div><div><b>4</b><span>study phases</span></div></div>
  <h2 class="h">Everything you need</h2>
  <div class="l-grid">${FEATURES.map(([i,t,d])=>`<article class="glass l-f"><span class="l-ic">${ic(i)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
  <h2 class="h">How it works</h2>
  <ol class="l-steps">${[['Sign in with Google','One tap, no password to remember.'],['Pick your subjects','Choose what you study, or keep all six.'],['Tick as you go','Study, Practise, Revise. Your plan and progress update by themselves.']].map(([t,d],i)=>`<li class="glass"><b>${i+1}</b><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
  <h2 class="h">Subjects covered</h2>
  <div class="pills l-pills">${SUBJECTS.map(s=>`<span style="--sc:${s.color}"><i></i>${s.name} · ${items(s).length}</span>`).join('')}</div>
  <h2 class="h">Board exam dates</h2>
  <section class="glass list">${SCHED.map(([id,d,t,label])=>{const s=SUBJECTS.find(x=>x.id===id),dt=new Date(d+'T00:00:00');return`<div class="lr" style="--sc:${s.color}"><div><b><i class="dot"></i>${s.name}</b><small>${t}</small></div><b>${dt.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}</b></div>`}).join('')}</section>
  <p class="foot">Dates follow the CBSE Class 10 date sheet released in November 2026. Always confirm on cbse.gov.in.</p>
  <h2 class="h">Questions</h2>
  <div class="stack">${FAQ.map(([q,a])=>`<details class="fold glass"><summary><span class="grow"><b>${q}</b></span></summary><div class="fbody"><p>${a}</p></div></details>`).join('')}</div>
  <section class="glass l-end"><h2>Ready to start?</h2><p>Sign in and your first chapter is one tap away.</p>${cta()}<button type="button" class="mini" id="guest2">Continue without an account</button></section>`;
}
const h0=home;
home=function(){return(!USER&&(!isGuest()||location.hash==='#welcome'))||location.hash==='#welcome'?landing():h0()};
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('#guest,#guest2')){try{localStorage.setItem(GUEST,'1')}catch(x){}location.hash==='#home'?route():(location.hash='#home')}
  if(t.id==='logout'){try{localStorage.removeItem(GUEST)}catch(x){}}});
/* signing in should never leave the visitor staring at the welcome page */
const o=route;route=function(){if(USER&&location.hash==='#welcome')location.hash='#home';o()};
route();
})();