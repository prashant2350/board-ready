/* BoardReady UI layer: new navbars, home, subject page, themes, search, streak and timer.
   It replaces some functions from index.html, so it must load after the inline script. */
(function(){
const root=document.documentElement,$=id=>document.getElementById(id);
const P={home:'M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6',plan:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',book:'M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14',chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',paper:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',palette:'M12 3a9 9 0 1 0 0 18c2 0 2-1 1.5-2.5S14 16 16 16h2c2 0 3-1 3-4a9 9 0 0 0-9-9zM7.5 11h.01M10 7.5h.01M15 7.5h.01',down:'M6 9l6 6 6-6',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-4 4-6 8-6s7 2 8 6'};
const icon=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const SYM={hindi:'अ',english:'Aa',maths:'π',science:'⚛\uFE0E',it:'</>',sst:'§'};

/* ---------- saved preferences (this device) ---------- */
let UI={palette:'indigo',mode:'',subjectColor:true,days:[],last:null};
try{Object.assign(UI,JSON.parse(localStorage.getItem('boardready.ui')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('boardready.ui',JSON.stringify(UI))}catch(e){}};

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
  const d=isDark(),p=PAL[UI.palette]||PAL.indigo,[h,a]=page(),s=UI.subjectColor&&SUBJECTS.find(x=>x.id===(h==='insights'?a:h));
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
const themeHtml=()=>`<h3>Colour theme</h3><div class="swatches">${Object.entries(PAL).map(([k,p])=>`<button type="button" class="sw" data-pal="${k}" aria-pressed="${UI.palette===k}"><i style="background:linear-gradient(135deg,${p[3]},${p[6]})"></i>${p[0]}</button>`).join('')}</div>
 <div class="seg">${[['','Auto'],['light','Light'],['dark','Dark']].map(([k,l])=>`<button type="button" data-mode="${k}" aria-pressed="${UI.mode===k}">${l}</button>`).join('')}</div>
 <label class="chk2"><input type="checkbox" id="subcol" ${UI.subjectColor?'checked':''}>Use each subject's colour on its pages</label>`;

/* ---------- navbars ---------- */
const section=h=>['schedule','roadmap'].includes(h)?'plan':SUBJECTS.some(s=>s.id===h)?'study':['insights','question-bank','account','admin'].includes(h)?h:'home';
const cur=(a,b)=>a===b?'aria-current="page"':'';
function drawNav(){
  const h=page()[0],c=section(h);
  $('nav').innerHTML=`<span id="slider"></span><a href="#home" ${cur(c,'home')}>Home</a><button type="button" id="subbtn" aria-haspopup="true" ${cur(c,'study')}>Subjects ${icon('down')}</button><a href="#schedule" ${cur(c,'plan')}>Plan</a><a href="#insights" ${cur(c,'insights')}>Insights</a><a href="#question-bank" ${cur(c,'question-bank')}>Papers</a>${USER&&USER.isAdmin?`<a href="#admin" ${cur(c,'admin')}>Admin</a>`:''}`;
  moveSlider();
  const item=(id,ic,l,k)=>`<a href="#${id}" ${cur(c,k)}>${icon(ic)}${l}</a>`;
  $('tabs').innerHTML=`<div class="dock">${item('home','home','Home','home')}${item('schedule','plan','Plan','plan')}<span>Study</span>${item('insights','chart','Insights','insights')}${item('question-bank','paper','Papers','question-bank')}</div><button type="button" class="fab" id="fab" aria-label="Study: choose a subject">${icon('book')}</button>`;
}
let lastPill=null;
function moveSlider(){
  const a=document.querySelector('#nav [aria-current]'),s=$('slider');if(!s)return;
  const to=a&&a.offsetWidth?[a.offsetLeft,a.offsetWidth]:null;
  const put=v=>{s.style.transform=`translateX(${v[0]}px)`;s.style.width=v[1]+'px'};
  if(lastPill){s.style.transition='none';put(lastPill);s.offsetWidth;s.style.transition=''}
  if(to){put(to);lastPill=to}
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