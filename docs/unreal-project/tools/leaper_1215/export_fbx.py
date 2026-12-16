# Leaper, Part 1: FBX export from a COPY of Leaper_GAME.blend, Blender 5.2.3 in the background.
# Run (never on Astra's originals; the blend file is never saved):
#   blender.exe --factory-startup --disable-autoexec -b "<Leaper>\FBX\_work\Leaper_GAME.blend" --python export_fbx.py -- "<Leaper>\FBX" Armature
# Writes SK_Leaper_LOD0.fbx ... SK_Leaper_LOD3.fbx (each with the rig) and export_report.json into the output folder.
# The second argument renames the rig object for the export only (see below); leave it out to keep RIG_Leaper.
import bpy, sys, os, json

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0]
report = {'blender': bpy.app.version_string, 'file': bpy.data.filepath, 'exports': [], 'errors': []}

# Astra's settings, as the exporter's Python names (Mesh_and_Unreal.md and the task)
SETTINGS = dict(
    use_selection=True, object_types={'ARMATURE', 'MESH'}, global_scale=1.0, apply_unit_scale=True,
    apply_scale_options='FBX_SCALE_UNITS', use_space_transform=True, axis_forward='Y', axis_up='Z',
    bake_space_transform=False, mesh_smooth_type='FACE', use_tspace=True, use_mesh_modifiers=False,
    use_triangles=False, add_leaf_bones=False, use_armature_deform_only=False, bake_anim=False,
    embed_textures=False, armature_nodetype='NULL', primary_bone_axis='Y', secondary_bone_axis='X')
props = bpy.ops.export_scene.fbx.get_rna_type().properties.keys()
report['unknown_settings'] = [k for k in SETTINGS if k not in props]

sc = bpy.context.scene
report['units'] = {'system': sc.unit_settings.system, 'scale_length': sc.unit_settings.scale_length, 'frame': sc.frame_current}
rig = bpy.data.objects['RIG_Leaper']
# Unreal's FBX reader keeps Blender's armature node as an extra root bone unless that node is named "Armature"
# (FbxAPI.cpp, GetSkeletonNode). So the rig object is renamed here, in memory only: no bone, mesh or weight changes,
# and the blend file is never saved. Its bones are unchanged: root stays the first bone.
if len(argv) > 1 and argv[1]:
    report['armature_renamed'] = '%s -> %s' % (rig.name, argv[1])
    rig.name = argv[1]
report['rig_action'] = rig.animation_data.action.name if rig.animation_data and rig.animation_data.action else None
report['bones'] = len(rig.data.bones)
report['deform_bones'] = sum(1 for b in rig.data.bones if b.use_deform)
rig.data.pose_position = 'REST'   # Armature in Rest Position
LODS = ['SK_Leaper_LOD0', 'SK_Leaper_LOD1', 'SK_Leaper_LOD2', 'SK_Leaper_LOD3']
report['visibility_at_open'] = {n: {'hide_viewport': bpy.data.objects[n].hide_viewport, 'hidden': bpy.data.objects[n].hide_get()} for n in LODS}
vl = bpy.context.view_layer
if bpy.context.object and bpy.context.object.mode != 'OBJECT':
    bpy.ops.object.mode_set(mode='OBJECT')

for name in LODS:
    try:
        # one LOD switched on at a time, the others off (the monitor column and the eye)
        for n in LODS:
            o = bpy.data.objects[n]
            on = (n == name)
            o.hide_viewport = not on
            o.hide_set(not on)
            o.hide_select = False
        rig.hide_viewport = False
        rig.hide_set(False)
        bpy.ops.object.select_all(action='DESELECT')
        rig.select_set(True)
        ob = bpy.data.objects[name]
        ob.select_set(True)
        vl.objects.active = rig
        path = os.path.join(OUT, name + '.fbx')
        res = bpy.ops.export_scene.fbx(filepath=path, **SETTINGS)
        me = ob.data
        report['exports'].append({
            'lod': name, 'result': list(res), 'path': path,
            'bytes': os.path.getsize(path) if os.path.exists(path) else None,
            'selected': sorted(o.name for o in bpy.context.selected_objects),
            'triangles': sum(len(p.vertices) - 2 for p in me.polygons),
            'vertices': len(me.vertices),
            'materials': [s.material.name if s.material else None for s in ob.material_slots],
            'modifiers': [m.type for m in ob.modifiers],
            'parent': ob.parent.name if ob.parent else None,
        })
    except Exception as e:
        report['errors'].append('%s: %s' % (name, e))

with open(os.path.join(OUT, 'export_report.json'), 'w') as f:
    json.dump(report, f, indent=1)
# The blend file is never saved: Blender quits without writing it.
