"""Read the actual packed Blender study in a clean process. Never resave the file."""
import sys
sys.dont_write_bytecode=True
from pathlib import Path
src=Path(__file__).resolve().parent
sys.path.insert(0,str(src))
sys.path.insert(1,str(src.parent))
from forms import NAMES,COST,R,W,write
import math,bpy,numpy as np,bmesh,json,hashlib
import check_canopy_normals as cn
import card_layers as cl
from mathutils import Vector
B=bpy.data
def examine(o):
 m=o.data
 xyz=np.array([v.co[:] for v in m.vertices])
 f=np.array([p.vertices[:] for p in m.polygons],int)
 uv=np.array([t.uv[:] for t in m.uv_layers['UV0'].data]).reshape(-1,3,2)
 nw=o['branchFaces'];nc=o['coreFaces'];nl=o['foliageFaces']
 assert nw+nc+nl==len(f) and all(q.material_index==int(q.index>=nw+nc) for q in m.polygons)
 tags=np.where(np.arange(len(f))<nw,-1,np.where(np.arange(len(f))<nw+nc,-3,-2))
 # Check every closed solid separately, isolated from the masked two-sided foliage.
 edge={};mapping={};vol=[];parent=np.arange(len(xyz))
 def find(a):
  while a!=parent[a]:
   parent[a]=parent[parent[a]];a=parent[a]
  return a
 for a,b,c in f[:nw+nc]:
  for u,v in [(a,b),(b,c),(c,a)]:
   assert (u,v) not in edge
   edge[u,v]=1
   parent[find(u)]=find(v)
 assert all((v,u) in edge for u,v in edge)
 for row,kind in [(f[:nw],'wood'),(f[nw:nw+nc],'core')]:
  abc=xyz[row];signed=(abc[:,0]*np.cross(abc[:,1],abc[:,2])).sum(axis=1)/6
  roots=np.array([find(a) for a,b,c in row])
  v=[float(signed[roots==r].sum()) for r in np.unique(roots)]
  assert min(v)>1.e-10
  mapping[kind]=len(v)
 # Root disc in the pavement and seating band. Intersections with the lower and
 # upper planes catch triangles with no corner inside the band.
 a=xyz[f[:nw]].reshape(-1,3);b=np.roll(xyz[f[:nw]],-1,axis=1).reshape(-1,3)
 parts=[a[(a[:,2]>=-.102)&(a[:,2]<=.012)]]
 for z in [-.102,.012]:
  ok=(a[:,2]<z)&(b[:,2]>=z)
  v=a[ok];d=b[ok]-v;parts.append(v+d*((z-v[:,2])/d[:,2])[:,None])
 radius=np.linalg.norm(np.concatenate(parts)[:,:2],axis=1).max()
 crown=xyz[f[nw:]].reshape(-1,3)
 low,high=xyz.min(0),xyz.max(0);w=high-low
 return dict(name=o.name,triangles=len(f),wood=nw,core=nc,sprays=o['sprays'],masked=nl,closed_components=mapping,height_above_ground_m=round(float(high[2]),3),span_xy_m=w[:2].round(3).tolist(),base_min_m=round(float(low[2]),3),crown_min_m=round(float(crown[:,2].min()),3),root_max_cm=round(float(radius*100),2),radial_margin_cm=round(float(32.5-radius*100),2),geometry_digest=hashlib.sha256(xyz.tobytes()+f.tobytes()+uv.tobytes()).hexdigest())
def replay(host,elems):
 # Regenerate each canopy using the saved modifier. Strict equality after
 # reopening is a better check than counting the right number of triangles.
 modifier=host.modifiers[0];tree=modifier.node_group
 key=next(x.identifier for x in tree.interface.items_tree if x.name=='Level')
 view=bpy.context.view_layer
 host.hide_set(False);host.hide_render=False;view.update()
 reference={};prev=None;records=[]
 for i,elem in enumerate(elems):
  modifier.properties.inputs[key]['value']=i
  host.update_tag();view.update()
  deps=bpy.context.evaluated_depsgraph_get()
  sprigs=host.evaluated_get(deps).data
  model=elem.data
  n=len(sprigs.vertices);start=len(model.vertices)-n
  assert n==elem['sprays']*(6 if i else 7)
  diff=max((v.co-model.vertices[start+j].co).length for j,v in enumerate(sprigs.vertices))
  phase=0.;marks={}
  for j,u in enumerate(sprigs.loops):
   a=model.attributes['station'].data[start+u.vertex_index].value
   pos=tuple(model.attributes['Anchor'].data[start+u.vertex_index].vector)
   mw=tuple(model.color_attributes['Wind'].data[len(model.loops)-len(sprigs.loops)+j].color)
   rw=tuple(sprigs.attributes['Wind'].data[j].color)
   assert a==sprigs.attributes['station'].data[u.vertex_index].value
   assert pos==tuple(sprigs.attributes['origin'].data[u.vertex_index].vector)
   phase=max(phase,max(abs(q-k) for q,k in zip(mw,rw)))
   marker=pos+(mw[1],)
   assert marker==marks.setdefault(a,marker)
   assert marker==reference.setdefault(a,marker)
  assert len(marks)==elem['sprays']
  if prev is not None:assert set(marks)<prev
  prev=set(marks)
  records.append(dict(level=i,stations=len(marks),max_vertex_error_m=diff,max_color_error=phase,exact_nested_anchors_and_phase=True))
  assert diff<1e-6 and phase<1e-6
 host.hide_set(True);host.hide_render=True
 return records
def main():
 if not bpy.app.background or bpy.data.filepath:
  raise RuntimeError('Use an empty background process with --factory-startup')
 p=R/'Tree_Studies.blend'
 if (R/'Checks/Geometry.json').exists(): raise FileExistsError('Geometry.json already exists')
 bpy.ops.wm.open_mainfile(filepath=str(p),load_ui=False,use_scripts=False)
 view=bpy.context.view_layer;view.update()
 cam=B.objects['Street lens']
 report={'blender':bpy.app.version_string,'packed':bool(B.images['Canopy'].packed_file),'hash':hashlib.sha256(p.read_bytes()).hexdigest(),'units':'metres','negative_control':{},'trees':{}}
 assert report['packed'] and tuple(B.images['Canopy'].size)==(2048,2048)
 report['atlas_sha256']=hashlib.sha256(bytes(B.images['Canopy'].packed_file.data)).hexdigest()
 assert report['atlas_sha256']==hashlib.sha256((R/'Art'/'Canopy.png').read_bytes()).hexdigest()
 report['normals']='check_canopy_normals.measure on re-opened meshes • p95 at most 10 deg, raw share at most 0.01, zero inward corners'
 report['overlap']='card_layers.measure • single tree, before alpha and depth, through Street lens. No GI, shadow, custom depth or GPU measurement.'
 report['band']='Radial maximum from -10.2 to +1.2 cm with respect to the root mark, including edge intersections.'
 flags=[]
 for i,k in enumerate(NAMES):
  guide=B.objects['Light guide • '+k]
  elems=[B.objects['Study_'+k+'_LOD'+str(j)] for j in range(4)]
  group=report['trees'][k]={'levels':[]}
  for o in [*elems,guide]:o.hide_set(False);o.hide_render=False
  view.update()
  mat={'Study_Sprays'}
  group['regeneration']=replay(B.objects['Canopy • '+k],elems)
  rec=cn.measure([o.name for o in elems],mat,guide.name)
  for j,o in enumerate(elems):
   row=examine(o)
   assert row['triangles']<=COST[j], (o.name,row['triangles'],COST[j])
   n=rec['objects'][o.name];row['normals']=n
   assert n['card_triangles']==o['foliageFaces']
   if n['p95_deg']>10 or n['raw_share']>.01 or n['inward_corners']>0:flags.append(o.name)
   a=math.radians(64)
   o.location=Vector((math.cos(a),math.sin(a),0))*(-1.19);view.update()
   overlap=cl.measure(list(mat),[o.name],cam.name)
   row['overlap']=overlap
   o.location=(0,0,0);view.update()
   group['levels'].append(row)
   print(k,j,row['triangles'],row['crown_min_m'],row['root_max_cm'],'normal p95',n['p95_deg'],'raw',n['raw_share'],'inward',n['inward_corners'],'mean',round(overlap['mean_layers'],2),'max',overlap['max_layers'],flush=True)
  if i==0:
   # Deliberately break an in-memory copy, use it to check sensitivity and drop it.
   bad=elems[2].copy();bad.data=bad.data.copy();bpy.context.scene.collection.objects.link(bad)
   bad.data.normals_split_custom_set([(0.,0.,1.)]*len(bad.data.loops));bad.data.update();view.update()
   badrow=cn.measure([bad.name],mat,guide.name)['objects'][bad.name]
   report['negative_control']={'change':'Constant +Z on a disposable copy of Poplar L2','result':badrow}
   assert badrow['p95_deg']>10 and badrow['inward_corners']>0
   B.objects.remove(bad,do_unlink=True)
  for o in [*elems,guide]:o.hide_set(True);o.hide_render=True
  view.update()
 report['normal_failures']=flags
 write('Geometry.json',report)
 if flags:raise RuntimeError('Guide mismatch on '+str(flags))
if __name__=='__main__':main()
