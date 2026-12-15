# M_Hornet (lit master, Masked for the vision fade) and MI_Hornet_Empire.
import unreal
F = '/Game/Shamble/Vehicles/Empire/Hornet'
AT = unreal.AssetToolsHelpers.get_asset_tools()
EAL = unreal.EditorAssetLibrary
MEL = unreal.MaterialEditingLibrary
out = {'conn': []}

def lin(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def hexlin(h):
    h = h.lstrip('#')
    return unreal.LinearColor(lin(int(h[0:2], 16)), lin(int(h[2:4], 16)), lin(int(h[4:6], 16)), 1.0)

FACTION = hexlin('#993486')
INK = hexlin('#2B1723')
GLINT = hexlin('#FFF1D6')
out['faction_linear'] = [round(FACTION.r, 5), round(FACTION.g, 5), round(FACTION.b, 5)]

if EAL.does_asset_exist(F + '/M_Hornet'):
    m = unreal.load_asset(F + '/M_Hornet')
else:
    m = AT.create_asset('M_Hornet', F, unreal.Material, unreal.MaterialFactoryNew())
    m.set_editor_property('blend_mode', unreal.BlendMode.BLEND_MASKED)
    m.set_editor_property('used_with_skeletal_mesh', True)
    X = -1400

    def tex(name, asset, st, y):
        e = MEL.create_material_expression(m, unreal.MaterialExpressionTextureSampleParameter2D, X, y)
        e.set_editor_property('parameter_name', name)
        e.set_editor_property('texture', unreal.load_asset(F + '/' + asset))
        e.set_editor_property('sampler_type', st)
        return e

    def vec(name, col, y):
        e = MEL.create_material_expression(m, unreal.MaterialExpressionVectorParameter, X, y)
        e.set_editor_property('parameter_name', name)
        e.set_editor_property('default_value', col)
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

    bc = tex('BC', 'T_Hornet_BC', unreal.MaterialSamplerType.SAMPLERTYPE_COLOR, -600)
    idm = tex('ID', 'T_Hornet_ID', unreal.MaterialSamplerType.SAMPLERTYPE_MASKS, -300)
    art = tex('ART', 'T_Hornet_ART', unreal.MaterialSamplerType.SAMPLERTYPE_MASKS, 0)
    nrm = tex('N', 'T_Hornet_N', unreal.MaterialSamplerType.SAMPLERTYPE_NORMAL, 300)
    fac = vec('FactionPrimary', FACTION, -900)
    ink = vec('InkColor', INK, 600)
    gli = vec('GlintColor', GLINT, 800)
    hs = sca('HalftoneStrength', 1.0, 1000)
    gs = sca('GlintStrength', 1.0, 1100)
    vh = sca('VisionHidden', 0.0, 1300, cpd=0)
    one = node(unreal.MaterialExpressionConstant3Vector, -1100, -1000)
    one.set_editor_property('constant', unreal.LinearColor(1, 1, 1, 1))
    # tint: BC * lerp(1, FactionPrimary, ID.R)
    tint = node(unreal.MaterialExpressionLinearInterpolate, -900, -800)
    c(one, '', tint, 'A'); c(fac, '', tint, 'B'); c(idm, 'R', tint, 'Alpha')
    pig = node(unreal.MaterialExpressionMultiply, -700, -700)
    c(bc, 'RGB', pig, 'A'); c(tint, '', pig, 'B')
    # halftone ink: lerp(pigment, InkColor, ART.G * HalftoneStrength)
    ha = node(unreal.MaterialExpressionMultiply, -700, 200)
    c(art, 'G', ha, 'A'); c(hs, '', ha, 'B')
    inked = node(unreal.MaterialExpressionLinearInterpolate, -500, -500)
    c(pig, '', inked, 'A'); c(ink, '', inked, 'B'); c(ha, '', inked, 'Alpha')
    # glints: lerp(inked, GlintColor, ART.B * GlintStrength)
    ga = node(unreal.MaterialExpressionMultiply, -700, 400)
    c(art, 'B', ga, 'A'); c(gs, '', ga, 'B')
    base = node(unreal.MaterialExpressionLinearInterpolate, -300, -400)
    c(inked, '', base, 'A'); c(gli, '', base, 'B'); c(ga, '', base, 'Alpha')
    out['conn'].append(MEL.connect_material_property(base, '', unreal.MaterialProperty.MP_BASE_COLOR))
    out['conn'].append(MEL.connect_material_property(idm, 'G', unreal.MaterialProperty.MP_ROUGHNESS))
    out['conn'].append(MEL.connect_material_property(idm, 'B', unreal.MaterialProperty.MP_METALLIC))
    out['conn'].append(MEL.connect_material_property(art, 'R', unreal.MaterialProperty.MP_AMBIENT_OCCLUSION))
    out['conn'].append(MEL.connect_material_property(nrm, 'RGB', unreal.MaterialProperty.MP_NORMAL))
    # the vision fade, as on M_TargetDummy: opacity = DitherTemporalAA(1 - VisionHidden), VisionHidden = Custom Primitive Data 0
    om = node(unreal.MaterialExpressionOneMinus, -1100, 1300)
    c(vh, '', om, '')
    fc = node(unreal.MaterialExpressionMaterialFunctionCall, -800, 1300)
    fc.set_editor_property('material_function', unreal.load_asset('/Engine/Functions/Engine_MaterialFunctions02/Utility/DitherTemporalAA'))
    c(om, '', fc, 'Alpha Threshold')
    out['conn'].append(MEL.connect_material_property(fc, '', unreal.MaterialProperty.MP_OPACITY_MASK))
    MEL.recompile_material(m)
out['material'] = (str(m.get_editor_property('blend_mode')), m.get_editor_property('used_with_skeletal_mesh'), MEL.get_num_material_expressions(m))

if EAL.does_asset_exist(F + '/MI_Hornet_Empire'):
    mi = unreal.load_asset(F + '/MI_Hornet_Empire')
else:
    mi = AT.create_asset('MI_Hornet_Empire', F, unreal.MaterialInstanceConstant, unreal.MaterialInstanceConstantFactoryNew())
MEL.set_material_instance_parent(mi, m)
for n, a in [('BC', 'T_Hornet_BC'), ('ID', 'T_Hornet_ID'), ('ART', 'T_Hornet_ART'), ('N', 'T_Hornet_N')]:
    MEL.set_material_instance_texture_parameter_value(mi, n, unreal.load_asset(F + '/' + a))
MEL.set_material_instance_vector_parameter_value(mi, 'FactionPrimary', FACTION)
MEL.set_material_instance_scalar_parameter_value(mi, 'HalftoneStrength', 1.0)
MEL.set_material_instance_scalar_parameter_value(mi, 'GlintStrength', 1.0)
MEL.update_material_instance(mi)
# the mesh's one slot
skm = unreal.load_asset(F + '/SK_Hornet')
mats = skm.get_editor_property('materials')
mats[0].set_editor_property('material_interface', mi)
skm.set_editor_property('materials', mats)
out['slot'] = [(str(x.get_editor_property('material_slot_name')), x.get_editor_property('material_interface').get_path_name()) for x in skm.get_editor_property('materials')]
RESULT = out
