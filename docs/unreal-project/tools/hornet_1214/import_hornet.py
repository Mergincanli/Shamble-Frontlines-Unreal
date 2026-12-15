# Imports SK_Hornet_LOD0.fbx as a skeletal mesh (Interchange), then LOD1-3 as custom levels.
import unreal, os
SRC = 'D:/ChetGTP/outputs/Vehicles/The Empire/Hornet/FBX/'
FOLDER = '/Game/Shamble/Vehicles/Empire/Hornet'
EAL = unreal.EditorAssetLibrary
out = {'set': [], 'errors': []}

def setp(obj, name, value):
    try:
        obj.set_editor_property(name, value)
        out['set'].append(name)
    except Exception as e:
        out['errors'].append('%s: %s' % (name, str(e)[:150]))

before = set(EAL.list_assets(FOLDER, True, False)) if EAL.does_directory_exist(FOLDER) else set()
p = unreal.InterchangeGenericAssetsPipeline()
cm = p.get_editor_property('common_meshes_properties')
setp(cm, 'force_all_mesh_as_type', unreal.InterchangeForceMeshType.IFMT_SKELETAL_MESH)
setp(cm, 'recompute_normals', False)
setp(cm, 'recompute_tangents', False)
setp(cm, 'import_lods', True)
setp(cm, 'bake_meshes', True)
cs = p.get_editor_property('common_skeletal_meshes_and_animations_properties')
setp(cs, 'import_only_animations', False)
setp(cs, 'skeleton', None)
setp(cs, 'import_meshes_in_bone_hierarchy', True)
setp(cs, 'use_t0_as_ref_pose', False)
mp = p.get_editor_property('mesh_pipeline')
setp(mp, 'import_static_meshes', False)
setp(mp, 'import_skeletal_meshes', True)
setp(mp, 'create_physics_asset', False)
setp(mp, 'import_morph_targets', False)
setp(mp, 'build_nanite', False)
setp(mp, 'auto_compute_lod_screen_sizes', False)
ap = p.get_editor_property('animation_pipeline')
setp(ap, 'import_animations', False)
matp = p.get_editor_property('material_pipeline')
setp(matp, 'import_materials', False)
setp(matp.get_editor_property('texture_pipeline'), 'import_textures', False)
setp(p, 'import_offset_uniform_scale', 1.0)

params = unreal.ImportAssetParameters()
params.set_editor_property('is_automated', True)
params.set_editor_property('override_pipelines', [unreal.SoftObjectPath(p.get_path_name())])
im = unreal.InterchangeManager.get_interchange_manager_scripted()
src = unreal.InterchangeManager.create_source_data(SRC + 'SK_Hornet_LOD0.fbx')
out['import_ok'] = im.import_asset(FOLDER, src, params)
while im.is_interchange_active():
    await asyncio.sleep(0.2)
after = set(EAL.list_assets(FOLDER, True, False))
out['new_assets'] = sorted(after - before)
RESULT = out
