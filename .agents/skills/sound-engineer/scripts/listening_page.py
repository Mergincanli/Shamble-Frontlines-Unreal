"""Make one self-contained offline review page. Use only material cleared for embedding."""
import argparse, base64, json, html
from pathlib import Path
import sound_check as c

PAGE=r"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>@TITLE@</title><style>
*{box-sizing:border-box}body{margin:0;background:#101519;color:#f3f5ef;font:16px/1.5 system-ui,sans-serif}
main{width:min(920px,94%);margin:5vh auto}header,.bar,article,.line{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
header{justify-content:space-between;border-bottom:1px solid #3c474d;padding-bottom:15px}
small,.tag{font:12px/1.5 ui-monospace,monospace;letter-spacing:.07em;color:#acb9be}
.tag{color:#8ce4ca;font-weight:bold}h1{font-size:clamp(24px,4vw,36px);line-height:1.15;margin:12px 0;overflow-wrap:anywhere}
button,a,input{font:inherit}button,a{cursor:pointer;background:#28333a;border:1px solid #46565e;color:inherit;border-radius:8px;padding:8px 14px;text-decoration:none}
button:hover,a:hover,button:focus-visible{border-color:#9ce9d3}button:disabled{opacity:.55}
input{accent-color:#7be2c2}input[type=range]{width:115px}label{cursor:pointer;white-space:nowrap;display:flex;align-items:center;gap:5px}
.bar{margin:20px 0;gap:12px 20px;font-size:14px}article{padding:18px;border:1px solid #303d43;border-radius:12px;background:#192126;margin:10px 0}
article.on{border-color:#8ce4ca}.play{background:#96e8d0;color:#14282a;border:none;font-weight:650;min-width:76px}
.line{flex:1;min-width:180px;justify-content:space-between;gap:4px}b{overflow-wrap:anywhere}canvas{width:100%;height:68px;display:block}
#status{color:#bdd1d5;min-height:26px}#pick{flex:1;min-width:160px;background:#121b1f;border:1px solid #46565e;border-radius:8px;padding:11px;color:inherit}
@media(max-width:600px){article{padding:12px;gap:10px}.line{order:-1;flex-basis:100%}.bar{gap:10px}}
</style><main><header><div><div class="tag">ASTRA &nbsp; / &nbsp; SOUND ENGINEER</div><h1>@TITLE@</h1><small>1–9 play &nbsp; • &nbsp; Space stops &nbsp; • &nbsp; Offline</small></div><button id="stop">Stop</button></header>
<div class="bar"><label><input id="match" type="checkbox" checked>Match level</label><label><input type="checkbox" id="mono">Mono</label><label><input id="loop" type="checkbox">Loop</label><label>Volume <input type="range" id="vol" min="0" max="100" value="55"></label><button id="blind">Shuffle blind</button></div>
<div id="status" role="status">Decoding audio…</div><div id="rows"></div>
<div class="bar"><input id="pick" aria-label="Listening notes" placeholder="Pick a take, then add notes"><button id="copy">Copy notes</button></div>
<small>Matching uses the loudest 400 ms. It only turns louder files down. Disable it for mix balance. WAV downloads keep their original levels.</small></main>
<script>
const data=@DATA@, $=id=>document.getElementById(id), ctx=new AudioContext(), master=ctx.createGain();
master.connect(ctx.destination);let sources=[],hidden=false,order=data.tracks.slice(),version=0,chosen=null;
$('loop').checked=data.loop;$('match').checked=data.match;$('vol').oninput=()=>master.gain.setTargetAtTime($('vol').value/100,ctx.currentTime,.009);master.gain.value=.55;
function stop(){version++;for(const a of sources){try{a.stop()}catch{}}sources=[];document.querySelectorAll('article').forEach(e=>e.classList.remove('on'))}
$('stop').onclick=stop;for(const k of ['match','mono','loop'])$(k).onchange=stop;
async function play(i,repeat=1){
 stop();const v=version;await ctx.resume();if(v!==version)return;
 const r=order[i],node=ctx.createGain(),loop=$('loop').checked;
 if(loop)repeat=1;
 node.gain.value=10**(($('match').checked?r.db:0)/20)/Math.min(repeat,Math.max(1,Math.ceil(r.audio.duration/(data.every||1))));
 node.connect(master);const start=ctx.currentTime+.035;
 for(let j=0;j<repeat;j++){
  const a=ctx.createBufferSource();a.buffer=$('mono').checked?r.mono:r.audio;a.loop=loop;a.connect(node);
  a.start(start+j*data.every);sources.push(a)
 }
 $('t'+i).classList.add('on');sources.at(-1).onended=()=>{if(version===v)$('t'+i).classList.remove('on')};
}
function button(parent,label,fn,cls=''){let e=document.createElement('button');e.textContent=label;e.onclick=fn;e.className=cls;parent.append(e)}
function draw(){
 const target=$('rows');target.replaceChildren();$('status').textContent=hidden?'Choose a take before revealing the names.':'Ready · '+order.length+' takes';
 order.forEach((r,i)=>{
  const row=document.createElement('article');row.id='t'+i;target.append(row);
  button(row,'Play',()=>play(i),'play');
  const line=document.createElement('div');line.className='line';row.append(line);const b=document.createElement('b');line.append(b);
  b.textContent=(i+1)+'   '+(hidden?'Take '+String.fromCharCode(65+i):r.name);
  if(!hidden){
   const meta=document.createElement('small');meta.textContent=r.audio.duration.toFixed(2)+' s   /   '+r.lufs+' LUFS';line.append(meta);
   const cv=document.createElement('canvas');cv.width=1280;cv.height=112;line.append(cv);
   const g=cv.getContext('2d');g.fillStyle='#39464d';g.fillRect(0,55,1280,1);g.fillStyle='#91d8c8';
   const channels=Array.from({length:r.audio.numberOfChannels},(_,j)=>r.audio.getChannelData(j));
   const width=Math.max(1,Math.round(1280*r.audio.duration/data.span));
   for(let p=0;p<width;p++){let pk=0;for(let j=Math.floor(p*r.audio.length/width);j<Math.ceil((p+1)*r.audio.length/width);j++)
    for(const samples of channels)pk=Math.max(pk,Math.abs(samples[j]||0));g.fillRect(p,56-55*pk,1,110*pk)}
  }
  if(data.every)button(row,'×5',()=>{$('loop').checked=false;play(i,5)});
  button(row,'Pick',()=>{chosen=i;$('pick').value=(hidden?'Take '+String.fromCharCode(65+i):r.name)+' — ';$('pick').focus()});
  if(!hidden){const a=document.createElement('a');a.textContent='WAV';a.href=r.url;a.download=r.file;row.append(a)}
 })
}
$('blind').disabled=true;
$('blind').onclick=()=>{
 stop();hidden=!hidden;
 if(hidden){chosen=null;$('pick').value='';for(let i=order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}
 else if(chosen!==null){$('pick').value=order[chosen].name+'  /  '+$('pick').value}
 $('blind').textContent=hidden?'Reveal':'Shuffle blind';draw()
};
$('copy').onclick=async()=>{let t=$('pick');t.select();try{await navigator.clipboard.writeText(t.value);$('status').textContent='Notes copied'}catch{$('status').textContent=document.execCommand('copy')?'Notes copied':'Press Ctrl+C or Cmd+C'}};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey||!order[0].audio)return;
 if(e.code==='Space'){e.preventDefault();stop()}else if(/^[1-9]$/.test(e.key)&&order[e.key-1]?.audio)play(e.key-1)});
Promise.all(order.map(async r=>{
 const raw=Uint8Array.from(atob(r.data),s=>s.charCodeAt(0));
 r.url=URL.createObjectURL(new Blob([raw],{type:'audio/wav'}));r.audio=await ctx.decodeAudioData(raw.buffer);
 r.mono=ctx.createBuffer(1,r.audio.length,ctx.sampleRate);
 const z=r.mono.getChannelData(0);
 for(let c=0;c<r.audio.numberOfChannels;c++){const ch=r.audio.getChannelData(c);for(let i=0;i<z.length;i++)z[i]+=ch[i]/r.audio.numberOfChannels}
})).then(()=>{$('blind').disabled=false;draw()}).catch(()=>{$('status').textContent='This browser could not decode a file. Try standard PCM WAV.'});
</script></html>"""

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('page',type=Path)
    p.add_argument('files',nargs='+')
    p.add_argument('--title',default='Listen & compare')
    p.add_argument('--every',type=float,default=0,help='Seconds between shots in a five-event test')
    p.add_argument('--loop',action='store_true')
    p.add_argument('--raw',action='store_true',help='Start at original levels')
    a=p.parse_args()
    if a.page.suffix.lower()!='.html' or not 0<=a.every<300:p.error('Choose an HTML page and valid interval')
    tracks=[]
    for name in c.expand(a.files):
        f=Path(name)
        r=c.measure(f)[0]
        if r.get('silent'):p.error('Silent input '+name)
        tracks.append(dict(name=f.stem,file=f.name,data=base64.b64encode(f.read_bytes()).decode(),
            lufs=r['loudest_400ms_lufs'],length=r['length_s'],level=r['loudest_400ms_lufs']+(3 if r['channels']==1 else 0)))
    quiet=min(t['level'] for t in tracks)
    for t in tracks:t['db']=round(quiet-t['level'],1)
    data=dict(tracks=tracks,span=max(.001,max(t['length'] for t in tracks)),every=a.every,loop=a.loop,match=not a.raw)
    with a.page.open('x',encoding='utf-8') as file:
        file.write(PAGE.replace('@TITLE@',html.escape(a.title).replace('@','&#64;')).replace('@DATA@',json.dumps(data).replace('<','\\u003c')))
    print(a.page,len(tracks),'tracks')
if __name__=='__main__':main()
