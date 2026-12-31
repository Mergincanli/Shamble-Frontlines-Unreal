// Colour design for a proof. Geometry & silhouettes come from the release,
// brush placement from the team's already approved cluster charts.
const fs=require('node:fs'),path=require('node:path');
const req=require('node:module').createRequire(path.join(process.cwd(),'study.cjs'));
const {createCanvas,ImageData,Path2D}=req('@napi-rs/canvas');
const {PNG}=req('pngjs');
module.exports=function paint(R) {
const charts=require('./Sprays.cjs');
const order=['Poplar','Birch','Oak','Pine'], ink=[
  [[46,94,58],[112,153,58],[201,202,67],[44,56,50],[100,91,67],[177,151,105]],
  [[39,104,75],[94,167,92],[168,212,105],[64,52,52],[184,171,140],[247,232,197]],
  [[39,87,54],[84,137,64],[154,180,69],[54,41,38],[108,74,51],[179,132,80]],
  [[24,76,76],[58,126,102],[133,173,105],[68,44,40],[142,79,47],[209,139,80]]
];
const cap=(x,m=1)=>Math.max(0,Math.min(m,x)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rgb=v=>'rgb('+v.map(t=>Math.round(cap(t,255))).join(',')+')';
const grad=(a,b,c,t)=>t<.5?mix(a,b,cap(2*t)):mix(b,c,cap(2*t-1));
const rnd=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};let r=rnd(477);
const atlas={width:2048,height:2048,data:Buffer.alloc(2048*2048*4)}, A=atlas.data;
function set(x,y,p){let i=(x+2048*y)*4;for(let j=0;j<4;j++)A[i+j]=Math.round(cap(p[j]??255,255))}
function fill(g,d,c,aa=1){g.fillStyle=Array.isArray(c)?rgb(c):c;g.globalAlpha=aa;g.fill(typeof d==='string'?new Path2D(d):d);g.globalAlpha=1}
const hex=[[280,584],[544,427],[544,141],[280,16],[16,141],[16,427]];
const norm=hex.map(([x,y],j)=>{let [p,q]=hex[(j+1)%6],l=Math.hypot(p-x,q-y);return [x,y,(q-y)/l,(x-p)/l]});
const dist=(x,y)=>Math.min(...norm.map(([a,b,nx,ny])=>(x-a)*nx+(y-b)*ny));
function clip(st,a,b,c,d){let i=(a+b*512)*4;return st[i+c]||d||0}
function branch(g,pts,w,pine=false){
  for(let i=1;i<pts.length;i++){
    let [x,y]=pts[i-1],[u,v]=pts[i];let m=w*(1-.73*(i-1)/pts.length);
    g.lineCap='round';for(let [s,col] of [[1,'#543f29'],[.60,pine?'#b66e33':'#9f743a'],[.21,'#cfa354']]){
      g.beginPath();g.strokeStyle=col;g.lineWidth=m*s;g.moveTo(x,y);g.lineTo(u,v);g.stroke();
    }
  }
}
function createBlade(i,buf,j,pigment,variation) {
 let [shade,body,lit]=ink[i],base=grad(shade,body,lit,pigment);
 const side=variation%2?1:-1, stem=[119,111,53], pine=i===3;
 let blade=createCanvas(256,256),g=blade.getContext('2d'),im=g.createImageData(256,256);
 let mask=new Uint8Array(256*256),ar=new Uint8Array(256*256),shape=[];
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
   let k=y*256+x, p=((j%2*256+x)+(Math.floor(j/2)*256+255-y)*512)*4;
   if(buf[p+3]>113)mask[k]=1;
 }
 let expanded=mask.slice();
 // The pairs of fine needles become tapering grouped strokes in the cutout.
 if(pine){
   for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    let id=y*256+x;if(!mask[id])continue;
    let d=y<50?3:y>221?1:6;
    for(let b=Math.max(0,y-d);b<=Math.min(y+d,255);b++)for(let a=Math.max(0,x-d);a<=Math.min(x+d,255);a++)if((a-x)**2+(b-y)**2<d*d)expanded[b*256+a]=1;
   }
 }
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
   let k=y*256+x, p=((j%2*256+x)+(Math.floor(j/2)*256+255-y)*512)*4;
   if(!expanded[k])continue;
   let edge=!expanded[k-2]||!expanded[k+2]||!expanded[k-512]||!expanded[k+512];
   const q=pine?(.2+.12*(1-y/256)+.21*mask[k]+.20*(1-y/256)):(.31+.28*(1-y/256)+.12*((x-128)*side>0)+.07*(buf[p+1]>147));
   let tone=mix(mix(shade,base,.38),mix(base,lit,.4),cap((Math.floor(q*5)/5-.07)*1.3));
   if(edge)tone=mix(tone,shade,.55);
   if(pine&&mask[k])tone=mix(tone,lit,.25);
   if(y>225&&Math.abs(x-128)<9)tone=stem;
   im.data.set([...tone,255],k*4);
   if(y%5===0||x%7===0)shape.push([(x-128)/256,(y-128)/256]);
 }
 g.putImageData(im,0,0);
 if(pine){
   g.save();g.globalCompositeOperation='source-atop';
   const light=mix(base,[207,221,119],.54);
   for(let t=0;t<6;t++){
    let y=45+t*29,off=(34+t*17)*(1+.12*Math.sin(variation+t*3.47));
    for(let s of [-1,1]){
     let x=128+off*s;
     fill(g,'M121 '+(y+48)+' Q'+(128+off*.4*s)+' '+(y+46)+' '+x+' '+(y-42)+' L'+(x-14*s)+' '+(y-2)+' Q'+(138+off*.5*s)+' '+(y+32)+' 133 '+(y+52)+'Z',s==side?light:shade,.6);
    }
   }
   fill(g,'M125 210 L118 43 L131 8 L126 99 L146 60 L132 156 L178 120 L132 203Z',light,.64);
   g.restore();
 }else{
   g.save();g.globalCompositeOperation='source-atop'; if(side===-1){g.translate(256,0);g.scale(-1,1)}
   let accent=mix(base,[249,229,125],.62);
   const v=variation*4;
   fill(g,'M21 142 Q58 42 129 16 L79 96 87 73 54 120 62 91 19 180Z',accent,.33);
   fill(g,'M125 232 L130 22 Q115 99 129 124 L87 97 L111 129 L81 114 L115 161 40 122 L99 176 47 157 Q63 205 125 232Z',shade,.23);
   fill(g,'M48 117 L94 65 L67 106 L73 92Z',accent,.77);
   fill(g,'M148 183 Q190 183 220 119 L192 168 207 160 Q165 202 148 183Z',accent,.49);
   for(let k=0;k<4;k++){
    let y=63+38*k+v*.45;
    for(let s of [-1,1]){
     let x=128+s*(i===2?90:41+16*k),yn=y-(i===2?33:47);
     fill(g,'M128 '+y+' Q'+(128+s*34)+' '+(y-3)+' '+x+' '+yn+' Q'+(128+s*30)+' '+y+' 128 '+(y+5)+'Z',accent,.57);
    }
   }
   fill(g,'M129 240 L124 160 128 9 131 166 134 222Z',accent,.9);
   for(let z=0;z<4;z++){
    let x=49+r()*79,y=85+r()*70;
    fill(g,'M'+x+' '+y+'l19 -17 -11 15 -13 8Z',accent,.27);
   }
   g.restore();
 }
 return {blade,shape};
}
function anchor(spec,scale,a,rot){
 let [x,y]=spec,c=Math.cos(rot),s=Math.sin(rot);
 const bound=norm.map(([u,v,n,m])=>Math.min(...a.shape.map(([x,y])=>n*(x*scale[0]*c-y*scale[1]*s)+m*(x*scale[0]*s+y*scale[1]*c))));
 for(let k=0;k<4;k++)for(let j=0;j<6;j++){
   let [u,v,n,m]=norm[j],d=9-((x-u)*n+(y-v)*m+bound[j]);if(d>0){x+=n*d;y+=m*d}
 }
 return {x,y,w:scale[0],h:scale[1],a,rot};
}
function put(g,l){g.save();g.translate(l.x,l.y);g.rotate(l.rot);g.drawImage(l.a.blade,-l.w/2,-l.h/2,l.w,l.h);g.restore()}
const leafData=[], barkData=[],colors=[];
for(const [i,k] of order.entries()){
 const buf=fs.readFileSync(path.join(R,k+'_leaf.rgba'));
 let l=Array.from({length:7},(_,u)=>Array.from({length:4},(_,j)=>createBlade(i,buf,i===1&&j===1?2:j,.10+.144*u,j)));
 leafData.push(l);
 barkData.push(fs.readFileSync(path.join(R,k+'_bark.rgba')));
}
function stamp(i,id){
 const isP=i===3;
 let g0=createCanvas(1120,1200),g=g0.getContext('2d');g.scale(2,2);
 const chart=charts[[[0,2,4,5],[1,3,5,4],[0,2,4,5],[1,3,4,5]][i][id]];
 let l=chart.leaves.map(([x,y,ang,h,w,p],j)=>{
   const a=leafData[i][p][Math.floor(r()*4)];
   const d=(id<2?1.06:.995)*[1.08,.99,1.08,1.27][i]*(.94+r()*.12);
   const rot=(isP?(x-280)*.004+(r()-.5)*.8:ang*Math.PI/180+(r()-.5)*.27);
   return anchor([x,y],[w*d*[.88,.97,.88,.92][i],h*d*[1.07,.965,1.09,1.19][i]],a,rot)
 });
 for(let b=0;b<chart.branches.length;b++) branch(g,chart.branches[b].map(([x,y])=>[x,Math.min(543,y)]),b?8:11,isP);
 const nodes=chart.branches.flat();
 for(let {x,y,h,rot} of l){
   let sx=x-.38*h*Math.sin(rot),sy=y+.38*h*Math.cos(rot);
   let from=nodes.slice(1).sort(([a,b],[c,d])=>Math.hypot(sx-a,sy-b)-Math.hypot(sx-c,sy-d))[0];
   branch(g,[from,[sx,sy]],6,isP);
 }
 for(let z of l)put(g,z);
 let small=createCanvas(384,512),ctx=small.getContext('2d');ctx.drawImage(g0,0,0,384,512);
 let data=ctx.getImageData(0,0,384,512).data,inside=0,painted=0;
 let furthest=100;
 for(let y=0;y<512;y++)for(let x=0;x<384;x++){
   let f=(x+y*384)*4,h=dist((x+.5)/384*560,(y+.5)/512*600);
   if(h>=0)inside++;
   if(data[f+3]>114){painted++;furthest=Math.min(furthest,h)}
   set(id*384+x,i*512+y,data.subarray(f,f+4))
 }
 if(furthest<0)throw Error('Escaped hexagon '+i+' '+id+' '+furthest);
 return {leaves:l.length,clipShare:painted/inside,clearance:furthest};
}
function bleed(x0,y0,w,h){
 let q=new Int32Array(w*h),used=new Uint8Array(w*h),end=0;
 let idx=t=>4*(x0+t%w+2048*(y0+Math.floor(t/w)));
 for(let j=0;j<w*h;j++){if(A[idx(j)+3]>120){used[j]=1;q[end++]=j}}
 for(let j=0;j<end;j++){
  const t=q[j],u=idx(t);
  for(let p of [t-1,t+1,t+w,t-w]){
   if(p<0||p>=w*h||used[p]||Math.abs(p%w-t%w)>1)continue;
   let v=idx(p);A[v]=A[u];A[v+1]=A[u+1];A[v+2]=A[u+2];used[p]=1;q[end++]=p;
  }
 }
}
function core(i){
 const g0=createCanvas(256,512),g=g0.getContext('2d');g.fillStyle=rgb(ink[i][0]);g.fillRect(0,0,256,512);
 for(let j=0;j<708;j++){
   let m=24+32*r();
   put(g,{x:r()*310-25,y:r()*586-40,w:m,h:m*(1.15+.18*r()),a:leafData[i][Math.floor(r()*5)][j%4],rot:r()*Math.PI*2});
 }
 let d=g.getImageData(0,0,256,512).data;
 for(let v=0;v<512;v++)for(let u=0;u<256;u++){
   let j=(u+v*256)*4;
   let c=mix([d[j],d[j+1],d[j+2]],ink[i][0],.25);
   set(1536+u,i*512+v,[c[0]*1.01,c[1]*1.015,c[2]*.978]);
 }
}
function bark(i){
 let buf=barkData[i],pal=ink[i],g0=createCanvas(256,512),g=g0.getContext('2d'),D=g.createImageData(256,512);
 for(let y=0;y<512;y++)for(let x=0;x<256;x++){
   let m=0,c=0;
   for(let v=-2;v<3;v++)for(let u=-2;u<3;u++){
    let a=(x*2+u+512)%512,b=(512+511-y+v)%512,p=4*(a+b*512);
    m+=(buf[p]*.3+buf[p+1]*.6+buf[p+2]*.1);c++;
   }
   let e=cap((m/c-[36,60,37,43][i])/[100,166,96,118][i]);let z=.89*Math.round(e*5)/5+.11*e;
   let col=grad(pal[3],pal[4],pal[5],z);
   D.data.set([...col,255],4*(x+256*y));
 }
 g.putImageData(D,0,0);
 for(let n=0;n<160;n++){
  let x=r()*256,y=r()*512,f=r(),tt=.4+r()*.64;
  g.save();g.translate(x,y);
  if(i===1){g.rotate((r()-.5)*.2);g.scale(tt,tt);fill(g,'M-27 0L-18 -1 -13 -3 13 0 7 1 4 3 -8 2Z',f<.64?[65,62,60]:[254,246,209],.21+.53*r())}
  else {g.rotate((r()-.5)*.43);g.scale(.3+tt,tt);fill(g,'M0 -43 L1 -16 -2 5 1 0 3 26 -1 19 -1 43 -5 19 -6 15 -5 11Z',f<.49?pal[5]:pal[3],.09+.26*r())}
  g.restore();
 }
 let data=g.getImageData(0,0,256,512).data;
 for(let y=0;y<512;y++)for(let x=0;x<256;x++){
  let b=4*(y*256+x);
  set(x+1792,y+i*512,data.subarray(b,b+4));
 }
}
const proof={};
for(let i=0;i<4;i++){
 let stats=proof[order[i]]=[];
 for(let j=0;j<4;j++){stats.push(stamp(i,j));bleed(384*j,512*i,384,512)}
 core(i);bark(i);
 console.log(order[i],stats.map(t=>Math.round(100*t.clipShare)));
}
fs.mkdirSync(path.join(R,'Art'),{recursive:true});
fs.writeFileSync(path.join(R,'Art','Canopy.png'),PNG.sync.write(atlas));
fs.writeFileSync(path.join(R,'Checks','Paint.json'),JSON.stringify(proof,null,2));
const g0=createCanvas(1168,672),g=g0.getContext('2d');
const a=createCanvas(2048,2048);a.getContext('2d').putImageData(new ImageData(Uint8ClampedArray.from(A),2048,2048),0,0);
g.fillStyle='#eee6d4';g.fillRect(0,0,1168,672);
for(let i=0;i<4;i++){
 g.drawImage(a,15,i*512+12,354,482,i*292+9,12,270,292);
 g.drawImage(a,2*384+15,i*512+12,354,482,i*292+9,315,199,211);
 g.drawImage(a,1536,i*512,256,512,i*292+207,313,72,218);
 g.drawImage(a,1792,i*512,256,512,i*292+9,539,270,116);
}
fs.writeFileSync(path.join(R,'Views','Paint.png'),g0.toBuffer('image/png'));

}
