# MPC_SeeThrough, MF_SeeThrough, and the cut added to M_Kit_Quarter and M_Kit_QuarterRoof.
import unreal
F = '/Game/Shamble/Core/SeeThrough'
KIT = '/Game/Shamble/Level-Kit/Structures/Townhouse/Materials/'
AT = unreal.AssetToolsHelpers.get_asset_tools()
EAL = unreal.EditorAssetLibrary
MEL = unreal.MaterialEditingLibrary
out = {'conn': []}

# 1 the parameter collection
if EAL.does_asset_exist(F + '/MPC_SeeThrough'):
    mpc = unreal.load_asset(F + '/MPC_SeeThrough')
else:
    mpc = AT.create_asset('MPC_SeeThrough', F, unreal.MaterialParameterCollection, unreal.MaterialParameterCollectionFactoryNew())
params = []
for n, d in [('CamX', 0.0), ('CamY', 0.0), ('CamZ', 0.0), ('SoldierX', 0.0), ('SoldierY', 0.0), ('SoldierZ', 0.0), ('FeetZ', 0.0), ('CircleRadius', 250.0), ('CircleAbove', 30.0), ('CircleOn', 0.0)]:
    p = unreal.CollectionScalarParameter(); p.set_editor_property('parameter_name', n); p.set_editor_property('default_value', d); params.append(p)
mpc.set_editor_property('scalar_parameters', params)

# 2 the material function
if EAL.does_asset_exist(F + '/MF_SeeThrough'):
    mf = unreal.load_asset(F + '/MF_SeeThrough')
else:
    mf = AT.create_asset('MF_SeeThrough', F, unreal.MaterialFunction, unreal.MaterialFunctionFactoryNew())
    mf.set_editor_property('description', 'See-through cut for the kit. Opacity Mask: 0 above the piece\'s cut height (Custom Primitive Data 1 = cut Z + 100000, 0 = no cut) and inside the circle around the soldier (MPC_SeeThrough), unless Custom Primitive Data 2 is 1. Back faces show only where something is clipped (Cap = 1), so the cut reads solid. In the shadow pass nothing is clipped.')
    E = lambda cls, x, y: MEL.create_material_expression_in_function(mf, cls, x, y)
    def c(a, ao, b, bi):
        out['conn'].append(MEL.connect_material_expressions(a, ao, b, bi))
    wp = E(unreal.MaterialExpressionWorldPosition, -900, -300)
    two = E(unreal.MaterialExpressionTwoSidedSign, -900, -200)
    cut = E(unreal.MaterialExpressionScalarParameter, -900, -100)
    cut.set_editor_property('parameter_name', 'SeeThroughCut'); cut.set_editor_property('use_custom_primitive_data', True); cut.set_editor_property('primitive_data_index', 1); cut.set_editor_property('default_value', 0.0)
    noc = E(unreal.MaterialExpressionScalarParameter, -900, 0)
    noc.set_editor_property('parameter_name', 'SeeThroughNoCircle'); noc.set_editor_property('use_custom_primitive_data', True); noc.set_editor_property('primitive_data_index', 2); noc.set_editor_property('default_value', 0.0)
    cps = {}
    y = 100
    for n in ['CamX', 'CamY', 'CamZ', 'SoldierX', 'SoldierY', 'SoldierZ', 'FeetZ', 'CircleRadius', 'CircleAbove', 'CircleOn']:
        cp = E(unreal.MaterialExpressionCollectionParameter, -900, y); cp.set_editor_property('collection', mpc); cp.set_editor_property('parameter_name', n); cps[n] = cp; y += 70
    cu = E(unreal.MaterialExpressionCustom, -450, 0)
    code = '\n'.join([
        '// 1 The piece cut: clip everything above its cut height. 0 = no cut',
        'float cutOn = CutCPD > 1.0 ? 1.0 : 0.0;',
        'float above = (cutOn > 0.5 && WP.z > CutCPD - 100000.0) ? 1.0 : 0.0;',
        '// 2 The circle: a cylinder of CircleRadius on the line from the camera to the soldier, only in front of him and higher than CircleAbove over his feet',
        'float3 C = float3(CamX, CamY, CamZ);',
        'float3 d = float3(SoldierX, SoldierY, SoldierZ) - C;',
        'float L = length(d);',
        'd = d / max(L, 1.0);',
        'float3 v = WP - C;',
        'float t = dot(v, d);',
        'float r = length(v - t * d);',
        'float circOn = (CircleOn > 0.5 && NoCircle < 0.5) ? 1.0 : 0.0;',
        'float circle = (circOn > 0.5 && t < L && r < CircleRadius && WP.z > FeetZ + CircleAbove) ? 1.0 : 0.0;',
        '// 3 Back faces only where something can be clipped: they fill the cut so it reads solid',
        'float back = Two < 0.0 ? 1.0 : 0.0;',
        'float showBack = (cutOn > 0.5 || circOn > 0.5) ? 1.0 : 0.0;',
        'float mask = (above > 0.5 || circle > 0.5) ? 0.0 : (back > 0.5 ? showBack : 1.0);',
        '// 4 Shadow pass: as before the cut (front faces only)',
        'return float3(mask, back * showBack, back > 0.5 ? 0.0 : 1.0);',
    ])
    cu.set_editor_property('code', code)
    cu.set_editor_property('output_type', unreal.CustomMaterialOutputType.CMOT_FLOAT3)
    names = ['WP', 'Two', 'CutCPD', 'NoCircle', 'CamX', 'CamY', 'CamZ', 'SoldierX', 'SoldierY', 'SoldierZ', 'FeetZ', 'CircleRadius', 'CircleAbove', 'CircleOn']
    ins = []
    for n in names:
        ci = unreal.CustomInput(); ci.set_editor_property('input_name', n); ins.append(ci)
    cu.set_editor_property('inputs', ins)
    c(wp, '', cu, 'WP'); c(two, '', cu, 'Two'); c(cut, '', cu, 'CutCPD'); c(noc, '', cu, 'NoCircle')
    for n, cp in cps.items():
        c(cp, '', cu, n)
    mr = E(unreal.MaterialExpressionComponentMask, -200, -100); mr.set_editor_property('r', True); mr.set_editor_property('g', False); mr.set_editor_property('b', False); mr.set_editor_property('a', False)
    mg = E(unreal.MaterialExpressionComponentMask, -200, 50); mg.set_editor_property('r', False); mg.set_editor_property('g', True); mg.set_editor_property('b', False); mg.set_editor_property('a', False)
    mb = E(unreal.MaterialExpressionComponentMask, -200, 200); mb.set_editor_property('r', False); mb.set_editor_property('g', False); mb.set_editor_property('b', True); mb.set_editor_property('a', False)
    c(cu, '', mr, ''); c(cu, '', mg, ''); c(cu, '', mb, '')
    sw = E(unreal.MaterialExpressionShadowReplace, 0, 0)
    c(mr, '', sw, 'Default'); c(mb, '', sw, 'Shadow')
    o1 = E(unreal.MaterialExpressionFunctionOutput, 250, 0); o1.set_editor_property('output_name', 'OpacityMask'); o1.set_editor_property('sort_priority', 0)
    o2 = E(unreal.MaterialExpressionFunctionOutput, 250, 150); o2.set_editor_property('output_name', 'Cap'); o2.set_editor_property('sort_priority', 1)
    c(sw, '', o1, ''); c(mg, '', o2, '')
    MEL.update_material_function(mf)
out['mf'] = mf.get_path_name()

# 3 the two kit materials
def add_cut(path):
    m = unreal.load_asset(path)
    info = {'blend_before': str(m.get_editor_property('blend_mode')), 'two_sided_before': m.get_editor_property('two_sided')}
    if MEL.get_material_property_input_node(m, unreal.MaterialProperty.MP_OPACITY_MASK) is not None:
        info['skip'] = 'opacity mask already connected'
        return info
    bc_node = MEL.get_material_property_input_node(m, unreal.MaterialProperty.MP_BASE_COLOR)
    bc_out = MEL.get_material_property_input_node_output_name(m, unreal.MaterialProperty.MP_BASE_COLOR)
    info['bc'] = (bc_node.get_name() if bc_node else None, str(bc_out))
    fc = MEL.create_material_expression(m, unreal.MaterialExpressionMaterialFunctionCall, -600, 900)
    fc.set_editor_property('material_function', mf)
    capc = MEL.create_material_expression(m, unreal.MaterialExpressionVectorParameter, -600, 1050)
    capc.set_editor_property('parameter_name', 'SeeThroughCapColor')
    capc.set_editor_property('default_value', unreal.LinearColor(0.045, 0.032, 0.026, 1.0))
    lp = MEL.create_material_expression(m, unreal.MaterialExpressionLinearInterpolate, -300, 950)
    info['c'] = [MEL.connect_material_expressions(bc_node, str(bc_out) if bc_out else '', lp, 'A'),
                 MEL.connect_material_expressions(capc, '', lp, 'B'),
                 MEL.connect_material_expressions(fc, 'Cap', lp, 'Alpha'),
                 MEL.connect_material_property(lp, '', unreal.MaterialProperty.MP_BASE_COLOR),
                 MEL.connect_material_property(fc, 'OpacityMask', unreal.MaterialProperty.MP_OPACITY_MASK)]
    m.set_editor_property('blend_mode', unreal.BlendMode.BLEND_MASKED)
    m.set_editor_property('two_sided', True)
    MEL.recompile_material(m)
    info['blend_after'] = str(m.get_editor_property('blend_mode')); info['two_sided_after'] = m.get_editor_property('two_sided')
    return info
out['M_Kit_Quarter'] = add_cut(KIT + 'M_Kit_Quarter')
out['M_Kit_QuarterRoof'] = add_cut(KIT + 'M_Kit_QuarterRoof')
RESULT = out
