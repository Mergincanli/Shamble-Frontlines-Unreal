# The aim line: M_AimLine (translucent unlit, so the comic look neither inks nor bands it), BPI_ShotLine (each weapon answers
# GetShotLine), BP_AimLine (an actor with a Line cube and a Dot sphere, only its owner sees them).
import unreal
F = '/Game/Shamble/Core/AimLine'
AT = unreal.AssetToolsHelpers.get_asset_tools()
EAL = unreal.EditorAssetLibrary
MEL = unreal.MaterialEditingLibrary
T = 'BlueprintToolsets.BlueprintToolset.'
out = {'log': []}

async def c(tool, **kw):
    try:
        return await call_tool(T + tool, **kw)
    except Exception as e:
        out['log'].append((tool, kw.get('variableName') or kw.get('paramName') or kw.get('graphName') or kw.get('assetName'), str(e)[:200]))

# A the material
if not EAL.does_asset_exist(F + '/M_AimLine'):
    m = AT.create_asset('M_AimLine', F, unreal.Material, unreal.MaterialFactoryNew())
    m.set_editor_property('blend_mode', unreal.BlendMode.BLEND_TRANSLUCENT)
    m.set_editor_property('shading_model', unreal.MaterialShadingModel.MSM_UNLIT)
    m.set_editor_property('enable_responsive_aa', True)
    E = lambda cls, x, y: MEL.create_material_expression(m, cls, x, y)
    col = E(unreal.MaterialExpressionVectorParameter, -700, -200); col.set_editor_property('parameter_name', 'Colour'); col.set_editor_property('default_value', unreal.LinearColor(1, 0, 1, 1))
    bri = E(unreal.MaterialExpressionScalarParameter, -700, -60); bri.set_editor_property('parameter_name', 'Brightness'); bri.set_editor_property('default_value', 1.0)
    mul = E(unreal.MaterialExpressionMultiply, -400, -150)
    MEL.connect_material_expressions(col, '', mul, 'A'); MEL.connect_material_expressions(bri, '', mul, 'B')
    MEL.connect_material_property(mul, '', unreal.MaterialProperty.MP_EMISSIVE_COLOR)
    wp = E(unreal.MaterialExpressionWorldPosition, -700, 80)
    sp = {}
    y = 160
    for n, d in (('Opacity', 0.9), ('FadeOn', 0.0), ('FadeLength', 300.0)):
        p = E(unreal.MaterialExpressionScalarParameter, -700, y); p.set_editor_property('parameter_name', n); p.set_editor_property('default_value', d); sp[n] = p; y += 80
    for n, d in (('FadeStart', unreal.LinearColor(0, 0, 0, 0)), ('FadeDir', unreal.LinearColor(1, 0, 0, 0))):
        p = E(unreal.MaterialExpressionVectorParameter, -700, y); p.set_editor_property('parameter_name', n); p.set_editor_property('default_value', d); sp[n] = p; y += 120
    cu = E(unreal.MaterialExpressionCustom, -350, 200)
    cu.set_editor_property('code', '\n'.join([
        '// Opacity of the aim line. With FadeOn it fades to 0 over FadeLength cm past FadeStart, along FadeDir',
        'float f = 1.0;',
        'if (FadeOn > 0.5) { float d = dot(WP - FadeStart.xyz, FadeDir.xyz); f = saturate(1.0 - max(d, 0.0) / max(FadeLength, 1.0)); }',
        'return Opacity * f;']))
    cu.set_editor_property('output_type', unreal.CustomMaterialOutputType.CMOT_FLOAT1)
    ins = []
    for n in ('WP', 'Opacity', 'FadeOn', 'FadeLength', 'FadeStart', 'FadeDir'):
        ci = unreal.CustomInput(); ci.set_editor_property('input_name', n); ins.append(ci)
    cu.set_editor_property('inputs', ins)
    MEL.connect_material_expressions(wp, '', cu, 'WP')
    for n in ('Opacity', 'FadeOn', 'FadeLength', 'FadeStart', 'FadeDir'):
        MEL.connect_material_expressions(sp[n], '', cu, n)
    MEL.connect_material_property(cu, '', unreal.MaterialProperty.MP_OPACITY)
    MEL.recompile_material(m)
out['material'] = EAL.does_asset_exist(F + '/M_AimLine')

# B the interface
BPI = '/Game/Shamble/Weapons/BPI_ShotLine'
if not EAL.does_asset_exist(BPI):
    await c('Create', folderPath='/Game/Shamble/Weapons', assetName='BPI_ShotLine', assetType={'refPath': '/Script/CoreUObject.Interface'})
await c('AddFunctionGraph', blueprint={'refPath': BPI + '.BPI_ShotLine'}, graphName='GetShotLine')
g = {'refPath': BPI + '.BPI_ShotLine:GetShotLine'}
for n, t in (('bHasLine', 'Boolean'), ('Muzzle', 'Vector Structure'), ('Through', 'Vector Structure'), ('RangeCm', 'Float'), ('bWallCheck', 'Boolean'), ('WallFrom', 'Vector Structure')):
    await c('AddFunctionParam', graph=g, paramName=n, paramType=t, bInputParam=False)
await c('CompileBlueprint', blueprint={'refPath': BPI + '.BPI_ShotLine'})

# C the line actor and its two meshes
BPL = F + '/BP_AimLine'
if not EAL.does_asset_exist(BPL):
    await c('Create', folderPath=F, assetName='BP_AimLine', assetType={'refPath': '/Script/Engine.Actor'})
bp = unreal.load_asset(BPL)
sds = unreal.get_engine_subsystem(unreal.SubobjectDataSubsystem)
handles = sds.k2_gather_subobject_data_for_blueprint(bp)
have = []
for h in handles:
    d = unreal.SubobjectDataBlueprintFunctionLibrary.get_data(h)
    o = unreal.SubobjectDataBlueprintFunctionLibrary.get_object(d)
    have.append(o.get_name() if o else None)
out['components_before'] = have
mat = unreal.load_asset(F + '/M_AimLine')
for name, mesh in (('Line', '/Engine/BasicShapes/Cube'), ('Dot', '/Engine/BasicShapes/Sphere')):
    if any(x and x.startswith(name) for x in have):
        continue
    params = unreal.AddNewSubobjectParams(parent_handle=handles[0], new_class=unreal.StaticMeshComponent, blueprint_context=bp)
    nh, fail = sds.add_new_subobject(params)
    sds.rename_subobject(nh, unreal.Text(name))
    comp = unreal.SubobjectDataBlueprintFunctionLibrary.get_object(unreal.SubobjectDataBlueprintFunctionLibrary.get_data(nh))
    comp.set_editor_property('static_mesh', unreal.load_asset(mesh))
    comp.set_material(0, mat)
    comp.set_collision_profile_name('NoCollision')
    comp.set_editor_property('generate_overlap_events', False)
    comp.set_editor_property('cast_shadow', False)
    comp.set_editor_property('only_owner_see', True)
    comp.set_editor_property('receives_decals', False)
    comp.set_editor_property('render_custom_depth', False)
    comp.set_editor_property('visible', False)
    comp.set_editor_property('can_character_step_up_on', unreal.CanBeCharacterBase.ECB_NO)
    out['log'].append(('component', name, str(fail)))
S = 'Aim Line'
for n, t, d, tip in (('LineWidthCm', 'Float', '1.5', 'Thickness of the line in cm. At the default camera about 1 px per cm.'),
                     ('LineOpacity', 'Float', '0.9', 'Opacity of the line and the dot, 0 to 1.'),
                     ('LineBrightness', 'Float', '1.0', 'Multiplies the colour. Above 1 it washes towards white.'),
                     ('DotSizeCm', 'Float', '8.0', 'Size of the dot where the shot stops.'),
                     ('FadeCm', 'Float', '300.0', 'When nothing is hit: the line fades out over this many cm past the aim point.'),
                     ('DefaultRangeCm', 'Float', '20000.0', 'Range for a weapon without BPI_ShotLine (it then needs only a Muzzle socket).')):
    await c('AddVariable', blueprint={'refPath': BPL + '.BP_AimLine'}, variableName=n, typeName=t, options={'defaultValue': d, 'category': S, 'tooltip': tip})
await c('AddVariable', blueprint={'refPath': BPL + '.BP_AimLine'}, variableName='LineColour', typeName='LinearColor', options={'category': S, 'tooltip': 'Colour of the line and the dot.'})
await c('AddVariable', blueprint={'refPath': BPL + '.BP_AimLine'}, variableName='MuzzleSocket', typeName='Name', options={'defaultValue': 'Muzzle', 'category': S, 'tooltip': 'Socket or bone a weapon without BPI_ShotLine is searched for.'})
st = 'Aim Line|State'
await c('AddObjectVariable', blueprint={'refPath': BPL + '.BP_AimLine'}, variableName='Soldier', objectClass={'refPath': '/Game/Shamble/Core/BP_ThirdPersonCharacter.BP_ThirdPersonCharacter_C'}, options={'category': st})
for n in ('LineMID', 'DotMID'):
    await c('AddObjectVariable', blueprint={'refPath': BPL + '.BP_AimLine'}, variableName=n, objectClass={'refPath': '/Script/Engine.MaterialInstanceDynamic'}, options={'category': st})
for n, t in (('bLineHit', 'Boolean'), ('LineEnd', 'Vector Structure'), ('WeaponInUse', 'Actor Object Reference')):
    await c('AddVariable', blueprint={'refPath': BPL + '.BP_AimLine'}, variableName=n, typeName=t, options={'category': st})
for gname in ('UpdateLine', 'SetSegment', 'HideLine'):
    await c('AddFunctionGraph', blueprint={'refPath': BPL + '.BP_AimLine'}, graphName=gname, flags={'category': S})
RESULT = out
