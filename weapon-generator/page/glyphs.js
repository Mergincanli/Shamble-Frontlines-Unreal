// Small top-down pictures, one per idea. Shooter on the left, looking right. 160 x 90.
{
const me=(x=20,y=45,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect class="gun" x="4" y="-2.5" width="15" height="5"/><circle class="me" r="8"/></g>`;
const foe=(x=134,y=45,c='')=>`<circle class="foe ${c}" cx="${x}" cy="${y}" r="8"/>`;
const L=(x1,y1,x2,y2,c='')=>`<path class="shot ${c}" d="M${x1} ${y1}L${x2} ${y2}"/>`;
const P=(d,c='')=>`<path class="shot ${c}" d="${d}"/>`;
const W=(x,y,w,h)=>`<rect class="wall" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const ring=(x,y,r,c='')=>`<circle class="ring ${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const dot=(x,y,r=3,c='')=>`<circle class="dot ${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const T=(x,y,t,c='')=>`<text class="t ${c}" x="${x}" y="${y}">${t}</text>`;
const boom=(x,y,r=13)=>{let d='';for(let i=0;i<16;i++){const q=i%2?r*.55:r,a=i*Math.PI/8;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return `<path class="boom" d="${d}Z"/>`};
const fan=(n,deg,len=105,c='',x=40,y=45,dir=0)=>{let s='';for(let i=0;i<n;i++){const a=(dir+(n>1?-deg+2*deg*i/(n-1):0))*Math.PI/180;s+=L(x,y,(x+len*Math.cos(a)).toFixed(1),(y+len*Math.sin(a)).toFixed(1),c)}return s};
const bolt=(x1,y1,x2,y2,c='')=>{const l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,n=Math.max(3,Math.round(l/11)|1),w=Math.min(6,l/6);let d=`M${x1} ${y1}`;for(let i=1;i<n;i++){const s=i%2?w:-w,q=l*(i+(i%2?.25:-.25))/n;d+=`L${(x1+ux*q-uy*s).toFixed(1)} ${(y1+uy*q+ux*s).toFixed(1)}`}return P(d+`L${x2} ${y2}`,'zap '+c)};
const arrow=(x1,y1,x2,y2,c='')=>{const a=Math.atan2(y2-y1,x2-x1),q=(o)=>`${(x2-8*Math.cos(a+o)).toFixed(1)} ${(y2-8*Math.sin(a+o)).toFixed(1)}`;return `<path class="arrow ${c}" d="M${x1} ${y1}L${x2} ${y2}M${q(.5)}L${x2} ${y2}L${q(-.5)}"/>`};
const mag=(n,full,x=70,y=30,special=-1)=>{let s='';for(let i=0;i<n;i++)s+=`<rect class="shell ${i<full?'full':''} ${i===special?'sp':''}" x="${x+i*11}" y="${y}" width="8" height="26" rx="2"/>`;return s};
const card=(x,y,c='')=>`<rect class="card ${c}" x="${x}" y="${y}" width="24" height="36" rx="3"/>`;
const bar=(x,h,c='')=>`<rect class="bar ${c}" x="${x}" y="${78-h}" width="12" height="${h}"/>`;
const heat=(v,c='')=>`<rect class="gauge" x="56" y="66" width="84" height="10" rx="3"/><rect class="hot ${c}" x="56" y="66" width="${84*v}" height="10" rx="3"/>`;
const beats=(a,y=45,hs)=>a.map((x,i)=>`<path class="shot fat" d="M${x} ${y-(hs?hs[i]:9)}V${y+(hs?hs[i]:9)}"/>`).join('');
const man=(x,y,c='')=>`<circle class="me ${c}" cx="${x}" cy="${y}" r="8"/>`;
const door=W(92,0,14,32)+W(92,58,14,32);
const rad=a=>a*Math.PI/180;
const gunshape=(x,y,c='')=>`<path class="gunshape ${c}" transform="translate(${x} ${y})" d="M0 5L11 3L16 1H30V2H56V6H50V10H32V7H29V10H26L29 19H22L18 10H14L2 15Z"/>`;
const plus=(x,y,s=7)=>`<path class="sign" d="M${x-s} ${y}h${2*s}M${x} ${y-s}v${2*s}"/>`;
const minus=(x,y,s=7)=>`<path class="sign" d="M${x-s} ${y}h${2*s}"/>`;
const eq=(x,y,s=7)=>`<path class="sign" d="M${x-s} ${y-4}h${2*s}M${x-s} ${y+4}h${2*s}"/>`;
const times=(x,y,s=7)=>`<path class="sign" d="M${x-s} ${y-s}l${2*s} ${2*s}M${x+s} ${y-s}l${-2*s} ${2*s}"/>`;
const to=(x,y)=>arrow(x-9,y,x+9,y),up=(x,y)=>arrow(x,y+10,x,y-10);
const snow=(x,y,r=9)=>`<path class="ice" d="${[0,60,120].map(a=>{const c=r*Math.cos(rad(a+90)),s=r*Math.sin(rad(a+90));return `M${(x-c).toFixed(1)} ${(y-s).toFixed(1)}L${(x+c).toFixed(1)} ${(y+s).toFixed(1)}`}).join('')}"/>`;
const key=(x,y,t)=>`<rect class="key" x="${x-12}" y="${y-13}" width="24" height="26" rx="5"/><text class="t" x="${x}" y="${y+7}" text-anchor="middle">${t}</text>`;
const out=(x,y,r=8,mine)=>`<circle class="${mine?'me':'foe'} gone" cx="${x}" cy="${y}" r="${r}"/><path class="cross" d="M${x-r*.5} ${y-r*.5}l${r} ${r}M${x+r*.5} ${y-r*.5}l${-r} ${r}"/>`;
const dash=(a,l,c='',y=45)=>a.map(x=>L(x,y,x+l,y,c)).join('');
const star=(x,y,s=.8)=>`<path class="star" transform="translate(${x} ${y}) scale(${s})" d="M0-19l5.6 12.4 13.4 1.4-10 9 2.8 13.2L0 9.2-11.8 16-9 2.8-19-5.2l13.4-1.4z"/>`;
const gauge=(x,y,w,h,v)=>`<rect class="gauge" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="hot" x="${x+1}" y="${y+1}" width="${((w-2)*v).toFixed(1)}" height="${h-2}" rx="2"/>`;
const chart=(a,sp,x0)=>a.map((h,i)=>`<rect class="bar ${i===sp?'sp':''}" x="${x0+i*21}" y="${80-h}" width="14" height="${h}"/>`).join('')+`<path class="time" d="M${x0-6} 84H152M146 80l6 4l-6 4"/>`;
const ramp=a=>a.map((h,i)=>`<rect class="bar ${h===Math.max(...a)?'sp':''}" x="${26+i*19}" y="${54-h}" width="12" height="${h}"/><rect class="shell full" x="${28+i*19}" y="60" width="8" height="24" rx="2"/>`).join('');
const pattern=(x,y)=>[[0,0],[-9,0],[9,0],[-5,-10],[5,-10],[-5,10],[5,10]].map(a=>dot(x+a[0],y+a[1],3)).join('');
const twin=(x,y)=>`<rect class="gun" x="${x+4}" y="${y-8}" width="19" height="5"/><rect class="gun" x="${x+4}" y="${y+3}" width="19" height="5"/>`+man(x,y);
self.GLYPH={
'more-pellets':me()+fan(13,20)+foe(),'one-slug':me()+L(40,45,124,45,'fat')+foe(),'three-balls':me()+fan(3,7,84,'mid')+foe(),
'flechette':me()+fan(7,8,112,'thin')+foe(112,45)+foe(140,50),'choke':me()+fan(9,7)+foe(),'sawed-off':me()+fan(11,38,46)+foe(76,45),
'longer-barrel':`<rect class="gun" x="24" y="42" width="44" height="6"/>`+me()+fan(5,5,78,'',70)+foe(146,45),
'muzzle-blast':me()+`<path class="wave" d="M40 28A24 24 0 0 1 40 62M46 20A34 34 0 0 1 46 70"/>`+fan(5,14,90)+foe(56,45),
'bullet-hose':me()+[...Array(26)].map((_,i)=>dot(42+i*4,45+Math.sin(i*2.3)*(2+i*.45),1.6)).join('')+foe(),
'hold-to-load':me()+ring(46,45,6)+ring(46,45,12)+ring(46,45,18)+L(66,45,140,45,'fat'),
'first-shot':me()+mag(6,6,62,32,0),'last-shot':me()+mag(6,6,62,32,5),
'lucky-shot':me()+[0,1,2,3,4,5,6].map(i=>dot(48+i*14,45,i===4?9:2.5,i===4?'sp':'')).join(''),'damage-wave':me()+P('M40 45C50 10 62 10 72 45S94 80 104 45S126 10 136 45','mid'),
'drum':`<circle class="drum" cx="74" cy="45" r="26"/>`+[...Array(9)].map((_,i)=>dot(74+18*Math.cos(i*.7),45+18*Math.sin(i*.7),4,'ink')).join('')+`<path class="arrow" d="M118 45h22M129 34v22"/>`,
'fewer-shells':mag(2,2,56,22).replace(/height="26"/g,'height="46"').replace(/width="8"/g,'width="14"').replace('x="67"','x="82"')+T(118,51,'2'),'heat-not-magazine':me(20,36)+L(40,36,146,36,'mid')+heat(.7),'heat-bonus':me(20,30)+[0,1,2,3].map(i=>bar(56+i*22,8+i*10,i>1?'sp':'')).join(''),
'active-bonus':`<rect class="gauge" x="22" y="38" width="116" height="14" rx="4"/><rect class="hot" x="98" y="38" width="12" height="14"/><path class="needle" d="M103 28V62"/>`,
'self-reload':me()+mag(6,3,62,32)+arrow(95,70,125,70),'refund-on-hit':me()+L(40,45,124,45)+foe()+`<path class="arrow" d="M128 60Q84 88 34 60M44 58L34 60L38 70"/>`,
'free-shots':me()+L(40,45,120,45)+mag(4,4,62,56)+T(140,51,'?'),'swap-ammo':me()+L(40,40,140,26,'fat')+fan(6,9,95,'',40,52,10),
'reload-attack':me(80,45)+ring(80,45,20)+ring(80,45,32)+foe(118,45,'hurt')+foe(54,22,'hurt'),'heavy-frame':me(34,45)+`<path class="arrow" d="M34 62V80M24 80H44"/>`+[58,68,78,88,98,108,118,128].map(x=>dot(x,45,3)).join(''),'light-gun':me(104,45)+`<path class="speed" d="M20 36H84M34 45H88M20 54H84"/>`,
'steady-moving':`<path class="speed" d="M14 20V40M22 14V34"/>`+me(20,52)+arrow(20,64,20,86)+fan(5,4,110,'',40,52),'brace':me(26,45)+`<path class="arrow" d="M16 62L10 78M36 62L42 78"/>`+L(46,45,150,45,'mid'),'recoil-push':me(64,45)+fan(7,18,70,'',84)+arrow(50,45,14,45),'push':me()+fan(7,14,56)+foe(104,45)+arrow(116,45,150,45),
'laser-sight':me()+L(40,45,152,45,'laser')+foe(148,45),'blood-price':me()+dot(16,64,3,'red')+dot(24,72,3,'red')+dot(14,78,2,'red')+[56,70,84,98,112].map(x=>dot(x,45,4)).join(''),
'kill-rush':me(60,45)+arrow(76,45,136,45)+`<path class="speed" d="M14 36H46M22 45H48M14 54H46"/>`+out(146,24,8),'chase':me(50,45)+`<path class="speed" d="M12 38H38M12 52H38"/>`+arrow(68,45,118,45)+foe(136,45),

'pierce':me()+L(40,45,154,45,'mid')+foe(84,45)+foe(120,45),'wall-pierce':W(78,8,16,74)+me()+L(40,45,122,45,'mid')+foe(),'homing':me(20,64)+P('M38 60Q90 64 126 26')+P('M38 62Q100 84 130 32')+foe(134,22),'steer':W(70,34,18,56)+me(22,66)+P('M40 62Q66 6 100 22T132 58','mid')+foe(134,66),
'grows-with-distance':me()+L(40,45,70,45,'thin')+L(70,45,98,45)+L(98,45,124,45,'fat')+foe(),
'splits-in-flight':me()+L(40,45,84,45,'fat')+fan(7,26,58,'',84),
'burst-on-impact':me()+L(40,45,112,45,'fat')+W(128,10,12,70)+boom(122,45,20),'leaves-a-zone':me()+`<ellipse class="zone" cx="112" cy="45" rx="34" ry="24"/>`+L(40,45,78,45),

'slow':me()+fan(5,10,80)+foe()+`<path class="ice" d="M120 66H148M124 72H144"/>`+snow(142,24,9),'freeze-build-up':me()+L(40,45,120,45)+`<rect class="iceblock" x="120" y="31" width="28" height="28" rx="4"/>`+foe(),'stun':me()+L(40,45,122,45)+foe()+`<path class="arrow" d="M124 28a10 5 0 1 1 20 0a10 5 0 1 1 -20 0"/>`,
'bleed':me()+L(40,45,122,45)+foe()+dot(130,64,3,'red')+dot(140,70,2.5,'red')+dot(128,76,2,'red'),'delayed-damage':me()+L(40,45,120,45)+foe()+[26,18,11,6].map((h,i)=>`<rect class="bar" x="${104+i*12}" y="${88-h}" width="8" height="${h}"/>`).join(''),
'lifesteal':me()+foe()+`<path class="arrow red" d="M122 38Q80 14 36 36M44 28L36 36L47 39"/>`+plus(25,21),'fear':me(60,45)+ring(60,45,24)+foe(108,24)+arrow(118,20,146,10)+foe(108,66)+arrow(118,70,146,80),
'aura-while-firing':me(80,45)+ring(80,45,18)+ring(80,45,28)+ring(80,45,38)+foe(106,28,'hurt')+foe(52,62,'hurt'),
'pick-one-of-few':card(32,27)+card(68,20,'pick')+card(104,27),'rare-extra-card':card(16,27)+card(50,27)+card(84,27)+card(120,22,'gold'),'loser-picks':`<circle class="foe" cx="36" cy="45" r="8"/>`+me(120,24)+`<path class="arrow" d="M54 45H76"/>`+card(82,27,'pick'),
'one-pick-per-tier':[14,38,62].map((y,i)=>[0,1,2].map(j=>`<rect class="card ${j===[1,0,2][i]?'pick':''}" x="${44+j*28}" y="${y}" width="22" height="16" rx="3"/>`).join('')).join(''),'price-classes':`<path class="tier a" d="M36 58L50 32L64 58Z"/><path class="tier b" d="M72 45L81 31H97L106 45L97 59H81Z"/><rect class="tier c" x="114" y="32" width="26" height="26"/>`,
'stack-same-pick':card(50,20,'pick')+card(58,26,'pick')+card(66,32,'pick')+T(118,53,'×3'),'variant-on-drop':gunshape(46,36)+T(122,40,'?')+T(134,62,'?'),'cursed-gun':gunshape(46,36)+dot(80,68,3,'red')+dot(92,74,2.5,'red')+T(124,54,'!'),
'timed-gun':gunshape(22,36)+`<circle class="ring" cx="118" cy="45" r="20"/><path class="needle" d="M118 45V31M118 45L128 51"/>`,'grows-with-use':[8,16,26,38,54].map((h,i)=>bar(36+i*18,h,i>3?'sp':'')).join(''),
'gun-shares-its-ammo':mag(3,3,20,32)+arrow(58,45,86,45)+``+gunshape(94,36),'mode-switch':me()+fan(6,20,46,'',40,45,-18)+L(40,48,146,70,'mid'),
'body-and-load':[0,1,2].map(i=>[0,1,2].map(j=>`<rect class="card ${i===1&&j===2?'pick':''}" x="${52+j*22}" y="${10+i*24}" width="18" height="20" rx="3"/>`).join('')).join(''),'gun-in-each-hand':`<rect class="gun" x="22" y="32" width="18" height="5"/><rect class="gun" x="22" y="53" width="18" height="5"/><circle class="me" cx="20" cy="45" r="8"/>`+[52,84,116].map(x=>dot(x,34,3)).join('')+[68,100,132].map(x=>dot(x,56,3)).join(''),
'blade-on-the-gun':me(54,45)+`<path class="blade" d="M74 42L104 45L74 49Z"/>`+foe(116,45,'hurt'),'slot-budget':`<rect class="card pick" x="26" y="30" width="62" height="28" rx="3"/><rect class="card" x="94" y="30" width="38" height="28" rx="3"/>`,
'counter-perk':me(80,45)+`<path class="shield" d="M100 24Q118 45 100 66"/>`+arrow(148,45,116,45,'red'),'one-use-perk':card(66,24,'gold')+`<path class="arrow" d="M58 70L100 18"/>`,'coin-shot':me()+[[62,38,4],[80,56,5],[96,30,4],[112,60,4],[124,40,5]].map(a=>dot(...a)).join(''),

'spin-up':me()+`<path class="arrow" d="M56 45a9 9 0 1 1 3 6"/>`+[88,96,104,112,120,128,136].map(x=>dot(x,45,3)).join(''),'gun-shield':me(40,45)+`<path class="shield" d="M66 22Q82 45 66 68"/>`+arrow(144,30,84,38,'red')+arrow(144,60,84,52,'red'),
'mark-then-seek':me(20,66)+foe(134,24)+ring(134,24,13,'red')+P('M38 62Q80 66 120 30')+P('M38 64Q96 84 128 36'),'under-barrel':me()+L(40,40,150,40,'thin')+fan(6,14,44,'',40,52,12),
'side-shots':me()+L(40,45,150,45)+[70,96,122].map(x=>L(x,45,x+10,18)+L(x,45,x+10,72)).join(''),
'slots-by-rarity':[1,2,3,4].map((n,i)=>[...Array(n)].map((_,j)=>`<rect class="card ${j===n-1?'pick':''}" x="${28+i*28}" y="${62-j*15}" width="20" height="12" rx="2"/>`).join('')).join(''),
'maker-rule':[0,1,2].map(i=>`<g transform="translate(${16+i*46} ${30+i%2*12}) scale(.7)">${gunshape(0,0)}</g>`).join(''),'borrowed-trait':gunshape(18,36)+arrow(108,24,76,38)+card(112,10,'gold'),
'reload-roulette':`<circle class="ring" cx="80" cy="45" r="30"/>`+[0,1,2,3,4,5].map(i=>L(80,45,80+30*Math.cos(i*1.047),45+30*Math.sin(i*1.047),'thin')).join('')+dot(100,30,5,'sp'),
'clean-hit-jump':me()+L(40,45,82,45,'mid')+foe(92,45)+ring(92,45,3.5)+arrow(100,40,126,22)+foe(136,18),'slow-ball':me()+dot(84,45,16)+arrow(104,45,124,45)+foe(142,45),'speed-is-power':me(60,45)+`<path class="speed" d="M8 36H42M8 45H46M8 54H42"/>`+fan(9,22,74,'mid',80),
'miss-leaves-a-mine':me()+L(40,45,96,45)+dot(100,45,4,'sp')+dot(116,30,4,'sp')+dot(116,62,4,'sp')+W(142,10,10,70),
'spiral-shot':me(80,45)+[...Array(30)].map((_,i)=>dot(80+(14+i*1.6)*Math.cos(i*.45),45+(10+i*1)*Math.sin(i*.45),2)).join(''),'marked-target':me(20,20)+me(20,70)+foe()+ring(134,45,14,'red')+L(38,24,122,42)+L(38,66,122,48),
'helper-gun':`<g transform="translate(12 40) scale(.6)">${gunshape(0,0)}</g>`+arrow(52,48,78,48)+`<g transform="translate(86 33) scale(1.15)">${gunshape(0,0)}</g>`,'let-go-to-burst':me()+W(82,38,12,52)+L(40,38,112,24,'dash')+boom(122,24,16)+foe(124,56,'hurt'),
};
const turn=(x,y,r)=>`<path class="arrow" d="M${x+r} ${y}a${r} ${r} 0 1 1 -${(r*.5).toFixed(1)} -${(r*.87).toFixed(1)}M${x+r*.5-9} ${(y-r*.87-7).toFixed(1)}l9 7l-8 8"/>`;
const cloud=(x,y)=>`<path class="steam" d="M${x} ${y}q6-9 12 0t12 0"/>`;
const mark=(x,y)=>`<path class="needle" d="M${x-7} ${y}h14M${x} ${y-7}v14"/>`;
const plate=(x,y,h)=>`<path class="shield" d="M${x} ${y-h}q9 ${h} 0 ${2*h}"/>`;
const steps=(a,sp=-1,x0=32,w=16)=>a.map((h,i)=>`<rect class="bar ${i===sp?'sp':''}" x="${x0+i*(w+6)}" y="${78-h}" width="${w}" height="${h}"/>`).join('');
const clock=(x,y,r=15)=>`<circle class="ring" cx="${x}" cy="${y}" r="${r}"/><path class="needle" d="M${x} ${y}v-${r-5}M${x} ${y}l${r-7} 3"/>`;
Object.assign(self.GLYPH,{
'reroll-offer':card(30,28)+card(60,28)+card(90,28)+turn(134,46,12),'card-chains':card(14,27,'pick')+arrow(42,45,54,45)+card(60,6)+card(60,48,'pick')+arrow(88,60,104,50)+card(112,27,'gold'),
'turns-one-stat-into-another':fan(7,20,46,'',18,45)+arrow(74,45,92,45)+L(100,45,150,45,'fat'),'kill-bursts':me()+L(40,45,88,45)+boom(104,45,26)+out(104,45)+foe(130,26,'hurt')+foe(132,64,'hurt'),
'through-a-lens':me()+L(40,45,78,45,'thin')+`<ellipse class="shield" cx="84" cy="45" rx="6" ry="24"/>`+L(92,45,122,45,'fat')+foe(),'untouched-streak':me(60,45)+ring(60,45,16)+ring(60,45,24)+T(112,40,'0 hit')+L(96,58,140,58,'fat'),
'locks-while-moving':me(24,66)+arrow(38,66,92,66)+foe(60,24)+ring(60,24,13,'red')+foe(98,24)+ring(98,24,13,'red')+foe(136,24)+ring(136,24,13,'red'),'narrow-while-aiming':me()+fan(2,24,100,'dash')+fan(5,6,100)+foe(146,45),
'nearly-dry-bonus':mag(6,1,34,14,0)+arrow(80,48,80,60)+mag(8,8,34,62,-1).replace(/height="26"/g,'height="18"'),'feed-a-grenade':dot(30,30,9,'sp')+arrow(42,34,66,42)+gunshape(72,38)+ring(98,46,38),
'show-the-wound':me()+L(40,45,122,45)+foe()+`<rect class="gauge" x="116" y="22" width="36" height="8" rx="2"/><rect class="hot" x="116" y="22" width="13" height="8" rx="2"/>`,'earns-faster':me()+L(40,45,96,45)+foe(106,45)+T(134,38,'+2')+arrow(136,72,136,48),
'underdog-bonus':steps([14],-1,22,18)+man(31,52)+steps([44],0,98,18)+foe(107,22)+arrow(46,46,90,26)+T(142,54,'+3'),'walking-shot':me()+P('M40 40Q66 10 84 60','dash')+dot(84,62,5,'sp')+`<path class="arrow" d="M80 70l-4 7M88 70l4 7"/>`+arrow(94,62,118,56)+foe(136,50),
'armour-type-match':foe(50,45)+`<rect class="armour" x="34" y="29" width="32" height="32" rx="5"/>`+foe(114,45)+`<circle class="shield" cx="114" cy="45" r="18"/>`,'seen-after-hit':W(84,8,12,74)+me()+`<circle class="foe half" cx="122" cy="45" r="8"/>`+ring(122,45,14,'red')+L(40,24,82,14,'thin'),
'overkill-flies-on':me()+L(40,45,82,45,'fat')+out(90,45)+L(100,45,128,45,'thin')+foe(138,45,'hurt'),'near-miss-hurts':me()+`<rect class="zone" x="40" y="33" width="108" height="24" rx="4"/>`+L(40,45,150,45,'mid')+foe(116,64,'hurt'),
'lock-card':card(36,27)+card(68,22,'pick')+`<rect class="kit" x="73" y="36" width="14" height="12" rx="2"/><path class="needle" d="M76 36v-4a4 4 0 0 1 8 0v4"/>`+card(100,27),

'pickup-reloads':`<rect class="kit" x="30" y="58" width="18" height="14" rx="2"/>`+me(39,36)+arrow(56,48,74,40)+mag(4,4,84,24),
'pull-together':`<path class="wave" d="M80 45m-6 0a6 6 0 1 1 6 6a14 14 0 1 1 14-14"/>`+foe(34,20)+arrow(44,25,60,34)+foe(34,70)+arrow(44,65,60,56)+foe(128,20)+arrow(118,25,102,34)+foe(128,70)+arrow(118,65,102,56),

'only-what-fits':card(30,27,'pick')+card(62,27,'pick')+card(104,27)+`<path class="arrow red" d="M100 24L132 66M132 24L100 66"/>`,
'reroll-the-parts':gunshape(26,36)+turn(118,45,17)+T(112,51,'?'),'leans-to-weakest':steps([40,34,10,38],2,24)+arrow(76,30,76,60),
'recover-shots':me(30,60)+L(74,22,92,22,'mid')+L(108,40,126,40,'mid')+L(84,66,102,66,'mid')+arrow(46,54,70,30),'from-behind':me(20,45)+L(40,45,86,45)+`<g transform="translate(104 45)"><rect class="gun" x="4" y="-2.5" width="18" height="5"/><circle class="foe" r="8"/></g>`+boom(92,45,10),
'two-guns-merge':gunshape(8,14)+gunshape(8,56)+arrow(68,28,86,38)+arrow(68,60,86,52)+gunshape(94,38,'sp')+ring(120,46,32),
'close-bonus':me(60,45)+ring(60,45,36)+L(78,45,94,45,'fat')+foe(88,32,'hurt')+foe(140,45),
'third-hit-counts':me()+foe(120,45)+ring(120,45,14,'red')+dot(100,20,4,'ink')+dot(116,16,4,'ink')+boom(138,20,11)+L(40,45,108,45),'second-man-bonus':me()+L(40,45,82,45,'thin')+foe(90,45)+L(100,45,122,45,'fat')+boom(136,45,16)+foe(136,45,'hurt'),
'sends-shots-back':me(26,45)+plate(50,45,20)+arrow(146,30,62,40,'red')+arrow(62,52,140,64)+foe(146,46),

'stay-on-him':me()+L(40,45,64,45,'thin')+L(66,45,92,45,'mid')+L(94,45,122,45,'fat')+foe()+ring(134,45,14,'red'),'tied-together':me(16,45)+L(34,45,72,45)+foe(82,45)+`<path class="wave" d="M90 42L116 22M90 48L118 68M124 28L126 60"/>`+foe(124,20,'hurt')+foe(126,70,'hurt'),
'take-turns':gunshape(20,16)+gunshape(86,54)+`<path class="arrow" d="M84 24H120V42M113 35l7 8l7-8"/><path class="arrow" d="M76 66H42V48M35 55l7-8l7 8"/>`,'near-own-gadget':`<rect class="kit" x="70" y="35" width="20" height="20" rx="3"/>`+ring(80,45,36)+me(52,60)+foe(144,20),
'steps-for-loyalty':steps([10,16,22,30,60],4,20,18)+T(26,22,'5 ×'),'one-hit-per-man':me()+fan(5,28,92)+foe(128,22)+foe(136,45)+foe(128,68),
'hits-build-armour':me(60,45)+plate(76,45,14)+plate(83,45,20)+plate(90,45,26)+L(100,45,134,45)+foe(146,45),
'poor-first':steps([58,26,20,10],0,30)+`<path class="arrow" d="M48 14Q90 6 106 56M98 50l8 8l6-9"/>`,
'leader-waits-longer':steps([54],0,24)+clock(66,30,16)+steps([20],-1,104)+clock(138,52,8),'frame-sets-the-beat':gunshape(12,14)+beats([92,122],22,[10,10])+gunshape(12,54)+beats([84,94,104,114,124,134],62,[7,7,7,7,7,7]),

'punch-then-shoot':me(26,45)+boom(56,45,14)+foe(66,45,'hurt')+arrow(84,45,98,45)+mag(3,3,106,32,0),'kill-then-reload':out(24,45)+arrow(40,45,56,45)+turn(74,45,11)+arrow(92,45,102,45)+mag(4,4,108,32,-1).replace(/full/g,'full sp'),
'stronger-together':me(48,24)+me(48,66)+me(78,45)+`<path class="wave" d="M54 30L70 42M54 60L70 50M46 34V56"/>`+L(100,45,148,45,'fat'),
'heals-friends':me()+fan(3,8,74)+man(124,45)+plus(147,27),'rolling-wave':me()+`<path class="wave" d="M60 28Q72 45 60 62M84 20Q102 45 84 70M108 12Q132 45 108 78"/>`+arrow(126,45,150,45),

'pickup-powers-shot':`<rect class="kit" x="16" y="38" width="18" height="14" rx="2"/>`+arrow(38,45,50,45)+me(64,45)+L(86,45,148,45,'fat'),'every-other-magazine':fan(7,20,50,'',14,24)+arrow(74,30,86,40)+L(92,45,148,45,'fat')+arrow(86,54,74,64)+fan(7,20,50,'',14,68),
'circling-shots':me(80,45)+ring(80,45,28)+[0,60,120,180,240,300].map(a=>dot(80+28*Math.cos(a*Math.PI/180),45+28*Math.sin(a*Math.PI/180),4)).join('')+foe(140,30),
'hang-then-go':me()+[20,32,44,56,68].map(y=>dot(78,y,4.5)).join('')+arrow(90,44,120,44)+foe(136,45),

'bounces-off-people':me(20,66)+foe(76,26)+L(38,58,68,32)+L(84,32,116,60)+foe(124,66,'hurt'),'second-muzzle':me(20,70)+`<rect class="kit" x="16" y="12" width="14" height="14" rx="3"/><rect class="gun" x="28" y="16" width="14" height="5"/>`+L(48,19,124,42)+L(40,68,124,48)+foe(),

'recipe-pull':card(30,27,'gold')+plus(75,46)+card(92,27)+T(98,53,'?')+arrow(146,20,122,34)+arrow(146,70,122,56),'steady-beam':me()+L(40,45,122,45,'laser')+`<path class="shot fat beam" d="M40 45H124"/>`+foe(),
'one-shell-ceiling':steps([24,40,70],-1,40,20)+`<path class="arrow red" d="M28 36H146"/>`,
'sure-pellets':me()+fan(7,20)+foe(120,68)+dot(116,66,3,'sp')+dot(122,73,3,'sp')+dot(125,64,3,'sp'),'shared-pause':gunshape(14,14)+gunshape(14,56)+`<path class="wave" d="M74 24H92M74 64H92M92 24V64"/>`+clock(118,44,18),
'takes-a-break':card(34,27)+`<path class="arrow red" d="M30 66L62 24"/>`+arrow(72,45,92,45)+card(100,27,'pick'),
'near-miss-suppress':me()+foe(118,52)+L(40,36,150,34)+L(40,42,150,38)+L(40,30,150,28)+T(114,82,'!!'),'slow-to-turn':`<g transform="translate(70 56) rotate(-28)"><rect class="gun" x="6" y="-4" width="44" height="8"/><circle class="me" r="9"/></g><path class="arrow" d="M118 46Q124 62 112 76M122 68l-10 9l-3-12"/>`,
'lead-worth-less':steps([60],0,34,22)+T(66,30,'×0.7')+steps([24],-1,98,22)+T(126,62,'×1'),'belt-from-the-pack':`<rect class="kit" x="10" y="32" width="22" height="30" rx="4"/>`+[0,1,2,3,4,5].map(i=>`<rect class="shell full" x="${36+i*8}" y="${50-Math.sin(i*.6)*6}" width="5" height="16" rx="2"/>`).join('')+gunshape(86,38),
'matched-pair':gunshape(12,34)+gunshape(94,34)+dot(30,22,6,'sp')+dot(112,22,6,'sp')+`<path class="wave" d="M40 20H102"/>`,'own-blast-powers':boom(56,45,32)+me(56,45)+L(92,45,150,45,'fat'),
'shot-carries-grenade':me()+dot(58,45,7,'sp')+L(68,45,104,45,'fat')+boom(126,45,22),'trade-up-offer':card(30,27)+arrow(64,36,92,36)+arrow(92,54,64,54)+card(102,24,'gold'),
'choose-first-family':gunshape(12,34,'sp')+arrow(74,43,90,43)+card(98,27,'pick')+card(126,27),'pay-now-get-later':steps([30,10,10,30,62],4,26)+arrow(20,30,20,60,'red'),
'friend-reload':me(40,34)+man(28,58)+arrow(38,64,52,48)+mag(5,5,78,22)+T(82,74,'fast'),
'heats-their-gun':me()+fan(3,5,60,'hotline')+`<g transform="translate(134 45) rotate(180)"><rect class="hot" x="4" y="-4" width="24" height="8"/><circle class="foe" r="8"/></g>`+cloud(104,28),'shoots-down-shots':me()+L(40,45,88,45)+boom(98,45,15)+arrow(150,45,116,45,'red'),
'pump-it-up':`<circle class="ring" cx="42" cy="45" r="24"/><path class="needle" d="M42 45L58 32"/>`+arrow(80,64,80,26)+arrow(94,26,94,64)+L(112,45,150,45,'fat'),'barrels-share-tank':`<rect class="gauge" x="16" y="22" width="26" height="46" rx="4"/><rect class="hot" x="16" y="44" width="26" height="24" rx="4"/>`+[24,38,52,66].map(y=>`<path class="needle" d="M42 45L66 ${y}"/>`+L(70,y,146,y)).join(''),
'carries-a-second-load':me()+L(40,45,86,45,'mid')+foe(92,45)+fan(7,28,50,'',100),
'loading-order':mag(1,1,28,32,0)+mag(1,1,44,32).replace('width="8"','width="12"')+mag(3,3,64,32)+arrow(108,45,140,45),
'broadside':me(80,45)+arrow(104,45,140,45)+fan(5,18,30,'',80,33,-90)+fan(5,18,30,'',80,57,90),'pays-with-levels':steps([44,30,18],-1,16)+arrow(84,30,84,58,'red')+L(100,45,150,45,'fat'),


'capstone-after-all':[0,1,2,3].map(i=>`<rect class="gauge" x="18" y="${16+i*16}" width="64" height="10" rx="2"/><rect class="hot" x="18" y="${16+i*16}" width="64" height="10" rx="2"/>`).join('')+arrow(88,45,102,45)+card(110,24,'gold'),
'upgrade-fills-the-gun':card(18,27,'gold')+arrow(50,45,66,45)+mag(6,6,76,32),'hold-to-narrow':me()+fan(2,30,60,'dash')+fan(2,16,84,'dash')+L(40,45,150,45,'fat'),
'parting-shot':me()+[48,56,64,72,80].map(x=>dot(x,45,2.5)).join('')+fan(7,26,54,'mid',90),'fresh-target':me()+L(40,45,120,45,'fat')+foe()+`<rect class="gauge" x="116" y="20" width="36" height="8" rx="2"/><rect class="hot" x="116" y="20" width="36" height="8" rx="2"/>`,
'trade-a-pick':card(28,18)+card(108,18,'pick')+arrow(60,30,98,30)+arrow(98,46,60,46)+`<rect class="kit" x="50" y="62" width="60" height="10" rx="2"/>`,'team-earns-a-card':ring(80,45,30)+man(66,38)+man(94,38)+man(80,60)+card(8,26,'pick')+card(128,26,'pick'),
'late-start-level':steps([46,42,50,38],3,28)+arrow(102,10,102,32)+T(126,34,'new'),
'place-feeds-level':`<ellipse class="zone" cx="80" cy="50" rx="50" ry="28"/>`+man(80,50)+arrow(60,44,60,20)+arrow(100,44,100,20)+foe(24,20)+foe(140,74),'combo-tasks':[0,1,2].map(i=>[0,1,2].map(j=>`<rect class="card ${(i+j*2)%4===0?'pick':''}" x="${48+j*22}" y="${12+i*23}" width="18" height="19" rx="3"/>`).join('')).join(''),
'never-fewer-hits':[0,1,2,3,4,5,6,7].map(i=>dot(24+i*16,28,5,'ink')).join('')+eq(79,47)+[0,1,2,3,4,5,6,7].map(i=>dot(24+i*16,68,5,'sp')).join(''),'each-copy-less':[44,26,14,7].map((h,i)=>`<rect class="bar ${i?'':'sp'}" x="${30+i*28}" y="${78-h}" width="20" height="${h}"/>`).join('')+arrow(56,22,136,58),
'outnumbered-help':man(34,30)+man(34,60)+plate(50,45,28)+[[104,16],[126,16],[104,40],[126,40],[104,64],[126,64],[146,40]].map(a=>foe(...a)).join(''),
'wind-a-stream':me(16,24)+`<circle class="ring" cx="48" cy="24" r="6"/>`+[62,70,78].map(x=>dot(x,24,3)).join('')+me(16,66)+`<circle class="ring" cx="52" cy="66" r="13"/>`+[72,81,90,99,108,117,126,135,144].map(x=>dot(x,66,3)).join(''),
'gun-brings-its-kit':gunshape(16,36)+plus(87,45)+dot(118,48,13,'sp')+`<rect class="gun" x="113" y="28" width="10" height="8"/>`,'power-shows':me(74,48)+ring(74,48,16)+[...Array(8)].map((_,i)=>`<path class="needle" d="M${(74+22*Math.cos(i*.785)).toFixed(1)} ${(48+22*Math.sin(i*.785)).toFixed(1)}L${(74+32*Math.cos(i*.785)).toFixed(1)} ${(48+32*Math.sin(i*.785)).toFixed(1)}"/>`).join('')+foe(146,20)+arrow(136,26,124,34),
'roll-then-shoot':`<path class="arrow" d="M18 66Q40 18 70 56M58 54l13 3l1-13"/>`+me(84,64)+fan(4,3,52,'',104,64),'saves-up':me()+[0,1,2,3,4].map(i=>dot(50+i*9,24,3.5,'sp')).join('')+[30,38,46,54,62].map(y=>L(44,45,146,y)).join(''),
'extra-hits-fade':me()+L(40,30,122,40,'fat')+L(40,45,122,45)+L(40,60,122,50,'thin')+foe(),
'quick-draw':gunshape(18,20).replace('gunshape ','gunshape ghost')+`<path class="arrow" d="M52 46Q58 70 84 62M74 56l11 6l-7 10"/>`+gunshape(92,50)+`<path class="speed" d="M96 40H140M104 32H132"/>`,'saved-up-shots':mag(3,3,24,32).replace(/full/g,'full sp')+clock(80,45,14)+L(106,45,150,45,'fat'),
'mends-machines':me()+L(40,45,94,45,'mid')+`<rect class="kit" x="98" y="30" width="44" height="30" rx="5"/>`+plus(120,45),
'split-magazine':[0,1,2].map(i=>[0,1,2,3].map(j=>`<rect class="shell full" x="${22+i*42+j*8}" y="32" width="6" height="26" rx="2"/>`).join('')).join(''),'shoot-your-own-shot':me()+L(40,45,94,45,'thin')+dot(104,45,8,'sp')+boom(104,45,28).replace('boom','boom ghost')+foe(140,30,'hurt'),
'favours-owned':card(20,27,'pick')+card(26,31,'pick')+arrow(60,45,78,45)+card(88,27,'pick')+card(118,31).replace('width="24" height="36"','width="16" height="26"'),'banish-card':card(68,27)+`<path class="arrow red" d="M58 20L102 70M102 20L58 70"/>`,
'skip-card':card(20,27)+card(48,27)+card(76,27)+`<path class="arrow" d="M20 18H132V44M124 36l8 9l8-9"/>`+steps([18,28],1,120,10),
'big-card-at-set-time':`<path class="needle" d="M14 66H148"/>`+[20,64,120].map((x,i)=>`<path class="needle" d="M${x} 60v12"/>`+card(x-12,16,'gold')).join(''),'press-and-release':me(16,45)+arrow(48,14,48,30)+L(42,45,72,45,'fat')+`<path class="wave" d="M78 45H100"/>`+arrow(112,32,112,14)+L(106,45,146,45,'fat'),
'freezes-one-number':steps([58,34,34],0,44,20)+`<rect class="iceblock" x="92" y="40" width="32" height="42" rx="4"/>`,
'earned-second-form':gunshape(12,40)+arrow(72,46,88,46)+boom(120,46,32)+gunshape(94,40,'sp'),'deed-opens-the-step':[0,1,2].map(i=>`<circle class="foe dead" cx="${22+i*20}" cy="45" r="7"/>`).join('')+arrow(78,45,94,45)+`<rect class="kit" x="104" y="40" width="28" height="22" rx="3"/><path class="needle" d="M110 40v-8a8 8 0 0 1 15 -3"/>`,
'parts-cost-points':`<rect class="gauge" x="20" y="60" width="120" height="14" rx="3"/><rect class="hot" x="20" y="60" width="66" height="14"/><rect class="bar" x="86" y="60" width="24" height="14"/>`+card(40,16,'gold')+card(86,16),
'taped-magazines':`<rect class="shell full" x="48" y="18" width="18" height="50" rx="3"/><rect class="shell full" x="70" y="28" width="18" height="50" rx="3"/><path class="needle" d="M42 46H94M42 52H94"/>`+turn(122,45,12),
'see-behind-walls':me()+W(76,6,12,78)+`<path class="zone" d="M40 45L146 18V72Z"/><circle class="foe half" cx="122" cy="45" r="8"/>`+ring(122,45,13),

'one-hand-when-busy':`<rect class="kit" x="12" y="24" width="22" height="20" rx="3"/>`+me(28,54)+fan(5,16,56,'',50,54)+foe(116,54),
'reload-early':mag(5,1,20,14)+arrow(82,27,96,27)+T(104,33,'short')+mag(5,0,20,52)+arrow(82,65,96,65)+T(104,71,'long'),
'joins-the-base':card(20,24,'gold')+arrow(52,42,70,42)+gunshape(80,36)+ring(106,44,32),

'one-level-for-all':man(28,24)+man(28,48)+man(28,72)+arrow(44,24,64,38)+arrow(44,48,64,48)+arrow(44,72,64,58)+`<rect class="gauge" x="72" y="40" width="70" height="16" rx="4"/><rect class="hot" x="72" y="40" width="44" height="16" rx="4"/>`,


'level-ceiling':steps([22,38,38,54,54],-1,24)+`<path class="arrow red" d="M22 52H44V36H88V20H136"/>`,
'friend-lends-effect':man(30,20)+me(30,66)+`<path class="zap shot thin" d="M32 30L26 40L36 46L30 56"/>`+bolt(50,66,124,60)+foe(136,58),
'hand-it-over':man(24,60)+man(136,60)+`<path class="arrow" d="M34 44Q80 0 124 42M112 38l13 5l3-13"/>`+gunshape(54,34),
'one-table':[0,1,2,3].map(i=>card(32+i*26,27,i===1?'pick':'')).join('')+man(20,14)+`<circle class="foe" cx="80" cy="82" r="7"/><circle class="foe third" cx="144" cy="14" r="7"/>`,
'own-blast-safe':boom(80,45,38)+me(70,45)+`<circle class="shield" cx="70" cy="45" r="15"/>`+foe(100,45,'hurt'),

'second-fire-turret':me(20,70)+`<rect class="kit" x="68" y="30" width="18" height="18" rx="3"/><rect class="gun" x="84" y="36" width="14" height="5"/>`+L(100,38,126,34)+L(100,40,128,46)+foe(138,40)+arrow(34,62,62,46),
'one-way-shield':me(28,45)+`<rect class="shield" x="70" y="12" width="5" height="66" rx="2"/>`+L(48,38,138,30)+arrow(140,58,82,58,'red')+foe(148,44),
'new-trick-pays':T(16,38,'+2')+T(62,38,'+2')+T(108,38,'+2')+fan(3,14,26,'',20,62)+boom(74,62,12)+`<path class="shot" d="M108 72L122 52L138 70"/>`,

'harm-waits':arrow(18,30,56,42,'red')+me(70,45)+clock(116,45,18),

'boosts-a-friend':me(20,66)+L(38,60,66,36,'laser')+man(78,28)+ring(78,28,14)+L(96,28,150,28,'fat')+foe(130,56),
'kill-hands-next-gun':gunshape(8,14)+arrow(66,20,82,20)+gunshape(90,14)+`<path class="arrow" d="M118 36V50H40V58M33 52l7 7l7-7"/>`+gunshape(14,64)+arrow(74,70,92,70)+`<path class="blade" d="M100 66L146 70L100 76Z"/>`,
'strong-gun-on-the-map':ring(80,45,26)+gunshape(54,40,'sp')+man(20,18)+arrow(32,24,50,34)+foe(142,18)+arrow(130,24,110,34)+`<circle class="foe third" cx="80" cy="82" r="6"/>`,

'surrounded-is-stronger':me(80,45)+ring(80,45,36)+foe(56,28)+foe(104,26)+foe(92,70)+foe(58,66)+L(98,45,150,45,'fat'),

'knocks-the-gun-away':me()+L(40,45,96,45)+foe(110,45)+`<path class="arrow" d="M116 32Q128 6 144 22M136 20l9 3l1-10"/>`+gunshape(98,66),
'shot-builds-cover':me()+L(40,45,84,45,'mid')+`<path class="wall" d="M88 24q10-10 18 0q12 2 8 16q8 12-4 20q-10 12-20 2q-12-4-6-16q-6-14 4-22z"/>`+arrow(152,36,122,40,'red')+arrow(152,58,122,52,'red'),
'opens-walls':me()+fan(5,10,44)+W(92,0,12,30)+W(92,62,12,28)+`<path class="needle" d="M92 34l8 4M100 54l-6 4M96 44l8 2"/>`+arrow(112,46,144,46),

'shell-by-shell':mag(6,2,24,46)+`<path class="arrow" d="M84 20Q70 22 62 40"/>`+`<path class="arrow" d="M56 34l6 7l7-5"/>`+`<rect class="shell full" x="90" y="6" width="8" height="26" rx="2"/>`+T(110,64,'stop?'),
'weak-spot':`<rect class="kit" x="82" y="50" width="40" height="34" rx="9"/><circle class="foe" cx="102" cy="32" r="13"/>`+ring(102,32,19,'red')+L(20,32,82,32,'fat'),
'sees-further':me(20,45)+`<rect class="gauge" x="8" y="14" width="62" height="62" rx="4"/><rect class="ring" x="84" y="14" width="68" height="62" rx="4"/>`+foe(128,34)+arrow(48,45,104,45),
'lob':me(22,62)+W(74,30,12,50)+`<path class="shot mid dash" d="M36 54Q80 -26 128 56"/>`+dot(80,14,7)+ring(130,62,15,'red')+foe(130,62),
'breaker-load':me()+L(40,45,92,45,'fat')+W(108,8,16,28)+W(108,56,16,28)+boom(114,45,17)+arrow(130,30,148,18)+arrow(130,60,148,72),
'wider-blast':me(16,45)+L(34,45,84,45)+boom(98,45,13)+ring(98,45,38,'red')+foe(122,24,'hurt')+foe(120,68,'hurt'),
'more-spare-ammo':mag(4,4,20,32)+`<path class="arrow" d="M68 45h18M77 36v18"/>`+mag(5,5,96,32),
'puts-it-out':me()+fan(5,12,52)+foe(118,45)+`<path class="flame" d="M112 34q-4-10 4-16q2 6 6 6q6-4 4-10q10 8 4 20z"/>`+cloud(74,34)+cloud(76,58)+arrow(136,20,148,8),
'hugs-walls':W(20,0,120,12)+W(128,12,12,40)+me(24,66,-30)+P('M40 56L84 16H122V58','mid')+foe(118,72),
// --- redrawn after the close look of 27 December
'more-barrels':me().replace(/<rect class="gun"[^>]*>/,'')+[27,39,51,63].map(y=>`<rect class="gun" x="22" y="${y-2}" width="22" height="4"/>`+L(48,y,150,y)).join('')+`<rect class="gun" x="22" y="25" width="5" height="40"/>`+man(18,45)+foe(122,33,'hurt')+foe(108,57,'hurt'),
'both-barrels':twin(20,45)+fan(5,20,58,'',42,40,-4)+fan(5,20,58,'',42,50,4)+foe(114,45,'hurt'),
'fixed-pattern':me()+pattern(78,45)+eq(107,45)+pattern(134,45),
'spreader':me()+fan(7,34,74)+foe(106,14,'hurt')+foe(124,45,'hurt')+foe(106,76,'hurt'),
'splayed-barrels':[-24,-12,0,12,24].map(a=>`<rect class="gun" x="22" y="43" width="22" height="4" transform="rotate(${a} 18 45)"/>`).join('')+man(18,45)+[-24,-12,0,12,24].map(a=>L(18+31*Math.cos(rad(a)),45+31*Math.sin(rad(a)),18+100*Math.cos(rad(a)),45+100*Math.sin(rad(a)),'mid')).join(''),
'each-barrel-its-own-load':twin(20,45)+fan(4,8,84,'',42,38,-8)+fan(4,8,84,'cold',42,52,8)+snow(142,66,9),
'breathing-fan':me()+P('M40 45Q74 6 108 45T150 59')+P('M40 45Q74 26 108 45T150 52')+P('M40 45H150')+P('M40 45Q74 64 108 45T150 38')+P('M40 45Q74 84 108 45T150 31')+foe(108,45,'hurt'),
'wild-in-a-row':[[14,3],[42,6],[73,10]].map(([y,a],i)=>T(4,y+7,i+1)+me(28,y)+fan(5,a,84,'fine',48,y)).join(''),
'fan-grows':[[16,2,2],[45,4,6],[74,7,9]].map(([y,n,a],i)=>T(4,y+7,i+1)+me(28,y)+fan(n,a,84,'',48,y)).join('').replace(/class="shot "/g,'class="shot fine"'),
'quiet-shot':me()+L(40,45,122,45,'thin')+foe()+`<path class="wave" d="M52 32Q57 26 52 20M60 36Q69 26 60 16M68 40Q81 26 68 12"/><path class="arrow red" d="M46 38L82 12"/>`,
'keeps-damage':me()+L(40,40,150,40,'mid')+foe(78,40,'hurt')+foe(134,40,'hurt')+[70,126].map(x=>`<rect class="bar sp" x="${x}" y="60" width="16" height="20"/>`).join('')+eq(106,70),
'mixed-barrels':twin(20,45)+L(44,38,132,24,'fat')+fan(5,11,48,'',44,51,14)+foe(144,22,'hurt')+foe(104,64,'hurt'),
'hook-pull':me(58,48)+`<path class="speed" d="M8 39H38M4 48H42M8 57H38"/><path class="needle" d="M78 48H122M114 41q9 0 9 7q0 7-9 7"/>`+foe(136,48)+arrow(66,24,112,24),
'weaving-shots':me()+P('M40 45Q56 20 72 45T104 45T136 45')+P('M40 45Q56 70 72 45T104 45T136 45')+foe(136,45,'hurt'),
'bent-barrel':W(58,0,14,56)+man(30,72)+`<path class="pipe" d="M38 72H88Q98 72 98 62V54"/>`+L(98,46,98,28)+foe(98,16,'hurt'),
'shoots-behind':`<rect class="gun" x="61" y="42.5" width="15" height="5"/>`+me(80,45)+fan(5,14,48,'',102)+fan(5,14,48,'',58,45,180),
'all-around':man(80,45)+[0,45,90,135,180,225,270,315].map(a=>L(80+15*Math.cos(rad(a)),45+15*Math.sin(rad(a)),80+38*Math.cos(rad(a)),45+38*Math.sin(rad(a)))).join(''),
'burst-fire':me()+dash([46,58,70,102,114,126],6,'fat'),
'full-auto':me()+dash([46,57,68,79,90,101,112,123,134],5,'fat'),
'single-hard-shots':me()+dash([50,86,122],16,'fat'),
'slow-heavy-hit':me()+dash([56,116],22,'huge'),
'extra-window':me()+dash([50,66],6,'')+dash([96],22,'huge')+foe(142,45),
'clean-burst-bonus':me(16,45)+dash([36,46,56],5,'fat')+foe(76,45,'hurt')+arrow(90,45,104,45)+dash([116],24,'huge'),
'hit-streak':chart([12,24,36,48,12],-1,40)+times(135,40)+me(18,24),
'builds-while-firing':me(18,24)+chart([8,18,29,41,54],4,44),
'greedy-stacks':[0,1,2,3].map(i=>out(26+i*34,16,6)).join('')+[14,24,36,50].map((h,i)=>`<rect class="bar ${i===3?'sp':''}" x="${18+i*34}" y="${82-h}" width="16" height="${h}"/>`).join(''),
'strong-when-full':ramp([46,38,30,22,14,7]),
'emptier-is-stronger':ramp([7,14,22,30,38,46]),
'many-men-bonus':me(16,45)+foe(68,18,'hurt')+foe(78,45,'hurt')+foe(68,72,'hurt')+L(36,41,58,24)+L(38,45,68,45)+L(36,49,58,66)+arrow(94,45,108,45)+`<g transform="translate(116 38) scale(.68)">${gunshape(0,0,'sp')}</g>`,
'fill-then-switch-on':gauge(12,36,58,18,1)+arrow(78,45,96,45)+me(120,45)+ring(120,45,18,'red'),
'wild-or-aimed':`<path class="speed" d="M4 16H16M2 24H14M4 32H16"/>`+me(28,24)+[[54,20],[62,30],[72,14],[80,26],[90,36],[98,10],[108,22],[118,34],[128,12],[138,28]].map(a=>dot(a[0],a[1],2.6)).join('')+me(28,68)+L(50,68,146,68,'mid'),
'overcharge-bursts':boom(84,45,34)+me(62,45)+T(130,53,'!'),
'perfect-release':me(20,26)+L(42,26,146,26,'fat')+gauge(20,56,118,16,.62)+`<rect class="spot" x="94" y="56" width="12" height="16"/><path class="needle" d="M100 48V80"/>`,
'stored-blast':ring(80,38,30,'red')+me(80,38)+foe(54,24,'hurt')+foe(108,52,'hurt')+gauge(48,76,64,10,1),
'keep-the-charge':W(58,42,12,48)+me(26,66)+ring(50,66,6)+`<path class="arrow" d="M26 50Q30 18 72 24M62 17l11 7l-10 8"/>`+me(92,26)+L(114,26,152,26,'fat'),
'quick-reload':mag(4,4,30,32)+turn(104,47,15)+`<path class="speed" d="M128 36H150M132 45H154M128 54H150"/>`,
'vent-on-reload':me(20,34)+`<path class="steam" d="M46 34q-6-7 0-13t0-13M58 34q-6-7 0-13t0-13M70 34q-6-7 0-13t0-13"/>`+key(118,28,'R')+gauge(30,64,100,14,.1),
'single-shell-rhythm':mag(1,1,16,32)+arrow(32,45,46,45)+dash([56],20,'huge')+arrow(88,45,102,45)+mag(1,1,110,32)+turn(136,46,9),
'dump-the-rest':me(20,56)+mag(4,4,24,8)+fan(9,14,100,'mid',40,56),
'few-spare-rounds':mag(2,2,34,32).replace(/full/g,'full sp')+mag(5,0,76,32),
'miss-gives-back':me(20,52)+L(40,46,140,14)+foe(112,48)+`<path class="arrow" d="M146 20C158 78 100 88 40 66M51 60L40 66L47 76"/>`+T(132,80,'+1'),
'waits-for-its-shot':me()+L(40,36,116,36,'mid')+foe(134,45,'hurt')+`<path class="arrow red" d="M116 56H46M55 50L46 56L55 62"/>`+clock(80,74,10),
'throw-away-magazine':mag(5,2,16,8)+arrow(42,38,42,52)+mag(2,2,32,58)+times(68,71)+arrow(80,21,96,21)+mag(5,5,102,8),
'two-step-reload':T(14,38,'1')+mag(1,0,34,8)+arrow(38,40,38,66)+arrow(62,45,82,45)+T(94,38,'2')+mag(1,1,114,46)+arrow(118,38,118,14),
'chain-lightning':me()+L(40,45,78,45)+bolt(90,45,124,18)+bolt(124,18,146,62)+foe(88,45,'hurt')+foe(126,18,'hurt')+foe(144,66,'hurt'),
'chain-grows':me()+L(40,45,62,45,'thin')+bolt(74,45,104,20)+bolt(104,20,136,64,'big')+foe(72,45,'hurt')+foe(104,20,'hurt')+`<circle class="foe hurt" cx="138" cy="64" r="11"/>`,
'two-effects-react':snow(22,45,12)+plus(47,45)+bolt(72,24,72,66)+eq(98,45)+boom(132,45,21),
'heavy-load':me()+fan(7,14,38,'mid')+foe(92,45,'hurt')+`<path class="time" d="M112 22V68"/>`,
'linked-shots':me()+[21,37,53,69].map(y=>L(40,45+(y-45)*.25,148,y)).join('')+[78,106,134].map(x=>[0,1,2].map(i=>{const f=(x-40)/108,q=k=>{const y=[21,37,53,69][k];return 45+(y-45)*.25+(y-45)*.75*f};return P(`M${x} ${q(i).toFixed(1)}l4 ${((q(i+1)-q(i))*.4).toFixed(1)}h-7l3 ${((q(i+1)-q(i))*.6).toFixed(1)}`,'zap thin')}).join('')).join(''),
'sticks-then-bursts':me()+L(40,45,112,45)+foe()+dot(125,45,4.5,'sp')+clock(134,18,11),
'stick-and-detonate':me()+key(66,44,'R')+boom(122,45,30)+foe(122,45)+dot(112,37,3.6,'sp')+dot(113,54,3.6,'sp')+dot(131,36,3.6,'sp')+dot(132,53,3.6,'sp'),
'forks-on-hit':me()+L(40,45,80,45,'mid')+L(98,42,132,22)+L(98,48,132,68)+foe(90,45,'hurt')+foe(140,18,'hurt')+foe(140,72,'hurt'),
'wall-slam':me()+fan(5,10,46)+W(126,6,14,78)+boom(122,45,17)+foe(112,45,'hurt')+arrow(78,74,114,74),
'big-bullet':me()+L(40,45,80,45,'thin dash')+foe(116,63,'hurt')+dot(98,45,15),
'pull':me()+L(40,42,126,30)+foe(136,28,'ghost')+arrow(126,38,98,54)+foe(86,60,'hurt'),
'two-stage':me(20,58)+W(76,40,10,44)+`<path class="shot dash" d="M38 50Q66 4 114 18"/>`+fan(5,30,34,'',120,28,90)+boom(120,22,13)+foe(110,68,'hurt')+foe(132,68,'hurt'),
'returns':me()+foe(104,45,'hurt')+`<path class="arrow red" d="M40 34Q142 4 146 45T46 58M57 50L46 58L57 65"/>`,
'beams-join':me(20,20)+me(20,70)+L(40,22,84,45,'mid')+L(40,68,84,45,'mid')+L(84,45,128,45,'huge')+foe(144,45,'hurt'),
'shrinks-them':me()+L(40,45,72,45)+`<circle class="foe ghost" cx="92" cy="45" r="14"/>`+arrow(112,45,126,45)+`<circle class="foe" cx="140" cy="45" r="5"/>`,
'blocks-healing':me()+L(40,45,76,45)+foe(90,45,'hurt')+foe(144,45)+plus(117,45)+`<path class="arrow red" d="M105 57L129 33"/>`,
'from-the-far-end':me()+W(90,26,8,38)+W(148,6,10,78)+foe(112,45,'hurt')+`<path class="shot fat" d="M146 45H132"/><path class="arrow red" d="M126 45l8-7M126 45l8 7"/>`+`<path class="shot thin dash" d="M40 40L88 14H146"/>`,
'armour-pierce':me()+L(40,45,120,45,'mid')+foe(132,45,'hurt')+`<rect class="armour" x="114" y="27" width="36" height="36" rx="6"/>`,
'fast-bullets':me()+L(64,45,146,45,'fat')+`<path class="speed" d="M46 34H96M46 56H96"/>`,
'blinding-shell':me()+L(40,45,88,45)+boom(120,45,36)+foe(120,45)+`<rect class="gun" x="110" y="41" width="20" height="7" rx="1"/>`,
'every-nth':me()+[0,1,2,3,4,5,6,7,8,9].map(i=>dot(48+i*11,45,i%5===4?6:2.8,i%5===4?'sp':'')).join(''),
'finisher':me()+L(40,45,122,45,'mid')+foe(134,45,'hurt')+gauge(116,20,36,9,.18),
'turns-them':me(20,45)+L(40,45,74,45)+ring(88,45,14,'red')+foe(88,45)+`<path class="arrow red" d="M104 38L122 28M104 52L122 62M113 27l10 1l-5 9M118 53l5 9l-10 1"/>`+foe(138,22,'hurt')+foe(138,68,'hurt'),
'hit-calls-more':me()+L(40,45,112,45,'thin')+foe(126,45,'hurt')+arrow(152,14,136,34,'red')+arrow(126,6,126,30,'red')+arrow(100,14,116,34,'red'),
'shoot-your-own-kit':me()+L(40,45,84,45)+`<rect class="kit" x="86" y="33" width="24" height="24" rx="3"/>`+bolt(110,40,136,20)+bolt(110,50,136,70)+foe(142,18,'hurt')+foe(142,72,'hurt'),
'safe-while-busy':me(70,45)+`<circle class="shield" cx="70" cy="45" r="21"/>`+key(122,44,'R'),
'hurt-is-strong':me(24,50)+gauge(8,22,38,9,.2)+dot(20,70,3)+dot(29,76,2.5)+L(48,50,148,50,'huge'),
'gun-beside-you':me(24,62)+`<g transform="translate(10 18) scale(.62)">${gunshape(0,0)}</g>`+L(48,23,122,40)+L(44,62,122,50,'mid')+foe(134,45,'hurt'),
'glass-cannon':me()+`<path class="crackline" d="M16 38L22 44L17 49L23 53"/>`+L(40,45,120,45,'huge')+foe(136,45,'hurt'),
'star-when-hurt':gauge(8,8,40,10,.45)+me(86,48)+[0,45,90,135,180,225,270,315].map(a=>L(86+20*Math.cos(rad(a)),48+20*Math.sin(rad(a)),86+38*Math.cos(rad(a)),48+38*Math.sin(rad(a)))).join(''),
'last-word':boom(66,46,38)+out(66,46,9,1)+foe(112,30,'hurt')+foe(144,64),
'falls-from-above':me()+ring(118,58,20,'red')+`<path class="shot huge" d="M118 0V28"/><path class="arrow red" d="M108 34L118 46L128 34"/>`+foe(118,60),
'gun-picks-the-target':me(16,48)+foe(80,20)+foe(80,74)+foe(140,30)+foe(110,52)+ring(110,52,14,'red')+arrow(110,8,110,30,'red'),
'effects-in-order':[0,1,2,3].map(i=>`<circle class="step" cx="${20+i*40}" cy="45" r="13"/>`+T(16+i*40,52,i+1)+(i<3?arrow(37+i*40,45,45+i*40,45):'')).join(''),
'recipe-needs-a-prize':card(6,27,'pick')+card(26,27,'pick')+plus(63,45)+`<rect class="kit" x="76" y="34" width="26" height="22" rx="3"/><path class="needle" d="M76 42h26M89 34v22"/>`+eq(115,45)+star(141,45),
'earned-name':card(10,27,'pick')+card(38,27,'pick')+plus(74,45)+card(86,27,'pick')+arrow(116,45,126,45)+star(145,45,.7),
'elements-merge':dot(34,26,13)+dot(34,64,13,'cold')+arrow(54,34,82,42)+arrow(54,58,82,50)+boom(116,46,28),
'popular-gets-less':[0,1,2].map(i=>[0,1,2].map(j=>`<circle class="me" cx="${18+j*15}" cy="${50+i*15}" r="6"/>`).join('')).join('')+`<rect class="bar" x="72" y="66" width="16" height="20"/><circle class="me" cx="112" cy="80" r="6"/><rect class="bar sp" x="130" y="16" width="16" height="70"/>`,
'double-upgrades':card(30,27)+arrow(62,45,82,45)+card(94,20,'pick')+card(108,32,'pick'),
'pay-at-a-bench':me(26,38)+`<rect class="kit" x="52" y="50" width="68" height="12" rx="2"/><path class="needle" d="M60 62v18M112 62v18"/>`+gunshape(58,30)+arrow(138,62,138,24,'red'),
'luck-by-gun':me(18,24)+dash([46,84],18,'huge',24)+me(18,66)+dash([44,55,66,77,88,99],5,'fat',66)+`<rect class="bar sp" x="126" y="6" width="16" height="34"/><rect class="bar" x="126" y="70" width="16" height="10"/>`,
'sure-thing-levels':[...Array(9)].map((_,i)=>i%4===2?'':dot(22+i*14.5,58,3,'ink')).join('')+[2,6].map(i=>card(10+i*14.5,18,'gold')+`<path class="needle" d="M${22+i*14.5} 58v8"/>`).join(''),
'big-shot-on-a-clock':clock(34,45,17)+arrow(58,45,76,45)+dash([90],48,'huge'),
'buy-and-lose':`<circle class="coin" cx="28" cy="45" r="14"/>`+arrow(48,45,62,45)+`<g transform="translate(66 38) scale(.8)">${gunshape(0,0)}</g>`+arrow(114,45,126,45)+out(142,45,9,1),
'comeback-boost':out(24,45,9,1)+arrow(40,45,54,45)+me(74,45)+ring(74,45,16)+arrow(100,45,144,45),
'death-takes-xp':gauge(20,30,120,16,.5)+arrow(112,18,82,18,'red')+out(80,68,9,1),
'new-picks-every-life':out(24,45,9,1)+arrow(40,45,54,45)+card(64,27)+card(94,27,'pick')+card(124,27),
'melts-with-deaths':steps([60,46,32,18,8],0,24)+[1,2,3,4].map(i=>out(32+i*22,70-[46,32,18,8][i-1]-3,5,1)).join(''),
'settles-in':[[16,10],[45,5],[74,1.5]].map(([y,a],i)=>T(4,y+7,i+1)+me(28,y)+fan(5,a,84,'fine',48,y)).join(''),
'it-jams':gunshape(40,38)+`<path class="steam" d="M94 32q-6-8 2-14t2-14"/>`+times(122,44),
'bounce':W(30,0,120,10)+W(90,30,26,60)+me(24,66,-34)+P('M40 55L107 10L137 30')+foe(144,35,'hurt'),
'bounce-ramp':W(20,0,136,8)+W(20,82,136,8)+me(14,58,-50)+P('M26 45L57 8')+P('M57 8L118 82','mid')+P('M118 82L140 56','fat')+foe(146,48,'hurt'),
'bounce-seek':W(30,0,120,10)+me(22,70,-40)+P('M37 58L93 10Q126 38 131 60')+foe(132,68,'hurt'),
'wall-fan':me(18,70,-30)+W(80,0,74,10)+P('M34 61L118 12','mid')+fan(5,24,44,'',118,12,62)+foe(134,54,'hurt'),
'burn':me()+fan(5,12,72,'hotline')+foe(134,45,'hurt')+`<path class="flame" d="M128 34q-4-10 4-16q2 6 6 6q6-4 4-10q10 8 4 20z"/>`,
'same-slot-excludes':card(34,27,'pick')+times(80,45)+card(102,27),
'ammo-is-money':mag(3,3,20,32)+eq(70,46)+[96,110,124].map((x,i)=>`<circle class="coin" cx="${x+4}" cy="${52-i*7}" r="12"/>`).join(''),
'cloak-from-magazine':me(22,45)+arrow(46,45,60,45)+`<circle class="me gone" cx="80" cy="45" r="8"/>`+ring(80,45,12)+cloud(66,24)+cloud(72,70)+mag(4,2,106,32)
});
self.glyph=id=>`<svg class="g" viewBox="0 0 160 90" aria-hidden="true">${self.GLYPH[id]||me()+T(100,52,'?')}</svg>`;
for(const i of ['more-pellets','choke','sawed-off','longer-barrel','one-hit-per-man','muzzle-blast','bullet-hose','refund-on-hit','pierce','one-slug','push','slow','stick-and-detonate','flechette','marked-target','third-hit-counts','three-balls','carries-a-second-load','second-man-bonus','hugs-walls','grows-with-distance','homing','bounces-off-people','bleed','mark-then-seek','steer','delayed-damage','lob','fresh-target','tied-together','stun','wall-pierce','weak-spot','knocks-the-gun-away','stay-on-him','steady-beam','narrow-while-aiming','from-behind','through-a-lens','second-muzzle','show-the-wound','sends-shots-back','one-way-shield','hits-build-armour','one-hand-when-busy','second-fire-turret','lifesteal','extra-hits-fade','sure-pellets','earns-faster','friend-lends-effect','extra-window','clean-hit-jump','freeze-build-up','heats-their-gun']) GLYPH[i]=GLYPH[i].replace(/class="foe ?"/g,'class="foe hurt"');
}
