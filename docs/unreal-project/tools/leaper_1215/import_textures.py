# Leaper, Part 1: T_Leaper_BC, _ID, _ART and _N from Astra's PNGs (4096), set up as the Hornet's but kept at 4096.
# Soviets_Albedo and ORM are left out (the team-colour path is BC + ID + ART + N).
import unreal
SRC = 'D:/ChetGTP/outputs/Vehicles/The Soviets/Leaper/Textures/'
F = '/Game/Shamble/Vehicles/Soviets/Leaper'
AT = unreal.AssetToolsHelpers.get_asset_tools()
out = {}
SPEC = {
    'T_Leaper_BC':  dict(srgb=True,  comp=unreal.TextureCompressionSettings.TC_DEFAULT,   flip=False),
    'T_Leaper_ID':  dict(srgb=False, comp=unreal.TextureCompressionSettings.TC_MASKS,     flip=False),
    'T_Leaper_ART': dict(srgb=False, comp=unreal.TextureCompressionSettings.TC_MASKS,     flip=False),
    'T_Leaper_N':   dict(srgb=False, comp=unreal.TextureCompressionSettings.TC_NORMALMAP, flip=True),   # Blender +Y: green flipped once
}
tasks = []
for name in SPEC:
    t = unreal.AssetImportTask()
    t.set_editor_property('filename', SRC + name + '.png')
    t.set_editor_property('destination_path', F)
    t.set_editor_property('destination_name', name)
    t.set_editor_property('automated', True)
    t.set_editor_property('replace_existing', True)
    t.set_editor_property('save', False)
    tasks.append(t)
AT.import_asset_tasks(tasks)
for name, s in SPEC.items():
    tex = unreal.load_asset(F + '/' + name)
    if tex is None:
        out[name] = 'not imported'
        continue
    tex.set_editor_property('srgb', s['srgb'])
    tex.set_editor_property('compression_settings', s['comp'])
    tex.set_editor_property('flip_green_channel', s['flip'])
    tex.set_editor_property('lod_group', unreal.TextureGroup.TEXTUREGROUP_WORLD)
    tex.set_editor_property('max_texture_size', 4096)
    out[name] = {'size': [tex.blueprint_get_size_x(), tex.blueprint_get_size_y()], 'srgb': tex.get_editor_property('srgb'),
                 'compression': str(tex.get_editor_property('compression_settings')), 'flip_green': tex.get_editor_property('flip_green_channel'),
                 'max_size': tex.get_editor_property('max_texture_size'), 'mips': str(tex.get_editor_property('mip_gen_settings'))}
RESULT = out
