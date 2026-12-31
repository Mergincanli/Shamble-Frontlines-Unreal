"""Take a versioned branch graph and map it to editable Shamble crown volumes.
All working units are metres, Z up. Branch ordinals below are aesthetic choices
for the four prototypes. Different seeds retain a species' pruning pattern."""
import math,json,numpy as np
from pathlib import Path
from math import cos,sin,pi
import argparse,sys
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--run',type=Path,required=True,help='Fresh directory produced by grow.mjs --paint')
R=W=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]).run.resolve()
if json.loads((R/'summary.json').read_text('utf8')).get('builder')!='shamble-4-v1':
 raise ValueError('Expected the four TreeGen study profiles built with --paint')
NAMES=['Poplar','Birch','Oak','Pine']
COST=[4500,2200,1000,450]
def norm(a):
 a=np.array(a,float)
 return a/max(np.linalg.norm(a),1.e-6)
def resample(a,f):
 q=np.clip(f,0,1)*(len(a)-1);i=min(len(a)-2,int(q))
 return (1-(q-i))*a[i]+(q-i)*a[i+1]
def write(name,obj):
 with (R/'Checks'/name).open('x',encoding='utf8') as f:
  json.dump(obj,f,indent=2,default=lambda v:v.tolist(),ensure_ascii=False)
  f.write('\n')
def uv(i,c,x,y):
 return ((1536+256*c+11+234*x)/2048,1-(512*i+13+486*y)/2048)
Z=np.array([0.,0.,1.])
class Batch:
 def __init__(self):
  self.v=[];self.f=[];self.t=[]
 def face(self,idx,uvs):
  self.f.append(tuple(idx));self.t.extend(uvs)
 def tube(self,i,points,radii,sides,bole,seed):
  start=len(self.v);n=len(points)
  X=np.array([1.,0.,0.]); sign=(seed*.724)%1
  for j,(cen,r) in enumerate(zip(points,radii)):
   K=norm(points[min(j+1,n-1)]-points[max(j-1,0)])
   if abs(X@K)>.96:X=np.array([0.,1.,0.])
   Y=norm(np.cross(K,X));X=norm(np.cross(Y,K))
   for k in range(sides):
    a=2*pi*(k/sides+sign+.031*j/n)
    factor=1+(.165 if j<2 and bole else .047)*cos(3*a+sign*5)+.028*sin(2*a+.4*j)
    step=(X*cos(a)+Y*sin(a))*r*factor
    self.v.append(cen+step)
  def corner(k,j):return start+j*sides+k%sides
  def coord(k,j):return uv(i,1,k/sides,1-j/(n-1))
  for j in range(n-1):
   for k in range(sides):
    q=[(k,j),(k+1,j),(k+1,j+1),(k,j+1)]
    for indices in [(0,1,2),(0,2,3)]:self.face([corner(*q[b]) for b in indices],[coord(*q[b]) for b in indices])
  def tc(k):
   return uv(i,1,.5+.18*cos(2*pi*k/sides),.5+.09*sin(2*pi*k/sides))
  for j in (0,n-1):
   for k in range(1,sides-1):
    ix=[0,k,k+1] if j else [0,k+1,k]
    self.face([corner(a,j) for a in ix],[tc(a) for a in ix])
 def pod(self,p,rings,steps,scale):
  # Closed, UV-seamed solid. Shared point poles, smaller than the light guide.
  start=len(self.v);start_uv=len(self.t);first=len(self.f)
  self.v.append(p.point(0,-1,scale))
  for j in range(rings):
   h=(j+1)/(rings+1)
   z=-cos(pi*h)
   for k in range(steps):self.v.append(p.point(2*pi*k/steps,z,scale))
  self.v.append(p.point(0,1,scale))
  def ix(k,j):return start+1+(j-1)*steps+(k%steps) if 0<j<=rings else start if not j else len(self.v)-1
  def tex(u,j):return uv(p.i,0,u/steps,1-j/(rings+1))
  for k in range(steps):
   self.face([ix(k,0),ix(k+1,1),ix(k,1)],[tex(k+.5,0),tex(k+1,1),tex(k,1)])
   for j in range(1,rings):
    q=[(k,j),(k+1,j),(k+1,j+1),(k,j+1)]
    for ids in ((0,1,2),(0,2,3)):
     self.face([ix(*q[b]) for b in ids],[tex(*q[b]) for b in ids])
   self.face([ix(k,rings),ix(k+1,rings),ix(k,rings+1)],[tex(k,rings),tex(k+1,rings),tex(k+.5,rings+1)])
  # Each interior triangle gets a projection in its own plane. This controls
  # stretch even on the collapsed ends of a tier. Interiors use small leaves.
  if scale<1.:
   del self.t[start_uv:]
   for i,tri in enumerate(self.f[first:]):
    a,b,c=[self.v[j] for j in tri]
    e=norm(b-a);n=norm(np.cross(e,c-a));side=norm(np.cross(n,e))
    pts=np.array([[float((self.v[j]-a)@side),float((self.v[j]-a)@e)] for j in tri])
    fit=np.ptp(pts,axis=0)
    factor=max(max(fit[0],fit[1]*.5)*1.01,[.7,.76,1.,.88][p.i])
    area=pts/[factor,2*factor];space=1.-np.ptp(area,axis=0)
    shifted=area-np.min(area,axis=0)+space*np.array([(.379*i+p.p)%1.,(.734*i+.382*p.p)%1.])
    self.t.extend([uv(p.i,0,float(x),float(y)) for x,y in shifted])
class Pod:
 def __init__(self,i,b,c,r,d,tilt,phase):
  self.i=i;self.b=b;self.c=np.array(c);self.r=np.array(r);self.u=np.array([*norm(d[:2]),0]);self.v=np.cross(Z,self.u);self.tilt=tilt;self.p=phase
 def point(self,a,z,s):
  l=max(0,1-z*z)**[.58,.48,.45,.48][self.i]
  w=(1+[.025,-.075,.07,.07][self.i]*z)*l
  w*=1+l*(.096*sin(3*a+z+self.p)+.07*cos(2*a-self.p+2*z)+.039*sin(5*a+2.7*self.p))
  u,v=cos(a)*w,sin(a)*w
  ht=z+self.tilt*u+.105*sin(a*3+self.p)*l+.14*v*math.cos(self.p)
  if self.i==3:
   ht+=.27*(u*u+v*v)*l+.11*v+.23*sin(2*a+self.p+z)*l
   ht+=.21*u
   u+=.12*abs(v)
   v*=.95+.13*u
  if self.i==0:u+=z*.37
  if self.i==1:
   # Asymmetric skirts. Bend the outer third down and lift the inner shoulder.
   ht+=.21-.49*u*u-.13*abs(v)-.15*u
   u-=z*.21
  if self.i==2:
   ht+=.09*u-.11*v+.17*sin(2*a+self.p+z)*l-.15*abs(v)
   u+=.19*z
  return self.c+s*(self.r[0]*self.u*u+self.r[1]*self.v*v+self.r[2]*Z*ht)
class Form:
 def __init__(self,name,source=None):
  i=self.i=NAMES.index(name);self.key=name
  doc=json.loads((W/((source or name)+'.skeleton.json')).read_text('utf8'))
  self.recipe=doc['recipe']
  assert doc['version']=='2.30.0'
  self.seed=self.recipe['seed'];rng=np.random.default_rng(self.seed+11)
  self.trunk=np.array(doc['tree']['knots'])
  self.sx=[.76,.895,.805,.755][i];self.sz=[.885,1.,1.,.959][i]
  self.woodscale=[1.05,1.,1.19,1.08][i]
  self.trunk[:,:3]*=[self.sx,self.sx,self.sz]
  self.trunk[:,3]*=self.woodscale
  paths={p['id']:p for p in doc['paths']};primary=[p for p in paths.values() if p['level']==1]
  def main(id):
   while id in paths and paths[id]['level']>1:id=paths[id]['parent']
   return id
  a=np.array(doc['shoots']);parent=np.array([main(v) for v in a[:,1]])
  a[:,2:5]*=[self.sx,self.sx,self.sz]
  self.pods=[];self.limbs=[];self.q=a;self.boughs=[];self.target=[0,0,0]
  keep=[[0,1,2,4,5,7,8,11,15,16],[0,1,2,4,5,6,8,9,10,12,13],[0,1,2,3,4,5,6,7,8,9,10],[0,1,2,3,4,6,7,8,9,11,12]][i]
  if max(keep)>=len(primary):raise ValueError('This style expects the saved branch count. Change only the seed in a direct trial.')
  for m,j in enumerate(keep):
   p=primary[j];cloud=a[parent==p['id'],2:5]
   t=p['at'];base=resample(self.trunk,t)
   raw=np.array(p['knots'][p['extra']:]);raw[:,:3]*=[self.sx,self.sx,self.sz]
   if len(cloud)<5:cloud=raw[-4:,:3]
   c=np.mean(cloud,axis=0)*.81+raw[-1,:3]*.19
   d=norm(c[:2]-base[:2]);side=np.array([-d[1],d[0]])
   data=np.stack([cloud[:,:2]@d,cloud[:,:2]@side,cloud[:,2]],axis=1)
   size=np.diff(np.percentile(data,[5,95],axis=0),axis=0)[0]*.5
   r=size*np.array([[.51,.60,.86],[.7,.67,.72],[.60,.70,.70],[.69,.67,.56]][i])+np.array([[.29,.34,.45],[.385,.37,.45],[.595,.54,.56],[.455,.46,.305]][i])
   if i==0:
    c[:2]*=.84
    c[2]=[4.64,4.87,5.25,5.94,6.14,6.71,6.78,7.37,7.91,8.28][m]+.11*(c[2]-6.45)
    r=np.array([max(.45,r[0]),max(.54,r[1]),np.clip(r[2]*.94,1.01,1.38)])
    if m>6:r*=[.89,.89,.87]
    if m==9:r*=[.68,.78,.70]
    if m in (3,6):r[0]*=1.28
    c[:2]*=1.09 if m<5 else .925
    c[2]+=.27*(1.-m/9.)
    if m==5:
     c[:2]*=.84
     c[2]-=.16
     r*=[.91,.944,.937]
    if m==7:c[:2]+=[.115,-.08]
    if m in (8,9):
     c[:2]+=[.12,-.055]
     c[:2]*=.76
    if m==8:r*=[1.044,1.,1.014]
    if m==9:c[2]-=.045
    if m in (1,3,7):r[0]*=.89
    if m==0:r[1]*=.83
    tilt=.28
   elif i==1:
    c[:2]*=1.035
    c[2]+=[.02,.87,.10,-.04,.28,.46,-.13,.21,.03,.13,.29][m]
    if j==1:c[:2]*=.68
    if j in (4,6):c[:2]*=1.15
    if j==0:
     c[:2]*=.95
     c[2]+=.35
    if j==5:c[2]-=.28
    r*=np.array([1.13,.91,.77])
    if j in (2,4,9):r[0]*=1.18
    tilt=-.67 if j in (0,4,5,6,9) else -.29
    if j==13:r*=[.95,.86,1.54];tilt=.25
    if j==0:r*=[1.11,1.,1.02];tilt=-.58
   elif i==2:
    c[:2]*=1.
    if j==0:
     # Leave head room between the two lead limbs.
     c[:2]+=[-1.42,1.14]
     c[2]+=1.31
     r*=[.84,.85,.85]
    if j==3:c[:2]*=.83
    if j in [7,9,10]:c[:2]*=.89
    c[2]+=[.06,.12,.02,.72,.014,.43,.01,.25,.58,.47,.16][m]
    if j==8:c[:2]*=.92
    if j==5:c[:2]*=.8
    if j==2:c[:2]*=1.28
    r*=np.array([1.065,.887,.835])
    if j in (1,3,6,10):r[0]*=1.045
    if j==2:r*=[1.19,.86,.784];c[2]+=.08
    if j==0:
     c[:2]*=1.085
     c[2]+=.26
    if j==1:r[2]*=.922
    if j==5:r*=[.92,.94,.885]
    if j==8:c[2]+=.09
    tilt=.28 if j%2 else -.11
   else:
    c[:2]*=.985
    if j in [0,1,2,3]:r*=.89
    if j in [7,8,11,12]:r*=np.array([1.13,1.02,1.12])
    r*=np.array([1.117,.922,.78])
    if j in (0,4,6,9,12):
     r*=[1.06,1.04,1.05]
     c[:2]*=.954
    if j in [0,1,4]:c[2]+=[.05,.82,0,0,.37][j]
    if j==1:c[:2]*=1.19
    if j==2:r[0]*=1.065
    tilt=.17 if j%3 else -.13
   r*=rng.uniform(.945,1.05,3)
   pod=Pod(i,j,c,r,d,tilt,rng.uniform(0,pi*2));self.pods.append(pod)
   self.limbs.append((p['id'],t,raw,base,pod))
   self.boughs.append(dict(branch=j,id=p['id'],leafAnchors=len(cloud),centre=c,radii=r))
  self.guide=Batch()
  for p in self.pods:self.guide.pod(p,14,26,1.)
  self.low=min(v[2] for v in self.guide.v);self.high=max(v[2] for v in self.guide.v)
  self.center=(self.high+self.low)*.5
  self.profile=self.generate()
 def bark(self,L):
  i=self.i;wood=Batch()
  # Root flare extends 14 cm into soil. Radius is clamped in the pavement band.
  ratios=[[0,.025,.049,.119,.204,.295,.397,.497,.58,.67,.76,.88,1],[0,.038,.15,.30,.445,.61,.8,1],[0,.05,.22,.46,.68,1],[0,.087,.43,.72,1]][L]
  body=np.array([resample(self.trunk,t) for t in ratios])
  rad=body[:,3];rad[0]=[.226,.215,.274,.251][i]
  rad[1]=max(rad[1],rad[0]*.8)
  if i==2:
   rad[0]=.255
   rad[1:]=np.minimum(rad[1:],.237)
   rad[1]=.242
  rad=np.maximum(rad,[.026,.028,.034,.038][L])
  points=body[:,:3].copy();points[0]=[0,0,-.14]
  if i==2:points[1,:2]*=.31
  last=self.pods[-1]; points[-1]=last.c*.65+np.mean([p.c for p in self.pods[-3:]],0)*.35;rad[-1]=.021
  if i==2:points[-1]=self.pods[8].c
  if i==3:points[-1]=self.pods[-1].c
  rings=[11,8,6,5][L];wood.tube(i,points,rad,rings,True,i+2)
  for n,(id,t,raw,base,p) in enumerate(self.limbs):
   # Project its socket onto the matching lower detail trunk to prevent gaps.
   u=np.interp(t,ratios,np.arange(len(ratios)))/(len(ratios)-1)
   socket=resample(points,u)
   if np.linalg.norm(p.c-socket)<.29:continue
   if i==0 and L>=2 and n>=6:continue
   limit=[5,3,2,1][L]
   if L==3 and i in (0,2) and n in (1,4,7):limit=2
   sides=[6 if n<5 else 5,4,3,3][L]
   radius=[.065,.058,.119,.085][i]*max(.41,1-.56*n/len(self.limbs))
   radius=min(radius,resample(rad[:,None],u)[0]*.86)
   target=p.c+(.12 if i==3 else .04)*p.u
   a=[];rr=[]
   for b in np.linspace(0,1,limit+1):
    q=(socket*(1-b)+target*b)
    arc=resample(raw,b)[:3]-raw[0,:3]*(1-b)-raw[-1,:3]*b
    q+=arc*(.49 if i==0 else .99 if i!=2 else 1.16)
    q[2]+=sin(b*pi)*[0,.19,.16,-.16][i]
    if i==2:
     q+=p.v*(.129*sin(2*pi*b+.02)*(-1 if n%2 else 1))
     q[2]+=.121*sin(2*pi*b)*(-1 if n in [2,3,8] else 1)
    if i==3:q+=p.v*.095*sin(pi*b)+Z*.13*sin(2*pi*b)
    a.append(q);rr.append(radius*(1-.79*b)**.8)
   wood.tube(i,a,rr,sides,False,id)
   if L==0 or (L==1 and n%2==0):
    # A fork, tucked into a second part of the same volume.
    m=limit//2
    tail=p.c+p.v*(p.r[1]*(.49 if n%2 else -.49))+.08*Z
    wood.tube(i,[a[m],(tail+a[m])*.5+.064*Z,tail],[rr[m]*.72,rr[m]*.50,rr[m]*.24],4 if L==0 else 3,False,id+19)
  return wood
 def generate(self):
  levels=[]
  for L in range(4):
   wood=self.bark(L);core=Batch()
   for n,p in enumerate(self.pods):
    step=[6,5,4,4][L];rng=[3,2,2 if n%3==0 else 1,1][L]
    sc=([.786,.803,.886,.953] if self.i==3 else [.819,.828,.93,.991])[L]
    core.pod(p,rng,step,sc)
   # Narrow crowns need less fill than sprawling boughs. Ceilings are limits.
   target=[[3530,1760,804,392],[4180,2020,962,444],COST,COST][self.i][L]
   count=(target-len(wood.f)-len(core.f))//(4 if L else 6)
   levels.append((wood,core,int(count)))
  return levels
if __name__=='__main__':
 for key in NAMES:
  t=Form(key)
  print(key,t.low,t.high,[(len(a.f),len(b.f),n) for a,b,n in t.profile])
