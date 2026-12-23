"""One web page to judge sounds by ear: big play buttons, the waveforms on one scale, equal loudness, and a pick to copy.

  python listening_page.py page.html FILE.wav [MORE.wav ...] [--title "SP-70 shot"] [--together "Outside=SHOT.wav+ECHO.wav"] [--every 0.5] [--loop]

--together  a button that plays files at the same moment, as the game does; can be given more than once
--every     adds "5 in a row" with this many seconds between them: the gun's real time between shots, or a step
--loop      sounds repeat without a gap until stopped: ambience, engines, music

The WAVs are inside the page, so it is one file that opens anywhere, offline. Keep it under about 20 MB.
It needs sound_check.py beside it, reads the sounds only and never replaces an existing page.
"""
import argparse, base64, html, json, os, sys
import sound_check as c

PAGE = r"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>@TITLE@</title><style>
body{margin:0;background:#F1EBDF;color:#231912;font:17px/1.4 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:24px 16px 60px}
h1{font-size:30px;margin:0 0 4px}.bar{display:flex;gap:18px;flex-wrap:wrap;align-items:center;margin:14px 0 18px}label{cursor:pointer}
section{background:#fff9ee;border:2px solid #231912;border-radius:10px;padding:12px 14px;margin:0 0 12px}section.on{background:#efe0f0}
.top{display:flex;gap:10px;align-items:center;flex-wrap:wrap}b{font-size:19px;margin-right:auto;overflow-wrap:anywhere}small{display:block;font-weight:400;font-size:14px;color:#6b5a4c}
button{font:600 16px system-ui,sans-serif;padding:10px 16px;border-radius:8px;border:2px solid #231912;background:#783278;color:#fff;cursor:pointer}button.two{background:none;color:#231912}
canvas{width:100%;height:64px;display:block;margin-top:8px}input[type=text]{flex:1;min-width:200px;font:16px system-ui;padding:9px;border:2px solid #231912;border-radius:8px;background:#fff}
</style><main><h1>@TITLE@</h1><div>Keys 1 to 9 play, space stops. Louder always seems better, so leave "same loudness" on while you choose.</div>
<div class="bar"><label><input type="checkbox" id="same" checked> Same loudness</label><button class="two" id="stop">Stop</button></div><div id="list"></div>
<div class="bar"><input type="text" id="pick" aria-label="Your pick" placeholder="Press Pick, add a word on why"><button id="copy">Copy</button></div></main><script>
const D=@DATA@,ctx=new AudioContext(),buf={},$=i=>document.getElementById(i);let live=[];
const stop=()=>{live.forEach(s=>{try{s.stop()}catch(e){}});live=[];document.querySelectorAll('section').forEach(e=>e.classList.remove('on'))};
const ready=Promise.all(Object.entries(D.files).map(async([k,v])=>{const b=Uint8Array.from(atob(v),q=>q.charCodeAt(0));buf[k]=await ctx.decodeAudioData(b.buffer)}));
async function play(i,times){await ready;await ctx.resume();stop();const r=D.rows[i],t=ctx.currentTime+.05,g=ctx.createGain();g.gain.value=10**(($('same').checked?r.gain:0)/20);g.connect(ctx.destination);
 for(let n=0;n<times;n++)for(const f of r.files){const s=ctx.createBufferSource();s.buffer=buf[f];s.loop=D.loop;s.connect(g);s.start(t+n*D.every);live.push(s)}
 const el=$('r'+i),last=live[live.length-1];el.classList.add('on');const mine=live;let left=mine.length;mine.forEach(s=>s.onended=()=>{if(!--left&&live===mine)el.classList.remove('on')})}
D.rows.forEach((r,i)=>{const s=document.createElement('section');s.id='r'+i;const top=document.createElement('div');top.className='top';const b=document.createElement('b');b.textContent=(i<9?i+1+'. ':'')+r.name;
 const m=document.createElement('small');m.textContent=r.info;b.append(m);top.append(b);const add=(t,f,c)=>{const e=document.createElement('button');e.textContent=t;if(c)e.className=c;e.onclick=f;top.append(e)};
 add(D.loop?'Loop':'Play',()=>play(i,1));if(D.every&&!D.loop)add('5 in a row',()=>play(i,5));add('Pick',()=>{$('pick').value='My pick for '+D.title+': '+r.name+', because ';$('pick').focus()},'two');
 const c=document.createElement('canvas');c.width=1720;c.height=128;s.append(top,c);$('list').append(s);
 ready.then(()=>{const x=c.getContext('2d'),W=c.width,H=c.height;x.fillStyle='#783278';for(let p=0;p<W;p++){let hi=0,lo=0;for(const f of r.files){const q=buf[f],k=q.duration/D.span,a=q.getChannelData(0),n=a.length;if(p>=W*k)continue;
  for(let j=Math.floor(p/W/k*n),e=Math.min(n,Math.floor((p+1)/W/k*n)+1);j<e;j++){if(a[j]>hi)hi=a[j];if(a[j]<lo)lo=a[j]}}x.fillRect(p,H/2*(1-hi),1,Math.max(1,H/2*(hi-lo)))}})});
$('stop').onclick=stop;$('copy').onclick=()=>{$('pick').select();document.execCommand('copy')};
addEventListener('keydown',e=>{if(e.target.id==='pick')return;if(e.key===' '){e.preventDefault();stop()}else if(e.key>='1'&&e.key<='9'&&D.rows[e.key-1])play(e.key-1,1)});
</script></html>"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('page'); ap.add_argument('files', nargs='+'); ap.add_argument('--title', default='Which one?')
    ap.add_argument('--together', action='append', default=[]); ap.add_argument('--every', type=float, default=0); ap.add_argument('--loop', action='store_true')
    a = ap.parse_args()
    if not a.page.lower().endswith('.html'): sys.exit('The first name is the page: give it an .html name.')
    if os.path.exists(a.page): sys.exit('%s exists. Choose another name.' % a.page)
    rows = [(os.path.splitext(os.path.basename(f))[0], [f]) for f in c.expand(a.files)]
    for t in a.together:
        name, _, fs = t.partition('=')
        rows.append((name.strip(), [f.strip() for f in fs.split('+')]))
    files, lufs, long = {}, {}, {}
    for f in sorted({f for _, fs in rows for f in fs}):
        try: r = c.measure(f)[0]
        except (OSError, ValueError) as e: sys.exit('%s: %s' % (f, e))
        if r.get('silent'): sys.exit('%s is silent.' % f)
        files[f] = base64.b64encode(open(f, 'rb').read()).decode(); lufs[f] = r['loudest_400ms_lufs'] - (0 if r['channels'] > 1 else -3); long[f] = r['length_s']
    level = {n: max(lufs[f] for f in fs) for n, fs in rows}; quiet = min(level.values())
    out = dict(title=a.title, loop=a.loop, every=a.every, span=max(long.values()), files=files, rows=[dict(name=n, files=fs, gain=round(quiet - level[n], 1),
               info='%.2f s, %s' % (max(long[f] for f in fs), ' + '.join(os.path.basename(f) for f in fs) if len(fs) > 1 else '%.1f dB over the quietest here' % (level[n] - quiet))) for n, fs in rows])
    text = PAGE.replace('@TITLE@', html.escape(a.title)).replace('@DATA@', json.dumps(out).replace('<', '\\u003c'))
    with open(a.page, 'x', encoding='utf-8') as f: f.write(text)
    print('%s, %.1f MB, %d buttons' % (a.page, len(text) / 1e6, len(rows)))


if __name__ == '__main__':
    main()
