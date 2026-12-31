{
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap=s=>s?s[0].toUpperCase()+s.slice(1):'';
const TOPIC={shape:['Shape of the shot','What leaves the barrel: how many lines, how wide, in which direction.'],rhythm:['Trigger and rhythm','How the gun fires: bursts, holding, one big shot, a beat you learn.'],feed:['Magazine and reload','The pause is part of the gun. These change when it comes and what it gives.'],
effect:['What the shot does','Bounces, jumps, splits, pushes, slows, and what stays behind on the ground. The three faction themes live here.'],handling:['You and the gun','Weight, sight, movement, and what your own body adds or pays.'],
cards:['Cards and levels','How an offer is made, what luck may decide and how a gun gets its big moments.'],match:['Fair for all 48','Rules around the guns that keep one strong player from running away with the match.']};
const FIRST=['Borderlands','SYNTHETIK','Deep Rock Galactic','Hunt: Showdown','ROUNDS'];
let ideas=[],guns=[],combos=[],pacing=[],lessons=[],byId={},topic='',shown=40;
const marks={};
let db=null;
const KEY='shamble-marks';
const local=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(marks))}catch{}};
Object.assign(marks,local());

const said=t=>{$('#saved').textContent=t};
const busy={},again={};
async function save(id){                     // one write at a time per idea; a newer choice waits for its turn
  keep(); if(!db) return;
  if(busy[id]){again[id]=1;return}
  busy[id]=1;
  try{const m=marks[id]; m&&(m.v||m.note)?await db.doc('marks/'+id).set({v:m.v||'',note:m.note||'',at:new Date().toISOString()}):await db.doc('marks/'+id).delete();
    said('Saved. I can read your marks, so you do not have to send anything.')}
  catch(e){said('This mark is kept in your browser only: saving to the page did not work just now.')}
  busy[id]=0; if(again[id]){again[id]=0;save(id)}
}
function tally(){
  const n={love:0,maybe:0,no:0}; for(const i of ideas){const v=marks[i.id]?.v; if(v) n[v]++}
  for(const k in n) $('#n-'+k).textContent=n[k];
  if(ideas.length) $('#n-open').textContent=`${ideas.length-n.love-n.maybe-n.no} of ${ideas.length} open`;
}
function paint(id){const el=document.getElementById('i-'+id); if(!el) return; const v=marks[id]?.v||''; el.dataset.v=v; el.querySelectorAll('.marks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===v))}

const adv=i=>({yes:'Fits.',maybe:'Maybe.',no:'Does not fit.'}[i.r])+' '+cap(i.fit.replace(/^(yes|maybe|no)[^:]{0,14}:\s*|^(yes|maybe|no),?\s*/,''));
const list=a=>(a||[]).map(x=>`<button class="link" data-go="${esc(x)}">${esc(byId[x]?.name||x)}</button>`).join('<br>');
const more=i=>`<dl>
<div><dt>From above you see</dt><dd>${esc(i.above)}</dd></div><div><dt>The one who gets hit</dt><dd>${esc(i.victim&&i.victim!=='-'?i.victim:'Nothing to see or do about it')}</dd></div>
${i.breaks?`<div><dt>Touches something you decided</dt><dd>${esc(i.breaks)}</dd></div>`:''}
<div><dt>Four checks</dt><dd>Visible from high up: ${esc(i.see)}<br>Fair to the one hit: ${esc(i.fair)}<br>Changes how you play: ${esc(i.changes)}<br>With 48 players: ${esc(i.crowd)}</dd></div>
<div><dt>Work to build</dt><dd>${esc(cap((i.build||[]).join(', ')))}. ${esc(cap(i.layer))}, ${esc(i.part)}. For ${esc((i.fam||[]).join(', '))}</dd></div>
${i.works?`<div><dt>Works well with</dt><dd>${list(i.works)}</dd></div>`:''}${i.clash?`<div><dt>Clashes with</dt><dd>${list(i.clash)}</dd></div>`:''}
<div><dt>Seen in</dt><dd><ul class="seen">${i.seen.map(s=>`<li><b>${esc(s.g)}</b>, ${esc(s.n)}. ${esc(s.x)}${s.w?`<br>Worked out: ${esc(s.w)}`:''}<br><small><a href="${esc(s.u)}" target="_blank" rel="noopener">Source</a>, ${esc(s.d)}</small></li>`).join('')}</ul></dd></div>
<div><label for="note-${i.id}"><b>Your note</b></label><input id="note-${i.id}" data-note="${i.id}" maxlength="400" placeholder="For example: only for the Soviets" value="${esc(marks[i.id]?.note||'')}"></div></dl>`;
const cardOf=i=>{const v=marks[i.id]?.v||'',g=[...new Set(i.seen.map(s=>s.g))];
return `<article class="idea" id="i-${i.id}" data-r="${i.r}" data-v="${v}"><div class="pic">${glyph(i.id)}</div><div class="body"><h3>${esc(i.name)}</h3><p>${esc(i.play)}</p>
<div class="gp"><b class="up" aria-label="You gain">+</b><span>${esc(i.gain)}</span><b class="dn" aria-label="You pay">&minus;</b><span>${esc(i.price)}</span></div>
<p class="adv"><b>My advice:</b> ${esc(adv(i))}</p>
<div class="marks" role="group" aria-label="Your mark for ${esc(i.name)}">${['love','maybe','no'].map(m=>`<button data-m="${m}" data-id="${i.id}" aria-pressed="${m===v}">${cap(m)}</button>`).join('')}</div>
<details data-id="${i.id}"><summary>${g.length===1?'Seen in '+esc(g[0]):`Seen in ${g.length} games`}, and the details</summary></details></div></article>`};

const F=['q','f-fam','f-game','f-fit','f-build','f-layer','f-mark'];
function hits(ignoreTopic){
  const v=Object.fromEntries(F.map(k=>[k,$('#'+k).value])), q=v.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return ideas.filter(i=>(ignoreTopic||!topic||i.topic===topic)&&(!v['f-fam']||(i.fam||[]).includes(v['f-fam']))&&(!v['f-fit']||i.r===v['f-fit'])&&(!v['f-build']||(i.build||[]).includes(v['f-build']))&&(!v['f-layer']||i.layer===v['f-layer'])
   &&(!v['f-game']||(v['f-game']==='first'?i.seen.some(s=>FIRST.includes(s.g)):i.seen.some(s=>s.g===v['f-game'])))
   &&(!v['f-mark']||(v['f-mark']==='open'?!marks[i.id]?.v:marks[i.id]?.v===v['f-mark']))&&q.every(w=>i.hay.includes(w)));
}
function chips(){
  const all=hits(true); $('#topics').innerHTML=[['','Everything']].concat(Object.entries(TOPIC).map(([k,t])=>[k,t[0]])).map(([k,n])=>`<button data-t="${k}" aria-pressed="${k===topic}">${n}<span>${k?all.filter(i=>i.topic===k).length:all.length}</span></button>`).join('');
}
function draw(){
  const h=hits(); chips();
  $('#count').textContent=h.length?`${h.length} ${h.length===1?'idea':'ideas'}, best fit for your game first`:'Nothing matches. Clear a filter to see more.';
  $('#ideas').innerHTML=Object.entries(TOPIC).map(([k,t])=>{const a=h.filter(i=>i.topic===k); return a.length?`<section class="group"><h2>${t[0]}</h2><p>${t[1]}</p><div class="grid">${a.map(cardOf).join('')}</div></section>`:''}).join('');
}
function goTo(id){
  let el=document.getElementById('i-'+id);
  if(!el){F.forEach(k=>$('#'+k).value='');topic='';draw();el=document.getElementById('i-'+id)}
  el.scrollIntoView({block:'center'}); el.querySelector('.marks button').focus({preventScroll:true});
}

const DIM=[['Whole shot','damage'],['Fire rate','rate'],['Magazine','mag'],['Reload time','reload'],['Range','range']];
const barsOf=a=>a?`<div class="bars">${DIM.map(([n,k],j)=>{const r=a[j]; if(r==null||r<=0) return ''; const p=Math.max(-1,Math.min(1,Math.log2(r)/3))*50, good=k==='reload'?r<=1:r>=1;
  return `<div><span>${n}</span><i style="--l:${p<0?50+p:50}%;--w:${Math.max(Math.abs(p),.6)}%;--c:${good?'var(--blue)':'var(--shot)'}"></i><span>${r>=10?Math.round(r):r.toFixed(2).replace(/0$/,'')}&times;</span></div>`}).join('')}</div>`:'<div class="bars"><small>No numbers to compare in the source.</small></div>';
function drawGuns(){
  const q=$('#gq').value.trim().toLowerCase().split(/\s+/).filter(Boolean),g=$('#g-game').value,f=$('#g-fam').value,c=$('#g-cmp').value;
  const h=guns.filter(x=>(!g||(g==='first'?FIRST.includes(x.g):x.g===g))&&(!f||x.f===f)&&(c==='x'||x.v)&&q.every(w=>x.hay.includes(w)));
  const rich=x=>x.st===x.n&&c==='x'?-1:(x[c]||[]).filter(r=>r!=null).length; h.sort((a,b)=>rich(b)-rich(a)||a.g.localeCompare(b.g));   // guns with numbers first
  $('#gcount').textContent=`${h.length} guns and versions`;
  $('#guns').innerHTML=h.slice(0,shown).map(x=>`<article class="gunrow"><div><h3>${esc(x.n)}</h3><small>${esc(x.g)}, ${esc(x.f)}${x.of?', version of '+esc(x.of):x.st===x.n?', the starter':''}${x.lv?', '+esc(x.lv):''}</small><p>${esc(x.p)}</p><small><a href="${esc(x.u)}" target="_blank" rel="noopener">Source</a>, ${esc(x.d)}</small></div>${x.st===x.n&&c==='x'?'<div class="bars"><small>This is the plain gun the others are measured against.</small></div>':barsOf(x[c])}</article>`).join('');
  $('#gmore').hidden=h.length<=shown;
}
function drawCombos(){
  const q=$('#cq').value.trim().toLowerCase().split(/\s+/).filter(Boolean),k=$('#c-kind').value,g=$('#c-game').value;
  const h=combos.filter(x=>(!k||x.k===k)&&(!g||(g==='first'?FIRST.includes(x.g):x.g===g))&&q.every(w=>x.hay.includes(w)));
  $('#ccount').textContent=`${h.length} combinations`;
  $('#combos').innerHTML=h.map(x=>`<article class="combo"><div><h3>${esc(x.a)} <span>+</span> ${esc(x.b)}</h3><small>${esc(x.g)}, ${esc(x.k)}. <a href="${esc(x.u)}" target="_blank" rel="noopener">Source</a>, ${esc(x.d)}</small></div><div><p>${esc(x.r)}</p><p>${esc(x.w)}</p><p><b>Price:</b> ${esc(x.p||'none given')}</p><p><b>How you find out:</b> ${esc(x.h||'not told')}</p></div></article>`).join('');
}
const PL=[['levels','Levels'],['choices','Choices each time'],['luck','Fixed or random'],['tools','Tools against bad luck'],['time','Time between steps'],['run','Length of a run'],['lost','Lost when you die'],['catch','Catching up']];
function drawPacing(){
  const g=$('#p-game').value;
  $('#pacing').innerHTML=pacing.filter(x=>!g||(g==='first'?FIRST.includes(x.g):x.g===g)).map(x=>`<article class="pace"><h3>${esc(x.g)}</h3><dl>${PL.map(([k,n])=>x[k]?`<div><dt>${n}</dt><dd>${esc(x[k])}</dd></div>`:'').join('')}</dl>${x.note?`<p class="note">${esc(x.note)}</p>`:''}<small><a href="${esc(x.u)}" target="_blank" rel="noopener">Source</a>, ${esc(x.d)}</small></article>`).join('');
}
// ---- lessons: small pictures and bars, every bar carries its own number
const fig={
  bars:f=>`<div class="lbars${f.ref?' ref':''}" style="--ref:${(f.ref||0)/f.max*100}%">${f.rows.map(r=>`<div><span>${esc(r.n)}</span><i><b class="h${r.hot}" style="width:${r.v/f.max*100}%"></b></i><strong>${esc(r.t)}</strong></div>`).join('')}</div>`,
  pics:f=>`<div class="pics">${f.items.map(([g,n,t])=>`<div><div class="pic">${glyph(g)}</div><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</div>`,
  stairs:f=>`<div class="stairs">${f.steps.map(([n,t],i)=>`<div style="--h:${[22,46,120][i]}px"><b>${esc(n)}</b><span>${esc(t)}</span><i></i></div>`).join('')}</div>`,
  gun:()=>`<svg class="places" viewBox="0 0 420 210" role="img" aria-label="A shotgun with five places: stock, trigger, feed, load and barrel"><path class="gb" d="M22 104l64-14h70v-12h236v14H262v16h-54v10h-26l-10 34h-24l8-34H92l-62 22z"/><path class="gt" d="M214 108h92v14h-92z"/>
${[['Stock',52,166,52,132],['Trigger',160,196,160,150],['Feed',262,166,262,124],['Load',220,34,220,84],['Barrel',352,34,352,78]].map(([n,x,y,a,b])=>`<path class="gl" d="M${x} ${y>100?y-18:y+6}L${a} ${b}"/><circle class="gd" cx="${a}" cy="${b}" r="6"/><text x="${x}" y="${y}" text-anchor="middle">${n}</text>`).join('')}</svg>`};
function drawLessons(){
  let last=''; $('#lessons').innerHTML=lessons.map(l=>`${l.group!==last?`<h2 class="lg">${esc(last=l.group)}</h2>`:''}<article class="lesson" id="l-${l.id}"><div class="say"><h3>${esc(l.title)}</h3>${l.text.map(t=>`<p>${esc(t)}</p>`).join('')}<p class="you"><b>For your game</b>${esc(l.you)}</p></div>
<figure><figcaption>${esc(l.fig.cap)}</figcaption>${fig[l.fig.k](l.fig)}${l.note?`<small>${esc(l.note)}</small>`:''}</figure>
<div class="from"><p><b>Read it yourself:</b> ${l.src.map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a>`).join(', ')}</p><p><b>Ideas to mark:</b> ${l.ideas.map(i=>`<a href="#i-${i}" data-go="${i}">${esc(byId[i]?.name||i)}</a>`).join(', ')}</p></div></article>`).join('');
}
const opts=(a,all)=>`<option value="">${all}</option>`+a.map(x=>`<option value="${esc(x)}">${esc(cap(x))}</option>`).join('');
const games=a=>{const u=[...new Set(a)].sort((x,y)=>x.localeCompare(y)); return `<option value="">All games</option><option value="first">The first five games</option>`+u.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')};

function tab(id){document.querySelectorAll('#tabs button').forEach(b=>{const on=b.id==='t-'+id; b.setAttribute('aria-selected',on); b.tabIndex=on?0:-1; $('#p-'+b.id.slice(2)).hidden=!on})}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button'); if(b) tab(b.id.slice(2))});
$('#tabs').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key]; if(!d) return; const b=[...document.querySelectorAll('#tabs button')],n=b[(b.indexOf(document.activeElement)+d+b.length)%b.length]; n.focus(); tab(n.id.slice(2))});
$('#topics').addEventListener('click',e=>{const b=e.target.closest('button'); if(b){topic=b.dataset.t;draw();document.querySelector(`#topics [data-t="${topic}"]`).focus()}});
let wait; F.forEach(k=>$('#'+k).addEventListener('input',()=>{clearTimeout(wait);wait=setTimeout(draw,k==='q'?160:0)}));
$('#clear').addEventListener('click',()=>{F.forEach(k=>$('#'+k).value='');topic='';draw()});
$('#ideas').addEventListener('click',e=>{
  const b=e.target.closest('.marks button'),l=e.target.closest('[data-go]');
  if(l) return goTo(l.dataset.go);
  if(!b) return; const id=b.dataset.id,m=marks[id]||(marks[id]={v:'',note:''}); m.v=m.v===b.dataset.m?'':b.dataset.m; paint(id); tally(); save(id);
});
$('#ideas').addEventListener('toggle',e=>{const d=e.target; if(d.open&&!d.querySelector('dl')) d.insertAdjacentHTML('beforeend',more(byId[d.dataset.id]))},true);
$('#ideas').addEventListener('change',e=>{const id=e.target.dataset?.note; if(!id) return; const m=marks[id]||(marks[id]={v:'',note:''}); m.note=e.target.value.trim(); save(id)});
['gq','g-game','g-fam','g-cmp'].forEach(k=>$('#'+k).addEventListener('input',()=>{shown=40;drawGuns()}));
$('#gmore').addEventListener('click',()=>{shown+=60;drawGuns()});
$('#lessons').addEventListener('click',e=>{const l=e.target.closest('[data-go]'); if(l){e.preventDefault();tab('ideas');goTo(l.dataset.go)}});
['cq','c-kind','c-game'].forEach(k=>$('#'+k).addEventListener('input',drawCombos)); $('#p-game').addEventListener('input',drawPacing);

(async()=>{
  try{[ideas,guns,combos,pacing,lessons]=await Promise.all(['ideas','guns','combinations','pacing','lessons'].map(n=>fetch('data/'+n+'.json').then(r=>{if(!r.ok) throw r.status; return r.json()})))}
  catch(e){$('#count').textContent='The tables did not load. Reload the page to try again.';return}
  for(const i of ideas){byId[i.id]=i; i.hay=[i.name,i.play,i.gain,i.price,i.above,i.fit,i.layer,i.part,...i.seen.flatMap(s=>[s.g,s.n])].join(' ').toLowerCase()}
  for(const g of guns) g.hay=[g.n,g.g,g.f,g.p,g.of,g.l,g.m].join(' ').toLowerCase();
  for(const c of combos) c.hay=Object.values(c).join(' ').toLowerCase();
  $('#lead').textContent=`${ideas.length} ways to make a gun grow, found in ${new Set(ideas.flatMap(i=>i.seen.map(s=>s.g)).filter(g=>g!=='Real guns')).size} games and in real guns, each drawn from above. Mark what you want in yours.`;
  $('#f-fam').innerHTML=opts(['shotgun','smg','rifle','machine gun','pistol'],'All guns').replace('>Smg<','>SMG<'); $('#f-layer').innerHTML=opts([...new Set(ideas.map(i=>i.layer))],'All');
  const all=[...new Set([...ideas.flatMap(i=>i.seen.map(s=>s.g)),...guns.map(g=>g.g)])],G=games(all); $('#p-game').innerHTML=games(pacing.map(p=>p.g)); $('#f-game').innerHTML=G; $('#g-game').innerHTML=games(guns.map(g=>g.g)); $('#c-game').innerHTML=games(combos.map(c=>c.g));
  $('#g-fam').innerHTML=opts([...new Set(guns.map(g=>g.f))],'All families').replace('>Smg<','>SMG<'); $('#g-fam').value='shotgun'; $('#c-kind').innerHTML=opts([...new Set(combos.map(c=>c.k))],'All kinds');
  draw(); tally(); drawGuns(); drawCombos(); drawPacing(); drawLessons();
  try{db=window.claude?await window.claude.use('db'):null}catch{db=null}
  if(!db){said('Your marks stay in this browser for now. Leave open what you do not care about.');return}
  const mine={...marks}; let first=true;
  db.collection('marks').onSnapshot(s=>{
    const got=new Set();
    s.docs.forEach(d=>{const x=d.data(); got.add(d.id); if(busy[d.id]) return; marks[d.id]={v:['love','maybe','no'].includes(x.v)?x.v:'',note:String(x.note||'')}; paint(d.id)});
    if(first&&!s.metadata?.fromCache){first=false; for(const id in mine) if(!got.has(id)&&byId[id]&&(mine[id].v||mine[id].note)) save(id)}
    keep(); tally();
  },()=>said('Your marks stay in this browser for now: the saved ones could not be read.'));
})();
}
