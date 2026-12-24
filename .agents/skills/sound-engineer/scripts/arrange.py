"""Assemble recorded or generated WAVs from an editable JSON cue sheet. No DAW required."""
from pathlib import Path
import argparse, hashlib, json
from soundkit import SR, load, save, gain, fade, high, stereo, np

def frames(t):
    if not np.isfinite(t) or t<0: raise ValueError('Times must be finite and nonnegative')
    return int(round(t*SR))

def build(path,out):
    base=path.parent
    data=json.loads(path.read_text(encoding="utf-8-sig"))
    bpm=float(data.get('bpm',120))
    if not 1<=bpm<=1000: raise ValueError("Check BPM")
    def beat(n): return frames(float(n)*60/bpm)
    looped=bool(data.get('loop',False))
    if 'bars' in data and 'seconds' in data: raise ValueError('Choose bars or seconds')
    n=beat(data['bars']*data.get('beats_per_bar',4)) if 'bars' in data else frames(data['seconds'])
    if n<48: raise ValueError('Timeline too short')
    if set(data)-set('bpm bars beats_per_bar seconds loop peak bits tracks end_fade'.split()):raise ValueError("Unknown timeline option")
    parts,provenance={},{}
    for track in data['tracks']:
        if set(track)-set('file name at beat trim length db pan fade_in fade_out hp repeat every every_beats wrap auto'.split()):
            raise ValueError('Unknown track option in '+str(track))
        k=track['name']
        if k in parts: raise ValueError('Duplicate track '+k)
        f=base/track['file']
        if f.suffix.lower()!='.wav': raise ValueError('Use authorized local WAVs')
        x=load(f)
        provenance[k]=dict(file=f.name,sha256=hashlib.sha256(f.read_bytes()).hexdigest())
        if 'at' in track and 'beat' in track: raise ValueError('Choose at or beat')
        q=frames(track.get('trim',0))
        length=frames(track['length']) if 'length' in track else len(x)-q
        if length<=0 or q+length>len(x):raise ValueError('Source too short for '+k)
        x=x[q:q+length].copy()
        if 'hp' in track: x=high(x,track['hp'])
        if 'pan' in track:
            if x.ndim!=1 or abs(track['pan'])>1:raise ValueError('Pan mono files with -1 to 1')
            x=stereo(x,track['pan'])/np.sqrt(2)
        for key in ('fade_in','fade_out'):
            m=frames(track.get(key,0))
            if m:
                if m<2 or m>len(x):raise ValueError('Check fades on '+k)
                ramp=.5-.5*np.cos(np.linspace(0,np.pi,m))
                if x.ndim==2:ramp=ramp[:,None]
                if key=='fade_in':x[:m]*=ramp
                else:x[-m:]*=ramp[::-1]
        y=np.zeros((n,)+x.shape[1:])
        count=track.get('repeat',1)
        if not isinstance(count,int) or count<1 or count>10000:raise ValueError('Check repeat')
        gap=track.get('every',0)
        gapbeat=track.get('every_beats',0)
        if (gap and gapbeat) or (count>1 and max(gap,gapbeat)<=0):raise ValueError('Choose one positive repeat interval')
        for i in range(count):
            at=frames(track.get('at',0)+i*gap+(track.get('beat',0)+i*gapbeat)*60/bpm)
            if at>=n:raise ValueError('Start outside timeline for '+k)
            if at+len(x)>n and not (looped and track.get('wrap',False)):
                raise ValueError('Tail crosses end on '+k+'. Extend, trim or intentionally wrap.')
            j=0
            while j<len(x):
                m=min(n-at,len(x)-j)
                y[at:at+m]+=x[j:j+m]
                j+=m
                at=0
        if 'auto' in track:
            points=np.array(track['auto'],float)
            if points.ndim!=2 or points.shape[1]!=2 or not len(points) or np.any(np.diff(points[:,0])<=0):
                raise ValueError('Automation needs ordered [seconds,dB] points')
            env=gain(np.interp(np.arange(n)/SR,points[:,0],points[:,1]))
            y*=env[:,None] if y.ndim==2 else env
        parts[k]=(y,0,track.get('db',0))
    clean=dict(data,tracks=[dict(t,file=Path(t['file']).name) for t in data['tracks']])
    save(out,parts,peak=data.get('peak',-3),bits=data.get('bits',24),looped=looped,out=data.get('end_fade',.01),
         notes=dict(cue=clean,inputs=provenance))
    print(out,n,'frames',len(parts),'tracks')

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('sheet',type=Path)
    p.add_argument('output',type=Path)
    a=p.parse_args()
    build(a.sheet,a.output)
