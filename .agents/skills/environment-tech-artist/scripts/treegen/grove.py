"""Rebuild the four small canopy experiments in Blender 5.2.3.
Keep these distinct from production FBXs. No add-on is involved."""
import sys
sys.dont_write_bytecode=True
from pathlib import Path
src=Path(__file__).resolve().parent
sys.path.insert(0,str(src))
# No dependency on an editor scene or an Unreal installation.
import bpy,math,json,numpy as np,bmesh
from mathutils import Vector as V,Matrix as M
from forms import Form,NAMES,COST,R,W,write,norm,Z
from sprigs import new_group
import study_preview as palette
B=bpy.data
params={
 'Poplar':(.143,[.398,.455,.635,.891],.292,1.14),
 'Birch':(.172,[.486,.558,.769,1.056],.325,1.23),
 'Oak':(.216,[.682,.797,1.061,1.499],.291,.955),
 'Pine':(.198,[.615,.71,.947,1.168],.345,.868)}
def coll(name,parent=None):
 a=B.collections.new(name); (parent or bpy.context.scene.collection).children.link(a);return a
def obj(name,col,mesh=None):
 m=B.meshes.new(name) if mesh is None else mesh
 o=B.objects.new(name,m);col.objects.link(o);return o
def hide(o):
 o.hide_render=True;o.hide_set(True)
def mesh(batch,n):
 m=B.meshes.new(n);m.from_pydata([tuple(a) for a in batch.v],[],batch.f);m.update()
 for p in m.polygons:p.use_smooth=True
 uv=m.uv_layers.new(name='UV0');uv.data.foreach_set('uv',np.asarray(batch.t,'f').ravel())
 return m
def shade():
 img=palette.image(R/'Art'/'Canopy.png');img.name='Canopy'
 bark,leaf=palette.foliage({'Linden_BC':img,'Courtyard_BC':img})
 bark.name='Study_Wood';leaf.name='Study_Sprays'
 for m in [bark,leaf]:
  for n in m.node_tree.nodes:
   if n.type=='TEX_IMAGE':n.label='Species • bark and interior' if m==bark else 'Paint • 16 bent spray charts'
   if n.type=='HUE_SAT':n.inputs[1].default_value=1.04;n.inputs[2].default_value=1.12
   if n.label=='Cool green':
    n.inputs[1].default_value=(.53,.66,.97,1)
    n.inputs[2].default_value=(.89,1.10,1.01,1)
   if n.label=='Crest':n.inputs[2].default_value=(1.34,1.34,.83,1)
 return bark,leaf
def guides(col,f):
 o=obj('Light guide • '+f.key,col,mesh(f.guide,'Surface '+f.key))
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
 o.data.remesh_voxel_size=[.085,.102,.127,.106][f.i]
 o.data.remesh_voxel_adaptivity=0.0;o.data.use_remesh_preserve_volume=True
 assert bpy.ops.object.voxel_remesh()=={'FINISHED'}
 bm=bmesh.new();bm.from_mesh(o.data)
 for _ in range(5):bmesh.ops.smooth_vert(bm,verts=bm.verts[:],factor=.57,use_axis_x=True,use_axis_y=True,use_axis_z=True)
 bmesh.ops.triangulate(bm,faces=bm.faces[:])
 bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
 for p in bm.faces:p.smooth=True
 bm.to_mesh(o.data);bm.free();o.data.update()
 o.select_set(False)
 return o
def library(col,leaf,f):
 xy=[(280,584),(544,427),(544,141),(280,16),(16,141),(16,427),(280,284)]
 for row in (0,1):
  for j in range(3):
   name=f.key+(' / 0 Broad ' if row else ' / 1 Near ')+str(j+1)
   tile=([0,1,2] if not row else [3,2,3])[j]
   p=xy[:6 if row else 7];verts=[]
   mirror=(-1 if j==2 and row else 1)
   for x,y in p:
    u,v=(x-280)/528,(300-y)/568
    # Four-face sprays fold around the midrib. Six-face sprays cup in both axes.
    z=((.012-.55*u*u+.094*v) if row else (.044-.46*u*u-.378*v*v+.078*v))
    # Plant the stem in the foliage rather than exposing the back of a tile.
    z-=.092*max(0.,-2*v)**2
    verts.append(((u*(1,.91,1.01)[j]+v*(.028,-.08,.085)[j])*(1.145 if f.i==3 else .96),v*(1.03,1.09,.985)[j]*params[f.key][3],z))
   faces=[(0,1,2),(0,2,3),(0,3,4),(0,4,5)] if row else [(k,(k+1)%6,6) for k in range(6)]
   ob=obj(name,col);m=ob.data;m.from_pydata(verts,[],faces);m.update()
   m.materials.append(leaf);t=m.uv_layers.new(name='UV0')
   for loop in m.loops:
    x,y=p[loop.vertex_index]
    t.data[loop.index].uv=((tile*384+(280+mirror*(x-280))*384/560)/2048,1-(f.i*512+y*512/600)/2048)
   a=m.attributes.new('stem to tip','FLOAT','POINT')
   for k,(x,y) in enumerate(p):
    z=(584-y)/568;a.data[k].value=z*z*(3-2*z)
   for face in m.polygons:face.use_smooth=True
   ob.location=((j-1)*1.5,0,-2.-1.4*row);hide(ob)
def calculate(f,host,guide,lib,rank):
 counts=[q[2] for q in f.profile];spacing,widths,tilt,H=params[f.key]
 group,keys=new_group(f,counts,widths)
 modifier=host.modifiers.new('Canopy   /   nested levels','NODES');modifier.node_group=group
 def edit(**kwargs):
  for k,v in kwargs.items():modifier.properties.inputs[keys[k]]['value']=v
  host.update_tag();bpy.context.view_layer.update()
 def read():
  deps=bpy.context.evaluated_depsgraph_get()
  return B.meshes.new_from_object(host.evaluated_get(deps),preserve_all_data_layers=True,depsgraph=deps)
 b=group.nodes['Budget by level'];b.inputs[1].default_value=99999
 edit(Guide=guide,Cards=lib,Order=rank,Level=0,Tilt=tilt,Seed=f.seed,**{'Crown base':f.low,'Crown top':f.high})
 for n in range(10):
  edit(Spacing=spacing)
  m=read();N=len(m.vertices)
  if N>=counts[0]*7*1.07:break
  print(f.key,'candidates',N/7,'wanted',counts[0],flush=True);B.meshes.remove(m);spacing*=.90
 else:raise ValueError('Too few Poisson sites on '+f.key)
 def attrib(k,prop,d,dtype='f'):
  out=np.empty(N*d,dtype=dtype);m.attributes[k].data.foreach_get(prop,out);return out.reshape(N,d)
 stations=attrib('station','value',1,'i').ravel()
 ids,first=np.unique(stations,return_index=True)
 assert np.array_equal(ids,np.arange(len(ids)))
 centers=attrib('origin','vector',3)[first].astype(float);normals=attrib('shell','vector',3)[first].astype(float)
 print('Poisson',f.key,len(ids),spacing,flush=True)
 a=math.radians(64)
 right=np.array([math.sin(a),-math.cos(a),0]);fw=np.array([math.cos(a),math.sin(a),0])
 lens=Z*.51094-fw*.85961
 up=Z*.85961+fw*.51094
 game=np.stack([centers@right,centers@up],axis=1)
 elev=np.stack([centers@right,centers@Z],axis=1)
 vis=normals@lens;side=normals@(-fw)
 # Rank by 3D spacing, with extra samples for two views and sparse silhouettes.
 weight=1+.8*np.maximum(0,normals[:,2])+.6*np.maximum(0,vis)+.27*np.maximum(0,side)
 rel=centers-[0,0,f.center]
 weight*=.94+.34*np.clip((rel*normals).sum(axis=1)/np.maximum(.3,np.linalg.norm(rel,axis=1)),0,1)
 score=np.zeros(len(ids))+1.e7
 ga=score.copy();si=ga.copy()
 priority=np.arange(len(ids),dtype='f')+counts[0]
 j=np.argmax(centers[:,2]+.32*vis)
 for d in range(counts[0]):
  priority[j]=d
  score=np.minimum(score,((centers-centers[j])**2).sum(axis=1))
  if vis[j]>.1:ga=np.minimum(ga,((game-game[j])**2).sum(axis=1))
  if side[j]>.1:si=np.minimum(si,((elev-elev[j])**2).sum(axis=1))
  g=np.minimum(score*.9,ga)*np.maximum(0,vis);s=np.minimum(score*.85,si)*np.maximum(0,side)
  j=np.argmax(score*weight+1.38*g+1.04*s)
 rng=np.random.default_rng(f.seed*11+23);angles=[];offset=[]
 for center,q in zip(centers,normals):
  n=norm(q)
  ref=norm(np.cross(Z,n)) if abs(n[2])<.99999 else np.array([1.,0.,0.])
  tang=norm(np.cross(n,ref))
  yaw=rng.uniform(-math.pi,math.pi)
  if f.i in (0,1) and abs(n[2])<.88 and rng.random()<(.82 if f.i==0 else .82):
   yaw=rng.uniform(-.88,.88)+(math.pi if f.i==1 else 0)
  if f.i==3 and abs(n[2])<.83 and rng.random()<.78:
   yaw=rng.uniform(-.89,.89)
  v=tang*math.cos(yaw)+ref*math.sin(yaw)
  u=norm(np.cross(v,n));depth=rng.uniform(-.052,.049)
  i_tangent=max(0.,1.0-abs(n@lens)*2.8,1.-abs(n@(-fw))*2.8)
  depth-=[.035,.051,.082,.046][f.i]*i_tangent
  depth-=max(0.,-n[2])*.048
  if f.i==3:depth+=.029
  n=norm(n+v*rng.uniform(-tilt,.067)+u*rng.uniform(-tilt,tilt))
  u=norm(np.cross(v,n));v=norm(np.cross(n,u))
  angles.append(list(M([u,v,n]).transposed().to_euler()));offset.append(q*depth)
 rank.data.from_pydata(centers.tolist(),[],[])
 rank.data.attributes.new('priority','FLOAT','POINT').data.foreach_set('value',priority)
 for label,values in [('Euler',angles),('retouch',offset)]:rank.data.attributes.new(label,'FLOAT_VECTOR','POINT').data.foreach_set('vector',np.array(values,'f').ravel())
 rank.data.update();rank['Source']=f.recipe['species']+' • seed '+str(f.seed)
 B.meshes.remove(m);b.inputs[1].default_value=counts[0]
 edit(Curated=True)
 return edit,read
def wrap(f,l,panels,base,lib,col,mats,first):
 wood,core,c=f.profile[l]
 assert len(panels.polygons)==c*(4 if l else 6)
 woodMesh=mesh(wood,'wood');coreMesh=mesh(core,'core')
 verts=[];faces=[];normals=[];cols=[];uvs=[]
 for m in [woodMesh,coreMesh,panels]:
  m.update();n=len(verts)
  verts.extend([tuple(v.co) for v in m.vertices])
  faces.extend([tuple(n+j for j in f.vertices) for f in m.polygons])
  uvs.extend([tuple(x.uv) for x in m.uv_layers['UV0'].data])
  if m==panels:
   cols.extend([tuple(v.color) for v in m.attributes['Wind'].data]);normals.extend([tuple(x.vector) for x in m.corner_normals])
  else:
   cols.extend([(0.,0.,0.,1.)]*len(m.loops));normals.extend([tuple(m.vertices[u.vertex_index].normal) for u in m.loops])
 sites={}
 for j,d in enumerate(panels.attributes['station'].data):
  sites[d.value]=[tuple(panels.attributes['origin'].data[j].vector),panels.attributes['phase'].data[j].value]
 assert c==len(sites)
 if l:
  assert all(v==first[j] for j,v in sites.items()),'Anchor moved'
 else:first.update(sites)
 o=obj(base+'_LOD'+str(l),col);m=o.data;m.from_pydata(verts,[],faces);m.update()
 for mm in mats:m.materials.append(mm)
 nw=len(wood.f);nc=len(core.f)
 for poly in m.polygons:poly.material_index=int(poly.index>=nw+nc);poly.use_smooth=True
 t=m.uv_layers.new(name='UV0');t.data.foreach_set('uv',np.asarray(uvs,'f').ravel())
 wind=m.color_attributes.new(name='Wind',type='FLOAT_COLOR',domain='CORNER');wind.data.foreach_set('color',np.asarray(cols,'f').ravel())
 m.color_attributes.active_color_index=0;m.update();m.normals_split_custom_set(normals)
 assert len(m.loop_triangles)==len(faces)<=COST[l]
 o['source']=f.recipe['species'];o['sourceSeed']=f.seed;o['detail']=l;o['sprays']=c
 # Record evaluated points and phase to allow selection checks on reopening.
 for label,prop,tpe,field in [('station','station','INT','value'),('Anchor','origin','FLOAT_VECTOR','vector')]:
  data=m.attributes.new(label,tpe,'POINT')
  for j,q in enumerate(panels.attributes[prop].data):
   setattr(data.data[j+len(wood.v)+len(core.v)],field,getattr(q,field))
 o['branchFaces']=nw;o['coreFaces']=nc;o['foliageFaces']=len(panels.polygons)
 o['purpose']='TreeGen 2.30.0 to painted Shamble test. Keep at the ground datum.'
 for x in [woodMesh,coreMesh,panels]:B.meshes.remove(x)
 return o
def build():
 if not bpy.app.background or bpy.data.filepath:
  raise RuntimeError('Run in an empty background Blender process with --factory-startup')
 path=R/'Tree_Studies.blend'
 for item in (path,R/'Checks'/'Inventory.json',R/'Checks'/'TierMap.json'):
  if item.exists(): raise FileExistsError(item)
 for item in [R/'Art'/'Canopy.png',*[R/(k+'.skeleton.json') for k in NAMES]]:
  if not item.is_file(): raise FileNotFoundError(item)
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.context.preferences.filepaths.save_version=0
 bpy.context.preferences.filepaths.file_preview_type='NONE'
 s=bpy.context.scene
 s.unit_settings.system='METRIC';s.unit_settings.scale_length=1.
 s.name='Garden study'
 s.render.resolution_x=1920;s.render.resolution_y=1080;s.render.resolution_percentage=100
 s.world=B.worlds.new('Morning');s.world.node_tree.nodes['Background'].inputs[0].default_value=(.83,.87,.94,1)
 s.world.node_tree.nodes['Background'].inputs[1].default_value=.94
 s.view_settings.view_transform='Khronos PBR Neutral'
 s.render.engine='CYCLES';s.cycles.samples=24;s.cycles.transparent_max_bounces=24
 m=shade()
 frame=coll('01  •  Walk');libraryC=coll('02  •  Four levels at origin');source=coll('03  •  Crown tools')
 lamp=B.objects.new('Warm daylight',B.lights.new('Daylight','SUN'));frame.objects.link(lamp);lamp.location=(.28,-.85,1.3);lamp.rotation_euler=(-lamp.location).to_track_quat('-Z','Y').to_euler();lamp.data.energy=2.16;lamp.data.angle=.11;lamp.data.color=(1,.95,.84)
 anchor=B.objects.new('Player mark',None);frame.objects.link(anchor)
 cam=B.objects.new('Street lens',B.cameras.new('13 degrees'));frame.objects.link(cam);cam.data.sensor_fit='VERTICAL';cam.data.lens=cam.data.sensor_height/(2*math.tan(math.radians(6.5)))
 fw=V((math.cos(math.radians(64)),math.sin(math.radians(64)),0))
 cam.location=-fw*34.7+V((0,0,24.5));cam.rotation_euler=(fw*4.5+V((0,0,1.2))-cam.location).to_track_quat('-Z','Y').to_euler()
 inventory=dict(include_prefixes=['Study_'],assets=[],camera=dict(object=cam.name,anchor=anchor.name,grid_deg=0,side=1,proxy_m=1.8),atlases=[dict(image='Canopy',size=[2048,2048],space='sRGB',format='BC7')])
 positions=[-10.61,-6.11,1.41,9.97]
 details={}
 for i,key in enumerate(NAMES):
  print('BUILD',key,flush=True)
  form=Form(key)
  details[key]={'boughs':form.boughs,'seed':form.seed,'low':form.low,'high':form.high}
  name='Study_'+key
  batch=coll(key+' / study',libraryC)
  proc=coll(key+' / source',source)
  cards=coll(key+' / six curved tiles',proc)
  library(cards,m[1],form)
  guide=guides(proc,form)
  rank=obj('Thinning order • '+key,proc)
  host=obj('Canopy • '+key,proc)
  edit,evalmesh=calculate(form,host,guide,cards,rank)
  first={};levels=[]
  for j in range(4):
   edit(Level=j)
   pane=evalmesh()
   tree=wrap(form,j,pane,name,cards,batch,m,first)
   hide(tree)
   if not j:
    inst=obj('Walk • '+key,frame,tree.data);inst.location=(positions[i],0,0)
    inst.rotation_euler.z=math.radians(-26)
   levels.append(dict(object=tree.name,max=COST[j],wind_sprigs=tree['sprays']))
   print(key,j,len(tree.data.loop_triangles),tree['sprays'],flush=True)
  edit(Level=0)
  hide(guide);hide(rank);hide(host)
  inventory['assets'].append(dict(name=name,kind='foliage',solid=False,levels=levels,instances=[0,0,1,0],origin_cm=[0,0,0],uv=['UV0'],base_uv='UV0',in_tile=['UV0'],materials=[x.name for x in m],slot_max=2,atlas='Canopy',wind=dict(mode='sprigs',attribute='Wind',domain='CORNER',data_type='FLOAT_COLOR',channel=0,phase_channel=1,material=m[1].name,uv='UV0',anchor_at='min_v',root_max=.01,tip_min=.95)))
 # A low-key presentation stage, separate from the gameplay audit camera.
 floor=obj('Sandstone',frame);floor.data.from_pydata([(-160,-160,0),(160,-160,0),(160,160,0),(-160,160,0)],[],[(0,1,2,3)])
 base=palette.mat('Stone');palette.Graph(base).shade((.61,.552,.43,1));floor.data.materials.append(base)
 c=B.objects.new('Nursery row',B.cameras.new('Garden'));frame.objects.link(c);c.data.type='ORTHO';c.data.ortho_scale=28.6;c.data.clip_end=160
 c.location=(.32,-38,12.6);c.rotation_euler=(V((.32,0,4.35))-c.location).to_track_quat('-Z','Y').to_euler();s.camera=c
 s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
 for area in bpy.context.screen.areas:
  if area.type=='VIEW_3D':
   sp=area.spaces.active;sp.region_3d.view_perspective='CAMERA';sp.overlay.show_overlays=False;sp.shading.color_type='TEXTURE';sp.shading.light='STUDIO'
 for o in [*B.objects]:o.select_set(False)
 bpy.context.view_layer.objects.active=None
 write('Inventory.json',inventory);write('TierMap.json',details)
 bpy.ops.wm.save_as_mainfile(filepath=str(path),compress=True)
if __name__=='__main__':build()
