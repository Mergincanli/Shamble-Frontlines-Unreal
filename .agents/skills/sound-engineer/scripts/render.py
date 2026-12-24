"""Editable starting sounds. Run with --help. Use the layer names with --gain."""
import argparse, hashlib
from pathlib import Path
import numpy as np
from soundkit import (SR, gain, rng, seconds, band, low, high, tone, ring, drive,
                      curve, sweep, stereo, decay, noise, scatter, echo, distance,
                      mix, load, save, fade, loop, wrap, PLACES)

def hits(seed, material):
    r=rng(seed)
    if material=='metal':
        modes=[(870,.36,.25),(1960,.48,.8),(2830,.25,.5),(5220,.2,.3),(8010,.14,.25)]
    else:
        modes=[(175,.16,.66),(411,.1,.79),(683,.09,.39),(1402,.054,.4),(2860,.04,.2)]
    return dict(contact=(band(noise(.044,r),580,12600)*decay(.044,.018,.0002),0,0),
                object=(ring(modes,.62,r,.017),.001,-12),
                weight=(band(noise(.19,r,-2),70,550)*decay(.19,.132,.001),.003,-4))

def foot(seed, surface):
    r=rng(seed)
    f={'gravel':(540,7300,210),'wood':(120,2400,24),'stone':(210,3500,65)}[surface]
    layers={}
    for phase,at,level in [('heel',0,0),('toe',float(r.uniform(.046,.089)),-4)]:
        layers[phase]=(band(noise(.13,r,-2),f[0],f[1])*decay(.13,.098,.002),at,level)
        layers[phase+'_sole']=(band(noise(.12,r,-3),65,390)*decay(.12,.098,.004),at,level-2)
        def grain(q):
            return ring([(q.uniform(1250,5600),.014,1)],.014)
        grit=scatter(grain,.139,f[2],r,lambda p:(1-p)**1.3)
        layers[phase+'_grit']=(grit,at+.002,level-15)
    if surface=='wood': layers['board']=(ring([(147,.19,.5),(333,.12,.3),(520,.09,.2)],.24,r,.03),.003,-11)
    return layers

def weapon(seed, recording):
    r=rng(seed)
    if recording is not None:
        return {'source':(recording,0,0)}
    t=.49
    late=curve(t,(0,.04),(.014,.075),(.043,1),(t,1))
    return dict(crack=(drive(band(noise(.055,r),760,12500)*decay(.055,.032,.00019),10),0,0),
        snap=(drive(band(noise(.06,r,-3),125,940)*decay(.06,.046,.0004),8),0,-3),
        body=(drive(band(noise(t,r,-2),60,2400)*late*decay(t,.448),8),0,-5),
        weight=(sweep(121,46,t,5)*late*decay(t,.33,.001),0,-10),
        action=(ring([(1630,.072,.6),(3120,.06,.36),(4630,.044,.27)],.13,r,.025),.034,-24))

def magic(seed, kind, s):
    r=rng(seed)
    t=seconds(s)
    if kind=='pass':
        c=.47
        env=np.sin(np.pi*t/s)**2/(1+((t/s-c)*7)**2)
        pan=.87*np.tanh((t/s-c)*6)
        air=band(noise(s,r,-1.7),150,3400)*env
        edge=band(noise(s,r),3500,14200)*env**3
        shift=sweep(910,215,s,1.8)*env**1.4
        return dict(air=(stereo(air,pan),0,0),edge=(stereo(edge,pan),0,-8),
                    whistle=(stereo(shift,pan),0,-22))
    if kind=='spark':
        grain=lambda q:ring([(q.uniform(1800,8000),q.uniform(.035,.128),1)],.14)
        a=np.stack([scatter(grain,s,60,r,lambda p:(1-p)**2) for _ in range(2)],1)
        return dict(flash=(band(noise(.05,r),1600,13000)*decay(.05,.022),0,-4),
                    dust=(fade(a,.07),0,-12),
                    core=(sweep(670,2080,s,8)*decay(s,min(s,.37),.002),0,-16))
    late=curve(s,(0,0),(.028,1),(s,1))
    grain=lambda q:band(noise(.035,q),q.uniform(300,1200),5900)*decay(.035,.022)
    return dict(front=(drive(band(noise(.09,r),410,10100)*decay(.09,.057),10),0,0),
                blast=(drive(band(noise(s,r,-2),54,1750)*late*decay(s,s*.81),8),0,-5),
                roll=(band(noise(s,r,-4),40,240)*late*decay(s,s),0,-3),
                debris=(scatter(grain,s,90,r,lambda p:4*p*(1-p)**2),0,-9))

def bed(seed, kind, s):
    r=rng(seed)
    t=seconds(s)
    m=round(s*SR)
    cross=min(s*.25,.75)
    def bednoise(lo,hi,slope):
        return loop(band(noise((m+round(cross*SR))/SR,r,slope),lo,hi),s,cross)
    if kind=='motor':
        f=round(137*s)/s
        phase=2*np.pi*f*t+.22*np.sin(4*np.pi*t/s)
        rotor=sum(a*np.sin(phase*k) for k,a in [(1,.49),(2,.8),(3,.34),(8,.3),(9,.18),(16,.09)])
        return dict(rotor=(drive(rotor/2.5,5),0,0),bearing=(bednoise(760,4700,-2),0,-12))
    def side():
        z=2*np.pi*t/s
        swell=.72+.17*np.sin(z+r.uniform(-3,3))+.09*np.sin(3*z+r.uniform(-3,3))
        if kind=='wind':
            return bednoise(130,1230,-3)*swell+.23*bednoise(720,1150,-2)*swell**3
        return bednoise(470,11600,-1.8)*swell
    wind=np.stack([side(),side()],1)
    layers=dict(space=(wind,0,0),ground=(bednoise(62,280,-3),0,-9))
    if kind=='rain':
        def rain():
            def drop(q): return ring([(q.uniform(1350,4600),.016,1)],.023)
            return wrap(scatter(drop,s+.1,98,r),s)
        layers['drops']=(np.stack([rain(),rain()],1),0,-12)
    return layers

def ui(seed,kind):
    r=rng(seed)
    def hit(f,d):
        return sum(a*tone(f*k,d)*decay(d,d*.9/k**.5,.0016) for k,a in [(1,1),(2.76,.26),(5.4,.11)])
    tick=high(noise(.035,r),2400)*decay(.035,.012,.0006)
    if kind=='click': return dict(tick=(tick,0,0),body=(band(noise(.045,r),510,1560)*decay(.045,.033),0,1))
    f,g,off,d=(880,1318.5,.08,.34) if kind=='ready' else (494,370,.094,.16)
    return dict(touch=(tick,0,-12),first=(hit(f,.153),0,-3),second=(hit(g,d),off,0))

types={'rifle':('shot',-3,.5),'stone':('foley',-8,.3),'gravel':('foley',-8,.3),
       'wood':('foley',-8,.3),'metal':('impact',-6,.62),'knock':('impact',-6,.62),
       'pass':('fx',-6,.8),'spark':('fx',-8,.7),'blast':('fx',-4,1.55),
       'rain':('bed',-16,12),'wind':('bed',-16,12),'motor':('bed',-12,3),
       'ready':('ui',-10,.42),'refused':('ui',-10,.26),'click':('ui',-14,.045),
       'source':('source',-4,1)}

def render(a,seed,dst):
    name=a.kind
    family,level,d=types[name]
    s=round((a.seconds or d)*SR)/SR
    src=load(a.source) if a.source else None
    if family=='shot': layers=weapon(seed,src)
    elif family=='foley': layers=foot(seed,name)
    elif family=='impact': layers=hits(seed,name)
    elif family=='fx': layers=magic(seed,name,s)
    elif family=='ui': layers=ui(seed,name)
    elif family=='bed': layers=bed(seed,name,s)
    else: layers={'source':(src,0,0)}
    options={}
    for item in a.gain:
        k,v=item.split('=',1)
        options[k]=float(v)
    def setgain(k):
        x,t,g=layers[k]
        layers[k]=(x,t,g+options.get(k,0))
    for k in layers: setgain(k)
    if a.distance or a.space:
        dry,_=mix(layers)
        if a.distance:
            dry=distance(dry,a.distance,rng(seed+472))
            layers={'distant':(dry,0,0)}
        if a.space:
            layers['echo']=(echo(dry,a.space,rng(seed+179)),0,a.wet)
            setgain('echo')
    allowed=set(layers)
    if a.distance: allowed.update(weapon(seed,src) if name=='rifle' else ['source'])
    if options.keys()-allowed: raise ValueError('Unknown layer. Available: '+', '.join(sorted(allowed)))
    info=dict(vars(a),seed=seed,kind=name)
    if a.source:
        info.update(source=Path(a.source).name,sha256=hashlib.sha256(Path(a.source).read_bytes()).hexdigest())
    info.pop('out')
    info['takes']=1
    save(dst,layers,peak=level if a.peak is None else a.peak,bits=a.bits,
         looped=family=='bed',squash=a.squash,out=min(.025,s/6),notes=info)
    print(dst,', '.join(layers))

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('kind',choices=types)
    p.add_argument('out',help='New .wav path. Multiple takes get a number suffix.')
    p.add_argument('--seed',type=int,default=3)
    p.add_argument('--takes',type=int,default=1)
    p.add_argument('--seconds',type=float,help='Duration for FX or beds, 0.25 to 60 s')
    p.add_argument('--gain',action='append',default=[],metavar='LAYER=DB',help='Relative level change, repeatable')
    p.add_argument('--source',help='Authorized dry WAV for source or rifle. Replaces synthetic layers.')
    p.add_argument('--space',choices=PLACES,help='Optional room response for a one-shot')
    p.add_argument('--wet',type=float,default=-3,help='Echo layer dB')
    p.add_argument('--distance',type=float,default=0,help='Timbre at distance in metres. Apply playback attenuation separately.')
    p.add_argument('--peak',type=float)
    p.add_argument('--squash',type=float,default=0)
    p.add_argument('--bits',type=int,choices=[16,24],default=24)
    a=p.parse_args()
    family=types[a.kind][0]
    if a.seconds is not None and (family not in ('fx','bed') or not .25<=a.seconds<=60):p.error('Check --seconds')
    if a.kind=='source' and not a.source: p.error('supply --source FILE.wav')
    if a.source and a.kind not in ('rifle','source'):p.error('use rifle or source with --source')
    if family=='bed' and (a.space or a.distance or a.squash):p.error('Bake periodic processing before looping')
    if a.distance and (a.kind not in ('source','rifle') or not 0<a.distance<=1000):p.error('Use --distance with source or rifle, up to 1000 m')
    if not 1<=a.takes<=32 or a.seed<0:p.error('Use 1 to 32 takes and a nonnegative seed')
    if a.source and a.takes>1:p.error('Use a separate source for each recorded take')
    out=Path(a.out)
    for i in range(a.takes):
        dst=out if a.takes==1 else out.with_name(out.stem+'_%02d'%(i+1)+out.suffix)
        render(a,a.seed+i,dst)
if __name__=='__main__':main()
