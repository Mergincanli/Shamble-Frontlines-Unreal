# Part 2 assets: RT_VisionRays (360 x 1 free distance per degree), MPC_Vision, M_PP_VisionShade.
import unreal
FOLDER = '/Game/Shamble/Core/Vision'
AT = unreal.AssetToolsHelpers.get_asset_tools()
EAL = unreal.EditorAssetLibrary
MEL = unreal.MaterialEditingLibrary
out = {}

# 1 the ray texture
rt_path = FOLDER + '/RT_VisionRays'
if not EAL.does_asset_exist(rt_path):
    rt = AT.create_asset('RT_VisionRays', FOLDER, unreal.TextureRenderTarget2D, unreal.TextureRenderTargetFactoryNew())
else:
    rt = unreal.load_asset(rt_path)
rt.set_editor_property('size_x', 360)
rt.set_editor_property('size_y', 1)
rt.set_editor_property('render_target_format', unreal.TextureRenderTargetFormat.RTF_R16F)
rt.set_editor_property('address_x', unreal.TextureAddress.TA_WRAP)
rt.set_editor_property('address_y', unreal.TextureAddress.TA_CLAMP)
rt.set_editor_property('clear_color', unreal.LinearColor(0, 0, 0, 1))
out['rt'] = (rt.get_editor_property('size_x'), rt.get_editor_property('size_y'), str(rt.get_editor_property('render_target_format')))

# 2 the parameter collection
mpc_path = FOLDER + '/MPC_Vision'
if not EAL.does_asset_exist(mpc_path):
    mpc = AT.create_asset('MPC_Vision', FOLDER, unreal.MaterialParameterCollection, unreal.MaterialParameterCollectionFactoryNew())
else:
    mpc = unreal.load_asset(mpc_path)
params = []
for n, d in [('EyeX', 0.0), ('EyeY', 0.0), ('FeetZ', 0.0), ('RangeCm', 10000.0), ('Strength', 0.0), ('ShadeTopCm', 100.0), ('BiasCm', 30.0)]:
    p = unreal.CollectionScalarParameter()
    p.set_editor_property('parameter_name', n)
    p.set_editor_property('default_value', d)
    params.append(p)
mpc.set_editor_property('scalar_parameters', params)
out['mpc'] = [str(p.get_editor_property('parameter_name')) for p in mpc.get_editor_property('scalar_parameters')]

# 3 the post-process material
m_path = FOLDER + '/M_PP_VisionShade'
if not EAL.does_asset_exist(m_path):
    m = AT.create_asset('M_PP_VisionShade', FOLDER, unreal.Material, unreal.MaterialFactoryNew())
    m.set_editor_property('material_domain', unreal.MaterialDomain.MD_POST_PROCESS)
    m.set_editor_property('blendable_location', unreal.BlendableLocation.BL_SCENE_COLOR_AFTER_TONEMAPPING)
    m.set_editor_property('blendable_priority', 10)
    col = MEL.create_material_expression(m, unreal.MaterialExpressionSceneTexture, -900, -200)
    col.set_editor_property('scene_texture_id', unreal.SceneTextureId.PPI_POST_PROCESS_INPUT0)
    sten = MEL.create_material_expression(m, unreal.MaterialExpressionSceneTexture, -900, 0)
    sten.set_editor_property('scene_texture_id', unreal.SceneTextureId.PPI_CUSTOM_STENCIL)
    wp = MEL.create_material_expression(m, unreal.MaterialExpressionWorldPosition, -900, 200)
    tex = MEL.create_material_expression(m, unreal.MaterialExpressionTextureObject, -900, 350)
    tex.set_editor_property('texture', rt)
    tex.set_editor_property('sampler_type', unreal.MaterialSamplerType.SAMPLERTYPE_LINEAR_COLOR)
    cps = {}
    y = 500
    for n in ['EyeX', 'EyeY', 'FeetZ', 'RangeCm', 'Strength', 'ShadeTopCm', 'BiasCm']:
        c = MEL.create_material_expression(m, unreal.MaterialExpressionCollectionParameter, -900, y)
        c.set_editor_property('collection', mpc)
        c.set_editor_property('parameter_name', n)
        cps[n] = c
        y += 80
    cu = MEL.create_material_expression(m, unreal.MaterialExpressionCustom, -400, 0)
    code = '\n'.join([
        '// Vision shade: darken low pixels the soldier cannot see. Flat multiply after tonemapping (no blur).',
        'float2 d = WP.xy - float2(EyeX, EyeY);',
        'float dist = length(d);',
        'float ang = atan2(d.y, d.x) * 57.2957795;',
        'float u = frac(ang / 360.0 + 1.0);',
        'float s = Texture2DSampleLevel(Tex, TexSampler, float2(u, 0.5), 0).r;',
        'float vis = (s > 0.999) ? 1.0 : ((dist <= s * RangeCm + BiasCm) ? 1.0 : 0.0);',
        'float low = (WP.z <= FeetZ + ShadeTopCm) ? 1.0 : 0.0;',
        'float ch = (abs(Stencil - 2.0) < 0.5) ? 1.0 : 0.0;',
        'float k = Strength * (1.0 - vis) * low * (1.0 - ch);',
        'return Color.rgb * (1.0 - k);',
    ])
    cu.set_editor_property('code', code)
    cu.set_editor_property('output_type', unreal.CustomMaterialOutputType.CMOT_FLOAT3)
    names = ['Color', 'Stencil', 'WP', 'Tex', 'EyeX', 'EyeY', 'FeetZ', 'RangeCm', 'Strength', 'ShadeTopCm', 'BiasCm']
    ins = []
    for n in names:
        ci = unreal.CustomInput()
        ci.set_editor_property('input_name', n)
        ins.append(ci)
    cu.set_editor_property('inputs', ins)
    con = []
    con.append(MEL.connect_material_expressions(col, 'Color', cu, 'Color'))
    con.append(MEL.connect_material_expressions(sten, 'Color', cu, 'Stencil'))
    con.append(MEL.connect_material_expressions(wp, '', cu, 'WP'))
    con.append(MEL.connect_material_expressions(tex, '', cu, 'Tex'))
    for n, c in cps.items():
        con.append(MEL.connect_material_expressions(c, '', cu, n))
    con.append(MEL.connect_material_property(cu, '', unreal.MaterialProperty.MP_EMISSIVE_COLOR))
    out['connections'] = con
    MEL.recompile_material(m)
else:
    m = unreal.load_asset(m_path)
out['m'] = (str(m.get_editor_property('material_domain')), str(m.get_editor_property('blendable_location')), MEL.get_num_material_expressions(m))
RESULT = out
