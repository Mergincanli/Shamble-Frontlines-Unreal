# 15 Dec 2026: the circle cuts only what is nearer the camera than he is (along the ground, in the camera's direction, minus a margin),
# CircleSkipsOuterWalls, and the soldier's aim looks past what the see-through hides or cuts (BP_SeeThrough.AimTrace).
import unreal, os, datetime
F = '/Game/Shamble/Core/SeeThrough'
MEL = unreal.MaterialEditingLibrary
T = 'BlueprintToolsets.BlueprintToolset.'
DIR = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1215/'
out = {'log': []}

async def c(tool, **kw):
    try:
        await call_tool(T + tool, **kw)
    except Exception as e:
        out['log'].append((tool, kw.get('variableName') or kw.get('graphName') or str(kw.get('graph')), str(e)[:200]))

# A the parameter collection: the camera's direction along the ground and the margin
mpc = unreal.load_asset(F + '/MPC_SeeThrough')
params = list(mpc.get_editor_property('scalar_parameters'))
have = [str(p.get_editor_property('parameter_name')) for p in params]
for n, d in [('CamFwdX', 1.0), ('CamFwdY', 0.0), ('CircleMargin', 20.0)]:
    if n not in have:
        p = unreal.CollectionScalarParameter(); p.set_editor_property('parameter_name', n); p.set_editor_property('default_value', d); params.append(p)
mpc.set_editor_property('scalar_parameters', params)
out['mpc'] = [str(p.get_editor_property('parameter_name')) for p in mpc.get_editor_property('scalar_parameters')]

# B the function: a new Custom node with the "nearer along the ground" test, wired like the old one
mf = unreal.load_asset(F + '/MF_SeeThrough')
P = mf.get_path_name() + ':'
old = unreal.find_object(None, P + 'MaterialExpressionCustom_0')
nodes = {}
for name in ['MaterialExpressionWorldPosition_0', 'MaterialExpressionTwoSidedSign_0', 'MaterialExpressionScalarParameter_0', 'MaterialExpressionScalarParameter_1'] + \
            ['MaterialExpressionCollectionParameter_%d' % i for i in range(10)] + ['MaterialExpressionComponentMask_%d' % i for i in range(3)]:
    nodes[name] = unreal.find_object(None, P + name)
out['found'] = {k: (v is not None) for k, v in nodes.items()}
src = {}
src['WP'] = nodes['MaterialExpressionWorldPosition_0']
src['Two'] = nodes['MaterialExpressionTwoSidedSign_0']
for k in ['MaterialExpressionScalarParameter_0', 'MaterialExpressionScalarParameter_1']:
    pn = str(nodes[k].get_editor_property('parameter_name'))
    src['CutCPD' if pn == 'SeeThroughCut' else 'NoCircle'] = nodes[k]
for i in range(10):
    n = nodes['MaterialExpressionCollectionParameter_%d' % i]
    src[str(n.get_editor_property('parameter_name'))] = n
y = 820
for n in ['CamFwdX', 'CamFwdY', 'CircleMargin']:
    cp = MEL.create_material_expression_in_function(mf, unreal.MaterialExpressionCollectionParameter, -900, y)
    cp.set_editor_property('collection', mpc); cp.set_editor_property('parameter_name', n); src[n] = cp; y += 70
code = '\n'.join([
    '// 1 The piece cut: clip everything above its cut height. 0 = no cut',
    'float cutOn = CutCPD > 1.0 ? 1.0 : 0.0;',
    'float above = (cutOn > 0.5 && WP.z > CutCPD - 100000.0) ? 1.0 : 0.0;',
    '// 2 The circle: within CircleRadius of the line from the camera to his chest, higher than CircleAbove over his feet,',
    '//   and nearer the camera than he is by CircleMargin, measured along the ground in the direction the camera looks (CamFwd).',
    '//   So walls level with him or beyond him are never cut, however high',
    'float3 C = float3(CamX, CamY, CamZ);',
    'float3 d = float3(SoldierX, SoldierY, SoldierZ) - C;',
    'd = d / max(length(d), 1.0);',
    'float3 v = WP - C;',
    'float r = length(v - dot(v, d) * d);',
    'float2 f = float2(CamFwdX, CamFwdY);',
    'float nearer = (dot(WP.xy - C.xy, f) < dot(float2(SoldierX, SoldierY) - C.xy, f) - CircleMargin) ? 1.0 : 0.0;',
    'float circOn = (CircleOn > 0.5 && NoCircle < 0.5) ? 1.0 : 0.0;',
    'float circle = (circOn > 0.5 && nearer > 0.5 && r < CircleRadius && WP.z > FeetZ + CircleAbove) ? 1.0 : 0.0;',
    '// 3 Back faces only on a cut piece: they fill the cut so it reads solid',
    'float back = Two < 0.0 ? 1.0 : 0.0;',
    'float showBack = cutOn;',
    'float mask = (above > 0.5 || circle > 0.5) ? 0.0 : (back > 0.5 ? showBack : 1.0);',
    '// 4 Shadow pass: as before the cut (front faces only)',
    'return float3(mask, back * showBack, back > 0.5 ? 0.0 : 1.0);',
])
names = ['WP', 'Two', 'CutCPD', 'NoCircle', 'CamX', 'CamY', 'CamZ', 'SoldierX', 'SoldierY', 'SoldierZ', 'FeetZ', 'CircleRadius', 'CircleAbove', 'CircleOn', 'CamFwdX', 'CamFwdY', 'CircleMargin']
out['missing_sources'] = [n for n in names if src.get(n) is None]
if old is not None and not out['missing_sources']:
    cu = MEL.create_material_expression_in_function(mf, unreal.MaterialExpressionCustom, -450, 120)
    cu.set_editor_property('code', code)
    cu.set_editor_property('output_type', unreal.CustomMaterialOutputType.CMOT_FLOAT3)
    cu.set_editor_property('description', 'SeeThrough')
    ins = []
    for n in names:
        ci = unreal.CustomInput(); ci.set_editor_property('input_name', n); ins.append(ci)
    cu.set_editor_property('inputs', ins)
    out['conn_in'] = [MEL.connect_material_expressions(src[n], '', cu, n) for n in names]
    out['conn_out'] = [MEL.connect_material_expressions(cu, '', nodes['MaterialExpressionComponentMask_%d' % i], '') for i in range(3)]
    MEL.delete_material_expression_in_function(mf, old)
    MEL.update_material_function(mf)
    out['mf'] = 'updated'

# C BP_SeeThrough: the new values, state and functions, then the graphs
bp = {'refPath': F + '/BP_SeeThrough.BP_SeeThrough'}
S = 'See-through'
await c('AddVariable', blueprint=bp, variableName='CircleMarginCm', typeName='Float', options={'defaultValue': '20.0', 'category': S, 'tooltip': 'The circle cuts only what is nearer the camera than he is by at least this much, measured along the ground in the direction the camera looks. Keep it under his capsule radius (about 40) so a wall he touches is still opened.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='CircleMarginCm', bInstanceEditable=True)
await c('AddVariable', blueprint=bp, variableName='CircleSkipsOuterWalls', typeName='Boolean', options={'defaultValue': 'true', 'category': S, 'tooltip': 'On: the outer pieces of the house he is in (walls, corners, pilasters, shutters, railings) only drop and are never cut by the circle. Inner walls and other houses still are.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='CircleSkipsOuterWalls', bInstanceEditable=True)
st = 'See-through|State'
for n, t in [('AppliedHouse', 'Integer'), ('AppliedSkip', 'Boolean'), ('CircleCam', 'Vector Structure'), ('CircleChest', 'Vector Structure'), ('CircleFwd', 'Vector Structure'), ('CircleFeetZ', 'Float')]:
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options={'category': st})
for g in ['CutZ', 'CircleCuts', 'AimTrace']:
    await c('AddFunctionGraph', blueprint=bp, graphName=g, flags={'category': S})
for g in ['CutZ', 'CircleCuts']:
    await c('SetFunctionFlags', graph={'refPath': F + '/BP_SeeThrough.BP_SeeThrough:' + g}, flags={'bIsPure': True})
try:
    r = await call_tool('BlueprintToolsets.BlueprintDslToolset.Write', assetPath=F + '/BP_SeeThrough', dsl=open(DIR + 'seethrough.dsl', encoding='utf-8').read())
    out['st_write'] = str(r.get('warnings') if isinstance(r, dict) else r)[:400]
except Exception as e:
    out['st_write_error'] = str(e)[:3000]
try:
    r = await call_tool(T + 'CompileBlueprint', blueprint=bp)
    out['st_compile'] = str(r)[:1500]
except Exception as e:
    out['st_compile_error'] = str(e)[:2000]

# D the soldier: three aim variables and his Tick's aim part
sb = {'refPath': '/Game/Shamble/Core/BP_ThirdPersonCharacter.BP_ThirdPersonCharacter'}
await c('AddObjectVariable', blueprint=sb, variableName='SeeThrough', objectClass={'refPath': F + '/BP_SeeThrough.BP_SeeThrough_C'}, options={'category': 'Aim', 'tooltip': 'The level\'s BP_SeeThrough, found on the first frame. Its AimTrace gives the first visible thing under the cursor.'})
await c('AddVariable', blueprint=sb, variableName='bAimVisibleHit', typeName='Boolean', options={'category': 'Aim'})
await c('AddVariable', blueprint=sb, variableName='AimVisiblePoint', typeName='Vector Structure', options={'category': 'Aim'})
try:
    r = await call_tool('BlueprintToolsets.BlueprintDslToolset.Write', assetPath='/Game/Shamble/Core/BP_ThirdPersonCharacter', dsl=open(DIR + 'soldier_tick.dsl', encoding='utf-8').read())
    out['soldier_write'] = str(r.get('warnings') if isinstance(r, dict) else r)[:600]
except Exception as e:
    out['soldier_write_error'] = str(e)[:3000]
try:
    r = await call_tool(T + 'CompileBlueprint', blueprint=sb)
    out['soldier_compile'] = str(r)[:1500]
except Exception as e:
    out['soldier_compile_error'] = str(e)[:2000]
out['now'] = datetime.datetime.now().strftime('%H:%M:%S')
RESULT = out
