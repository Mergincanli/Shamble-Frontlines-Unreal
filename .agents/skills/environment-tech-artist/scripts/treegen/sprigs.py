"""Spray instancer adapted locally from Linden/Variants/Source/canopy.py.
Grid indices, UV charts, profile, exposure and branch posture are form-specific.
This is an isolated study. A changed guide or seed requires Curated off until rebuilt.
"""
import bpy
def new_group(form,counts,sizes):
    small=False
    kind=form.key
    center=form.center
    g=bpy.data.node_groups.new('Sketch   /   '+kind,'GeometryNodeTree')
    g.description='Stable nested sprigs from smooth crown shells. Wind R sway, G phase, B depth. Keep guide and canopy origins aligned.'
    g.is_modifier=True
    g.use_fake_user=True
    sockets={}
    def sock(k,typ,value=None,mn=None,mx=None,note=''):
        s=g.interface.new_socket(name=k,in_out='INPUT',socket_type='NodeSocket'+typ)
        s.description=note
        if mn is not None:s.min_value=mn
        if mx is not None:s.max_value=mx
        if value is not None:s.default_value=value
        if hasattr(s,'force_non_field'):s.force_non_field=True
        sockets[k]=s.identifier
    sock('Guide','Object',note='Smooth outward-facing tier shells in metres')
    sock('Cards','Collection',note='Six sprigs. Broad 1–3 then Near 1–3')
    sock('Spacing','Float',.164 if small else .237,.06,2,'Poisson radius in metres. Rebuild the custom priority on changes.')
    sock('Tilt','Float',.28,0,1.3,'Local angle variation in radians')
    sock('Seed','Int',218,0,100000)
    sock('Level','Int',0,0,3,'Choose the nested subset and atlas row')
    sock('Curated','Bool',False,note='Use the baked thinning order only with its matching guide, spacing and seed')
    sock('Order','Object',note='Optional spatial priority table for this crown')
    sock('Size','Float',1.,.1,2,'Scale all sprig widths')
    sock('Crown base','Float',2.10 if small else 3.3)
    sock('Crown top','Float',4.49 if small else 8.35)
    g.interface.new_socket(name='Canopy',in_out='OUTPUT',socket_type='NodeSocketGeometry')
    def node(k,name,x,y,inputs={},**attrs):
        n=g.nodes.new(k)
        n.name=n.label=name
        n.location=(x,y)
        n.width=184
        for a,v in attrs.items():setattr(n,a,v)
        for j,v in inputs.items():
            if isinstance(v,bpy.types.NodeSocket):g.links.new(v,n.inputs[j])
            else:n.inputs[j].default_value=v
        return n
    def inputs(x,y,*keys):
        n=node('NodeGroupInput','Controls',x,y)
        for s in n.outputs:
            if s.name not in keys:s.hide=True
        return [n.outputs[k] for k in keys]
    def off(k,*a,**kw):return node(k,*a,**kw).outputs[0]
    def gn(k,*a,**kw):return node('GeometryNode'+k,*a,**kw).outputs['Geometry' if k=='ObjectInfo' else 0]
    def mathop(label,op,x,y,a,b):return off('ShaderNodeMath',label,x,y,{0:a,1:b},operation=op)
    def rand(label,x,y,a,b,seed,typ='FLOAT'):
        return off('FunctionNodeRandomValue',label,x,y,{0:a,1:b,3:seed},data_type=typ)
    def read(name,x,y,t='FLOAT'):
        return gn('InputNamedAttribute',name,x,y,{0:name},data_type=t)
    def store(geo,name,x,y,val,t='FLOAT',domain='POINT'):
        return gn('StoreNamedAttribute',name,x,y,{0:geo,2:name,3:val},data_type=t,domain=domain)
    def switch(name,x,y,level,values):
        n=node('GeometryNodeIndexSwitch',name,x,y,{0:level},data_type='FLOAT')
        for _ in range(2):n.index_switch_items.new()
        for i,v in enumerate(values):n.inputs[i+1].default_value=float(v)
        return n.outputs[0]
    guide,spacing,seed=inputs(-2650,530,'Guide','Spacing','Seed')
    surface=gn('ObjectInfo','01    •    Tier surface',-2400,610,{0:guide},transform_space='RELATIVE')
    poisson=node('GeometryNodeDistributePointsOnFaces','Poisson    /    single scatter',-2140,480,{0:surface,2:spacing,3:115. if small else 58.,6:seed},distribute_method='POISSON')
    points,normal,rot=poisson.outputs[:3]
    phase=rand('Per-sprig phase',-1920,50,0.,1.,584)
    points=store(points,'phase',-1660,480,phase)
    ix=gn('InputIndex','Poisson index',-1660,90)
    points=store(points,'station',-1420,480,ix,'INT')
    points=store(points,'shell',-1190,480,normal,'FLOAT_VECTOR')
    points=store(points,'origin',-960,480,gn('InputPosition','Anchor',-990,80),'FLOAT_VECTOR')
    tilt,=inputs(-1850,-290,'Tilt')
    spin=rand('Turn about normal',-1820,-430,0.,6.283185,832)
    a=mathop('Pitch','MULTIPLY',-1320,-320,tilt,rand('Pitch noise',-1570,-500,-.65,1.,129))
    b=mathop('Roll','MULTIPLY',-1320,-530,tilt,rand('Roll noise',-1570,-790,-.78,.78,931))
    angles=off('ShaderNodeCombineXYZ','Pitch • roll • turn',-1080,-350,{0:a,1:b,2:spin})
    local=off('FunctionNodeEulerToRotation','In local frame',-850,-320,{0:angles})
    turn=off('FunctionNodeRotateRotation','Follow the shell',-620,-180,{0:rot,1:local},rotation_space='LOCAL')
    points=store(points,'orientation',-420,480,turn,'QUATERNION')
    curated,order=inputs(-520,-760,'Curated','Order')
    rankgeo=gn('ObjectInfo','Spatial priority',-260,-910,{0:order})
    rank=gn('SampleIndex','Reserved stations',20,-770,{0:rankgeo,1:read('priority',-230,-1290),2:gn('InputIndex','Order lookup',-210,-1510)},data_type='FLOAT',domain='POINT')
    pick=gn('Switch','Choose thinning order',280,-450,{0:curated,1:rand('Variant order',20,-370,0.,1.,86),2:rank},input_type='FLOAT')
    points=gn('SortElements','02    •    Keep best first',520,480,{0:points,3:pick},domain='POINT')
    level,=inputs(250,-30,'Level')
    quota=switch('Budget by level',510,45,level,counts)
    cull=off('FunctionNodeCompare','Remove tail',760,85,{0:gn('InputIndex','Rank',510,195),1:quota},data_type='INT',operation='GREATER_EQUAL')
    points=gn('DeleteGeometry','Keep the same anchors',1020,480,{0:points,1:cull},domain='POINT')
    cards,lev,size=inputs(1080,-130,'Cards','Level','Size')
    col=gn('CollectionInfo','03    •    Sprig library',1320,-30,{0:cards,1:True,2:True})
    start=switch('Broad or near',1310,-360,lev,[3,0,0,0])
    species=mathop('Select a painting','ADD',1560,-275,start,rand('Sprig family',1300,-710,0,2,41,'INT'))
    width=switch('Width in metres',1320,-985,lev,sizes)
    scale=mathop('Width and variation','MULTIPLY',1800,-855,mathop('Global size','MULTIPLY',1560,-1090,width,size),rand('Size variation',1560,-765,.92,1.065,8))
    if kind:
        offset=gn('SampleIndex','Curated refinements',720,1000,{0:rankgeo,1:read('retouch',175,1040,'FLOAT_VECTOR'),2:read('station',425,810,'INT')},data_type='FLOAT_VECTOR',domain='POINT')
        points=gn('SetPosition','Cover the shoulder',1170,1040,{0:points,1:curated,3:offset})
        points=store(points,'origin',1510,1040,gn('InputPosition','Revised anchor',1220,680),'FLOAT_VECTOR')
    directed=gn('SampleIndex','Growth direction',1300,1450,{0:rankgeo,1:read('Euler',1040,1240,'FLOAT_VECTOR'),2:read('station',1040,1020,'INT')},data_type='FLOAT_VECTOR',domain='POINT')
    styleRot=off('FunctionNodeEulerToRotation','Form by species',1530,1450,{0:directed})
    speciesRot=gn('Switch','Curated angles',1770,1150,{0:curated,1:read('orientation',1440,940,'QUATERNION'),2:styleRot},input_type='ROTATION')
    sprigs=gn('InstanceOnPoints','Bowed clusters',2070,480,{0:points,2:col,3:True,4:species,5:speciesRot,6:scale})
    out=gn('RealizeInstances','Real canopy mesh',2310,480,{0:sprigs})
    pos=gn('InputPosition','Canopy position',2300,-40)
    sep=node('ShaderNodeSeparateXYZ','Relative height',2530,-30,{0:pos})
    lo,hi=inputs(2540,-280,'Crown base','Crown top')
    height=off('ShaderNodeMapRange','Height ramp',2770,-20,{0:sep.outputs[2],1:lo,2:hi,3:.155,4:.69},clamp=True)
    dist=node('ShaderNodeVectorMath','Distance to centre',2510,-570,{0:pos,1:(0.,0.,center)},operation='DISTANCE').outputs['Value']
    depth=off('ShaderNodeMapRange','Inside to outside',2750,-530,{0:dist,1:.55 if small else .98,2:[1.9,2.4,3.35,3.1][form.i],3:0.,4:.32},clamp=True)
    blue=mathop('Outer crest','ADD',3020,-150,height,depth)
    data=off('FunctionNodeCombineColor','R sway  G phase  B AO',3270,20,{0:read('stem to tip',3020,285),1:read('phase',3020,80),2:blue,3:1.})
    # Pull the tips of broad tangent sprays back towards their own surface.
    # Preserve the anchored centre and the curl of a tip that is already inside.
    # The guide normal transfer MUST remain downstream.
    newpos=gn('InputPosition','Sample origin',2300,1530)
    src2,=inputs(1730,2160,'Guide')
    formmesh=gn('ObjectInfo','Curvature reference',1970,2160,{0:src2},transform_space='RELATIVE')
    near=gn('SampleNearestSurface','Nearest on crown',2320,2100,{0:formmesh,1:newpos},data_type='FLOAT_VECTOR')
    normal=gn('SampleNearestSurface','Outside test',2320,2570,{0:formmesh,1:gn('InputNormal','Surface direction',2050,2610)},data_type='FLOAT_VECTOR')
    vec=off('ShaderNodeVectorMath','Tip delta',2540,1940,{0:newpos,1:near},operation='SUBTRACT')
    h=node('ShaderNodeVectorMath','Distance along normal',2770,2090,{0:vec,1:normal},operation='DOT_PRODUCT').outputs['Value']
    bias=mathop('Free margin','SUBTRACT',3000,1960,h,.046)
    amt=mathop('Return to crown','MULTIPLY',3240,1960,mathop('Outside','MAXIMUM',3000,1610,bias,0.),-.73)
    correction=off('ShaderNodeVectorMath','Local tension',3450,1710,{0:normal,'Scale':amt},operation='SCALE')
    out=gn('SetPosition','Curve the tips',3060,815,{0:out,3:correction})
    out=store(out,'Wind',3500,480,data,'FLOAT_COLOR','CORNER')
    source,=inputs(3110,-740,'Guide')
    target=gn('ObjectInfo','Smooth guide',3370,-760,{0:source},transform_space='RELATIVE')
    value=gn('InputNormal','Shell normal',3370,-1130)
    transfer=gn('SampleNearestSurface','04    •    Interpolate normals',3620,-540,{0:target,1:value},data_type='FLOAT_VECTOR')
    out=gn('SetMeshNormal','Free    /    Face corner',3860,480,{0:out,1:transfer},mode='FREE',domain='CORNER')
    node('NodeGroupOutput','Canopy',4110,480,{0:out})
    for n in g.nodes:
        n.select=False
        if n.location.y==480 or '•' in n.label:
            n.use_custom_color=True
            n.color=(.15,.33,.23) if n.location.x<1000 else (.19,.30,.40) if n.location.x<3000 else (.44,.28,.13)
    return g,sockets
