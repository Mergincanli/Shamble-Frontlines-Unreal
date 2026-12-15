# The kit materials go back to opaque one-sided (as they were); the cut lives in MI_Kit_Quarter_SeeThrough
# and MI_Kit_QuarterRoof_SeeThrough (Masked, two-sided, static switch SeeThrough on), which BP_SeeThrough
# puts on the kit meshes only while he is inside a house.
import unreal, time
F = '/Game/Shamble/Core/SeeThrough'
KIT = '/Game/Shamble/Level-Kit/Structures/Townhouse/Materials/'
AT = unreal.AssetToolsHelpers.get_asset_tools()
EAL = unreal.EditorAssetLibrary
MEL = unreal.MaterialEditingLibrary
out = {}

def restore(path):
    m = unreal.load_asset(path)
    info = {}
    lp = MEL.get_material_property_input_node(m, unreal.MaterialProperty.MP_BASE_COLOR)
    info['bc_node'] = lp.get_class().get_name() if lp else None
    if not isinstance(lp, unreal.MaterialExpressionStaticSwitchParameter):
        ins = MEL.get_inputs_for_material_expression(m, lp)
        info['lerp_inputs'] = [i.get_name() if i else None for i in ins]
        a = ins[0]
        a_out = MEL.get_input_node_output_name_for_material_expression(lp, a)
        info['a_out'] = a_out
        sw = MEL.create_material_expression(m, unreal.MaterialExpressionStaticSwitchParameter, -100, 950)
        sw.set_editor_property('parameter_name', 'SeeThrough')
        sw.set_editor_property('default_value', False)
        sw.set_editor_property('desc', 'Off (the kit as it always was). On only in MI_*_SeeThrough, which BP_SeeThrough puts on the kit while he is inside: base colour gets the dark cap on back faces.')
        info['c'] = [MEL.connect_material_expressions(lp, '', sw, 'True'),
                     MEL.connect_material_expressions(a, a_out, sw, 'False'),
                     MEL.connect_material_property(sw, '', unreal.MaterialProperty.MP_BASE_COLOR)]
    m.set_editor_property('blend_mode', unreal.BlendMode.BLEND_OPAQUE)
    m.set_editor_property('two_sided', False)
    t = time.time()
    MEL.recompile_material(m)
    info['recompile_s'] = round(time.time() - t, 2)
    info['blend'] = str(m.get_editor_property('blend_mode')); info['two_sided'] = m.get_editor_property('two_sided')
    return info, m

def make_mi(name, parent):
    p = F + '/' + name
    mi = unreal.load_asset(p) if EAL.does_asset_exist(p) else AT.create_asset(name, F, unreal.MaterialInstanceConstant, unreal.MaterialInstanceConstantFactoryNew())
    MEL.set_material_instance_parent(mi, parent)
    MEL.set_material_instance_static_switch_parameter_value(mi, 'SeeThrough', True)
    bpo = mi.get_editor_property('base_property_overrides')
    bpo.set_editor_property('override_blend_mode', True)
    bpo.set_editor_property('blend_mode', unreal.BlendMode.BLEND_MASKED)
    bpo.set_editor_property('override_two_sided', True)
    bpo.set_editor_property('two_sided', True)
    mi.set_editor_property('base_property_overrides', bpo)
    t = time.time()
    MEL.update_material_instance(mi)
    b2 = mi.get_editor_property('base_property_overrides')
    return {'path': mi.get_path_name(), 'update_s': round(time.time() - t, 2), 'blend': str(mi.get_blend_mode()),
            'ovr': [b2.get_editor_property('override_blend_mode'), str(b2.get_editor_property('blend_mode')), b2.get_editor_property('override_two_sided'), b2.get_editor_property('two_sided')],
            'switch': MEL.get_material_instance_static_switch_parameter_value(mi, 'SeeThrough')}

out['M_Kit_Quarter'], mq = restore(KIT + 'M_Kit_Quarter')
out['M_Kit_QuarterRoof'], mr = restore(KIT + 'M_Kit_QuarterRoof')
out['MI_q'] = make_mi('MI_Kit_Quarter_SeeThrough', mq)
out['MI_r'] = make_mi('MI_Kit_QuarterRoof_SeeThrough', mr)

# how many meshes in the level wear a kit material (the ones that swap while he is inside)
w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
n = 0; n_all = 0
for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.StaticMeshActor):
    n_all += 1
    c = a.static_mesh_component
    if c and any(m in (mq, mr) for m in c.get_materials()):
        n += 1
out['kit_mesh_actors'] = n; out['all_sm_actors'] = n_all
RESULT = out
