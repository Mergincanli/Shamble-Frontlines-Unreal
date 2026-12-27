"""Isolated preview material helpers adapted from UrbanFlora_V3/Source/palette.py.
Kept here so generating another trial never depends on a production asset.
"""
from pathlib import Path
import bpy,numpy as np
B=bpy.data
def mat(name):
 t=B.materials.get(name) or B.materials.new(name)
 if not t.node_tree:t.use_nodes=True
 t.node_tree.nodes.clear()
 return t
def image(p,data=False):
 label=Path(p).stem
 i=B.images.get(label)
 if i is None:
  i=B.images.load(str(p),check_existing=False)
  i.name=label
 if data:i.colorspace_settings.name='Non-Color'
 i.alpha_mode='CHANNEL_PACKED'
 if not i.packed_file:i.pack()
 return i
class Graph:
 def __init__(self,m):
  self.m=m
  self.t=m.node_tree
  self.rows={}
  self.col={}
 def n(self,k,title,inputs={},out=0,x=None,y=None,**kw):
  a=self.t.nodes.new('ShaderNode'+k);a.label=title
  for key,z in kw.items():setattr(a,key,z)
  depth=0
  for i,q in inputs.items():
   if isinstance(q,bpy.types.NodeSocket):
    depth=max(depth,self.col.get(q.node,0)+1)
    self.t.links.new(q,a.inputs[i])
   elif q is not None:a.inputs[i].default_value=q
  self.col[a]=depth
  row=self.rows.get(depth,0);self.rows[depth]=row+1
  a.location=(x if x is not None else -1370+depth*290,y if y is not None else 540-row*410)
  a.select=False
  if out is None:return a
  return a.outputs[out]
 def calc(self,op,a,b=None,name=''):
  return self.n('Math',name or op.title(),{0:a,1:b},operation=op)
 def mul(self,a,b):return self.calc('MULTIPLY',a,b)
 def minus(self,a,b):return self.calc('SUBTRACT',a,b)
 def add(self,a,b):return self.calc('ADD',a,b)
 def rgb(self,a,b):return self.n('VectorMath','Pigment',{0:a,1:b},operation='MULTIPLY')
 def mix(self,a,b,w,name):return self.n('MixRGB',name,{0:w,1:a,2:b})
 def val(self,name,z):
  n=self.n('Value',name,{},None)
  n.outputs[0].default_value=z;n.name=name
  return n.outputs[0]
 def ramp(self,val,lo,hi,a=0.,b=1.,smooth=True,txt='Gradient'):
  if smooth:
   return self.n('MapRange',txt,{0:val,1:lo,2:hi,3:a,4:b},interpolation_type='SMOOTHSTEP',clamp=True)
  return self.n('MapRange',txt,{0:val,1:lo,2:hi,3:a,4:b},clamp=True)
 def shade(self,paint,normals=None,mask=None,bands=None,sun=(.17741,-.53857,.82369),thin=0):
  if bands:
   out=self.n('NewGeometry','Surface',{},None)
   nz=normals if normals is not None else out.outputs['Normal']
   if mask is not None:
    mul=self.minus(1.,self.mul(2.,out.outputs['Backfacing']))
    nz=self.n('VectorMath','Restore outward normals',{0:nz,3:mul},operation='SCALE')
   facing=self.n('VectorMath','Key direction',{0:nz,1:sun},'Value',operation='DOT_PRODUCT')
   v=self.ramp(facing,-1,1,smooth=False)
   r=self.n('ValToRGB','Daylight · three bands',{0:v},None)
   r.color_ramp.interpolation='CONSTANT'
   es=r.color_ramp.elements
   for i,(p,c) in enumerate(bands):
    e=es[i] if i<2 else es.new(p)
    e.position=p;e.color=(*c,1)
   paint=self.rgb(paint,r.outputs[0])
  diff=self.n('BsdfDiffuse','Sun and room light',{0:paint,1:.81})
  if thin:
   tr=self.n('BsdfTranslucent','Thin leaf',{0:paint})
   diff=self.n('MixShader','Soft transmission',{0:thin,1:diff,2:tr})
  if mask is not None:
   tr=self.n('BsdfTransparent','Cutaway',{})
   diff=self.n('MixShader','Painted mask',{0:mask,1:tr,2:diff})
  self.n('OutputMaterial','Surface',{0:diff},None)
  return self.m
def foliage(tex):
 leaf=mat('M_Courtyard_Sprigs')
 g=Graph(leaf)
 t=g.n('TexImage','Six heart-leaf sprays · UV0',{},None,image=tex['Linden_BC'])
 blue=g.n('VertexColor','Sway · phase · depth',{},0,layer_name='Wind')
 b=g.n('SeparateColor','Depth',{0:blue},2)
 tint=g.mix((.21,.47,.86,1),(.55,1.06,1.01,1),g.ramp(b,.20,.52),'Cool green')
 tint=g.mix(tint,(1.20,1.40,.75,1),g.ramp(b,.52,.84),'Crest')
 paint=g.rgb(t.outputs[0],tint)
 paint=g.n('HueSaturation','Lush',{1:1.075,2:1.20,4:paint})
 mask=g.calc('GREATER_THAN',t.outputs['Alpha'],.45)
 g.t.nodes.active=t
 g.shade(g.rgb(paint,(1.07,1.085,1.066)),mask=mask,thin=.32,bands=[(0,(.79,.85,.98)),(.437,(.96,.98,1.)),(.725,(1.06,1.055,.99))])
 leaf.diffuse_color=(.18,.40,.059,1)
 bark=mat('M_Courtyard_Bark')
 g=Graph(bark)
 t=g.n('TexImage','Pollard wood · forest core',{},None,image=tex['Courtyard_BC'])
 g.t.nodes.active=t
 g.shade(g.rgb(t.outputs[0],(1.043,1.054,1.05)),bands=[(0,(.84,.85,.93)),(.43,(.96,.97,.99)),(.73,(1.06,1.03,1.))])
 bark.diffuse_color=(.23,.145,.074,1)
 return bark,leaf
