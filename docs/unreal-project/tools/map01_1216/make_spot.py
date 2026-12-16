# Map 01 blockout: the harvester spot marker and its two enums (run once; build_map01.py places the spots).
#  E_Team (A, B, C)                                  /Game/Shamble/Core                 the three teams of a map
#  E_HarvesterSpotKind (First, Second, Third)        /Game/Shamble/Core/HarvesterSpot
#  MI_HarvesterSpot (the prototype grid, green)      /Game/Shamble/Core/HarvesterSpot
#  BP_HarvesterSpot (Actor: Pad, Label)              /Game/Shamble/Core/HarvesterSpot   Team, Kind, LengthCm, WidthCm, bShowLabel
# Its construction script is in BP_HarvesterSpot.dsl next to this file.
import unreal
T = 'BlueprintToolsets.BlueprintToolset.'
E = 'EditorToolset.UserDefinedEnumToolset.'
eal = unreal.EditorAssetLibrary
at = unreal.AssetToolsHelpers.get_asset_tools()
MEL = unreal.MaterialEditingLibrary
F = '/Game/Shamble/Core/HarvesterSpot'
log = []

async def c(tool, **kw):
    try:
        return await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName') or kw.get('name'), str(e)[:200]))

async def enum(folder, name, entries):
    path = folder + '/' + name
    if not eal.does_asset_exist(path):
        await call_tool(E + 'Create', folderPath=folder, assetName=name)
    en = unreal.load_asset(path)
    have = await call_tool(E + 'GetEnumerators', enum=en)
    n = len(have) if isinstance(have, list) else len(have.get('returnValue', []))
    for i, label in enumerate(entries):
        if i >= n:
            await call_tool(E + 'AddEnumerator', enum=en, displayName=label)
        else:
            await call_tool(E + 'SetDisplayName', enum=en, index=i, displayName=label)
    eal.save_asset(path, only_if_is_dirty=False)
    return en

await enum('/Game/Shamble/Core', 'E_Team', ['A', 'B', 'C'])
await enum(F, 'E_HarvesterSpotKind', ['First', 'Second', 'Third'])

# the pad's material: the template's prototype grid, tinted green like the sketch's spots
mi_path = F + '/MI_HarvesterSpot'
mi = unreal.load_asset(mi_path) if eal.does_asset_exist(mi_path) else at.create_asset('MI_HarvesterSpot', F, unreal.MaterialInstanceConstant, unreal.MaterialInstanceConstantFactoryNew())
MEL.set_material_instance_parent(mi, unreal.load_asset('/Game/Shamble/LevelPrototyping/Materials/M_PrototypeGrid'))
def lin(r, g, b, k=1.0):
    f = lambda v: ((v / 255.0) / 12.92 if v / 255.0 <= 0.04045 else (((v / 255.0) + 0.055) / 1.055) ** 2.4) * k
    return unreal.LinearColor(f(r), f(g), f(b), 1.0)
MEL.set_material_instance_vector_parameter_value(mi, 'SurfaceColor', lin(0, 166, 81))
MEL.set_material_instance_vector_parameter_value(mi, 'GridColor', lin(0, 166, 81, 0.45))
MEL.set_material_instance_vector_parameter_value(mi, 'SubGridColor', lin(0, 166, 81, 0.75))
MEL.update_material_instance(mi)
eal.save_asset(mi_path, only_if_is_dirty=False)

# the Blueprint
bp_path = F + '/BP_HarvesterSpot'
if not eal.does_asset_exist(bp_path):
    await c('Create', folderPath=F, assetName='BP_HarvesterSpot', assetType={'refPath': '/Script/Engine.Actor'})
bp = {'refPath': bp_path + '.BP_HarvesterSpot'}
bpo = unreal.load_asset(bp_path)
sds = unreal.get_engine_subsystem(unreal.SubobjectDataSubsystem)
SDL = unreal.SubobjectDataBlueprintFunctionLibrary
def handles():
    return {str(SDL.get_variable_name(SDL.get_data(h))): h for h in sds.k2_gather_subobject_data_for_blueprint(bpo)}
def add(cls, name, parent_name=None):
    hs = handles()
    if name in hs:
        return hs[name]
    parent = sds.k2_gather_subobject_data_for_blueprint(bpo)[0] if parent_name is None else hs[parent_name]
    h, fail = sds.add_new_subobject(unreal.AddNewSubobjectParams(parent_handle=parent, new_class=cls, blueprint_context=bpo))
    if not fail.is_empty():
        log.append(('add ' + name, str(fail)))
    sds.rename_subobject(h, unreal.Text(name))
    return h
add(unreal.StaticMeshComponent, 'Pad')
add(unreal.TextRenderComponent, 'Label')
comp = {k: SDL.get_object(SDL.get_data(h)) for k, h in handles().items()}
plane = unreal.load_asset('/Game/Shamble/LevelPrototyping/Meshes/SM_Plane')
pad = comp['Pad']
pad.set_editor_property('static_mesh', plane)
pad.set_material(0, mi)
pad.set_collision_profile_name('NoCollision')
pad.set_editor_property('relative_location', unreal.Vector(0, 0, 2.0))
pad.set_editor_property('cast_shadow', False)
lab = comp['Label']
lab.set_editor_property('relative_location', unreal.Vector(0, 0, 5.0))
lab.set_editor_property('relative_rotation', unreal.Rotator(roll=0.0, pitch=90.0, yaw=180.0))
lab.set_editor_property('absolute_rotation', True)  # reads with +X up the screen whatever the spot's yaw, like the sketch
lab.set_editor_property('horizontal_alignment', unreal.HorizTextAligment.EHTA_CENTER)
lab.set_editor_property('vertical_alignment', unreal.VerticalTextAligment.EVRTA_TEXT_CENTER)
lab.set_editor_property('world_size', 400.0)
lab.set_editor_property('text_render_color', unreal.Color(255, 255, 255, 255))
lab.set_editor_property('text', unreal.Text('C1'))
lab.set_collision_profile_name('NoCollision')

def v(n, t, d, tip):
    return (n, t, d, tip)
for n, t, d, tip in [
        v('Team', '/Game/Shamble/Core/E_Team', None, 'The team this spot belongs to: A, B or C.'),
        v('Kind', '/Game/Shamble/Core/HarvesterSpot/E_HarvesterSpotKind', None, 'First = in the base (safe), Second = beside the base exit (risky), Third = on the plateau at the top of a ramp (contested).'),
        v('LengthCm', 'Float', '2480.0', 'Length of the pad along the actor\'s X (its yaw).'),
        v('WidthCm', 'Float', '1220.0', 'Width of the pad across it.'),
        v('bShowLabel', 'Boolean', 'true', 'Show the team and number (A1, C3...) on the pad.')]:
    opts = {'category': 'Harvester spot', 'tooltip': tip}
    if d is not None:
        opts['defaultValue'] = d
    if n in ('Team', 'Kind'):
        await c('AddVariable', blueprint=bp, variableName=n, typeName=t + ' Enum', options=opts)
    else:
        await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options=opts)
    await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)
await c('CompileBlueprint', blueprint=bp)
RESULT = {'log': log, 'plane_bounds': [round(x, 1) for x in plane.get_bounds().box_extent.to_tuple()], 'components': sorted(handles().keys())}
