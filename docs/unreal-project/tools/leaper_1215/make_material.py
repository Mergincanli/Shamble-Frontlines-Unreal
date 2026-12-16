# Leaper, Part 1: M_Leaper (lit, Masked only for the vision fade, as M_Hornet) and MI_Leaper_Soviets.
# Astra's team-colour path: Base Color = BC * lerp(1, FactionPrimary, ID.r); roughness ID.g; metallic ID.b;
# ambient occlusion ART.r (Blender's extra pigment multiply lerp(0.23, 1, ART.r) is skipped);
# normal N (green flipped in the texture) at NormalStrength 0.44, as Blender's Normal Map node: lerp((0,0,1), N, strength).
import unreal
F = '/Game/Shamble/Vehicles/Soviets/Leaper'
AT = unreal.AssetToolsHelpers.get_asset_tools()
EAL = unreal.EditorAssetLibrary
MEL = unreal.MaterialEditingLibrary
out = {'conn': []}
FACTION = unreal.LinearColor(0.658375, 0.006995, 0.006995, 1.0)   # Astra: sRGB #D41414

if EAL.does_asset_exist(F + '/M_Leaper'):
    m = unreal.load_asset(F + '/M_Leaper')
    out['material'] = 'exists'
else:
    m = AT.create_asset('M_Leaper', F, unreal.Material, unreal.MaterialFactoryNew())
    m.set_editor_property('blend_mode', unreal.BlendMode.BLEND_MASKED)
    m.set_editor_property('used_with_skeletal_mesh', True)
    X = -1400

    def tex(name, asset, st, y):
        e = MEL.create_material_expression(m, unreal.MaterialExpressionTextureSampleParameter2D, X, y)
        e.set_editor_property('parameter_name', name)
        e.set_editor_property('texture', unreal.load_asset(F + '/' + asset))
        e.set_editor_property('sampler_type', st)
        return e

    def sca(name, v, y, cpd=None):
        e = MEL.create_material_expression(m, unreal.MaterialExpressionScalarParameter, X, y)
        e.set_editor_property('parameter_name', name)
        e.set_editor_property('default_value', v)
        if cpd is not None:
            e.set_editor_property('use_custom_primitive_data', True)
            e.set_editor_property('primitive_data_index', cpd)
        return e

    def node(cls, x, y):
        return MEL.create_material_expression(m, cls, x, y)

    def c(a, ao, b, bi):
        out['conn'].append(MEL.connect_material_expressions(a, ao, b, bi))

    bc = tex('BC', 'T_Leaper_BC', unreal.MaterialSamplerType.SAMPLERTYPE_COLOR, -600)
    idm = tex('ID', 'T_Leaper_ID', unreal.MaterialSamplerType.SAMPLERTYPE_MASKS, -300)
    art = tex('ART', 'T_Leaper_ART', unreal.MaterialSamplerType.SAMPLERTYPE_MASKS, 0)
    nrm = tex('N', 'T_Leaper_N', unreal.MaterialSamplerType.SAMPLERTYPE_NORMAL, 300)
    fac = MEL.create_material_expression(m, unreal.MaterialExpressionVectorParameter, X, -900)
    fac.set_editor_property('parameter_name', 'FactionPrimary')
    fac.set_editor_property('default_value', FACTION)
    ns = sca('NormalStrength', 0.44, 600)
    vh = sca('VisionHidden', 0.0, 900, cpd=0)
    one = node(unreal.MaterialExpressionConstant3Vector, -1100, -1000)
    one.set_editor_property('constant', unreal.LinearColor(1, 1, 1, 1))
    # tint: BC * lerp(1, FactionPrimary, ID.R)
    tint = node(unreal.MaterialExpressionLinearInterpolate, -900, -800)
    c(one, '', tint, 'A'); c(fac, '', tint, 'B'); c(idm, 'R', tint, 'Alpha')
    base = node(unreal.MaterialExpressionMultiply, -700, -700)
    c(bc, 'RGB', base, 'A'); c(tint, '', base, 'B')
    out['conn'].append(MEL.connect_material_property(base, '', unreal.MaterialProperty.MP_BASE_COLOR))
    out['conn'].append(MEL.connect_material_property(idm, 'G', unreal.MaterialProperty.MP_ROUGHNESS))
    out['conn'].append(MEL.connect_material_property(idm, 'B', unreal.MaterialProperty.MP_METALLIC))
    out['conn'].append(MEL.connect_material_property(art, 'R', unreal.MaterialProperty.MP_AMBIENT_OCCLUSION))
    # normal at NormalStrength: lerp((0,0,1), N, strength)
    flat = node(unreal.MaterialExpressionConstant3Vector, -1100, 450)
    flat.set_editor_property('constant', unreal.LinearColor(0, 0, 1, 1))
    nl = node(unreal.MaterialExpressionLinearInterpolate, -700, 400)
    c(flat, '', nl, 'A'); c(nrm, 'RGB', nl, 'B'); c(ns, '', nl, 'Alpha')
    out['conn'].append(MEL.connect_material_property(nl, '', unreal.MaterialProperty.MP_NORMAL))
    # the vision fade, as on M_Hornet: opacity mask = DitherTemporalAA(1 - VisionHidden), VisionHidden = Custom Primitive Data 0
    om = node(unreal.MaterialExpressionOneMinus, -1100, 900)
    c(vh, '', om, '')
    fc = node(unreal.MaterialExpressionMaterialFunctionCall, -800, 900)
    fc.set_editor_property('material_function', unreal.load_asset('/Engine/Functions/Engine_MaterialFunctions02/Utility/DitherTemporalAA'))
    c(om, '', fc, 'Alpha Threshold')
    out['conn'].append(MEL.connect_material_property(fc, '', unreal.MaterialProperty.MP_OPACITY_MASK))
    MEL.recompile_material(m)
out['material_props'] = (str(m.get_editor_property('blend_mode')), m.get_editor_property('used_with_skeletal_mesh'), MEL.get_num_material_expressions(m))

if EAL.does_asset_exist(F + '/MI_Leaper_Soviets'):
    mi = unreal.load_asset(F + '/MI_Leaper_Soviets')
else:
    mi = AT.create_asset('MI_Leaper_Soviets', F, unreal.MaterialInstanceConstant, unreal.MaterialInstanceConstantFactoryNew())
MEL.set_material_instance_parent(mi, m)
for n, a in [('BC', 'T_Leaper_BC'), ('ID', 'T_Leaper_ID'), ('ART', 'T_Leaper_ART'), ('N', 'T_Leaper_N')]:
    MEL.set_material_instance_texture_parameter_value(mi, n, unreal.load_asset(F + '/' + a))
MEL.set_material_instance_vector_parameter_value(mi, 'FactionPrimary', FACTION)
MEL.set_material_instance_scalar_parameter_value(mi, 'NormalStrength', 0.44)
MEL.update_material_instance(mi)
skm = unreal.load_asset(F + '/SK_Leaper')
mats = skm.get_editor_property('materials')
mats[0].set_editor_property('material_interface', mi)
skm.set_editor_property('materials', mats)
out['slot'] = [(str(x.get_editor_property('material_slot_name')), x.get_editor_property('material_interface').get_path_name()) for x in skm.get_editor_property('materials')]
out['mi_faction'] = str(MEL.get_material_instance_vector_parameter_value(mi, 'FactionPrimary'))
out['mi_normal_strength'] = MEL.get_material_instance_scalar_parameter_value(mi, 'NormalStrength')
RESULT = out
