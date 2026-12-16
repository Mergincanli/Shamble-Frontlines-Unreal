# Leaper, Part 1: rename after import, then read bones, bounds, sections, bone positions and triangles.
import unreal, json
F = '/Game/Shamble/Vehicles/Soviets/Leaper'
EAL = unreal.EditorAssetLibrary
out = {}
if EAL.does_asset_exist(F + '/SK_Leaper_LOD0'):
    out['rename_mesh'] = EAL.rename_asset(F + '/SK_Leaper_LOD0', F + '/SK_Leaper')
if EAL.does_asset_exist(F + '/SK_Leaper_LOD0_Skeleton'):
    out['rename_skeleton'] = EAL.rename_asset(F + '/SK_Leaper_LOD0_Skeleton', F + '/SK_Leaper_Skeleton')
out['assets'] = sorted(EAL.list_assets(F, True, False))
skm = unreal.load_asset(F + '/SK_Leaper')
skel = skm.get_editor_property('skeleton')
out['skeleton'] = skel.get_path_name()

# bones in the reference pose, component space (cm)
pose = unreal.AnimPoseExtensions.get_reference_pose(skel)
names = [str(n) for n in unreal.AnimPoseExtensions.get_bone_names(pose)]
out['bone_count'] = len(names)
out['bones'] = names
def pos(b):
    t = unreal.AnimPoseExtensions.get_bone_pose(pose, b, unreal.AnimPoseSpaces.WORLD)
    l = t.translation
    return [round(l.x, 2), round(l.y, 2), round(l.z, 2)]
out['positions'] = {b: pos(b) for b in names}
try:
    out['parents'] = {b: str(skel.get_editor_property('reference_skeleton')) for b in []}
except Exception:
    pass
# roots: bones whose parent is none
try:
    out['root_bone'] = str(unreal.AnimPoseExtensions.get_parent_bone_name(pose, names[0])) if hasattr(unreal.AnimPoseExtensions, 'get_parent_bone_name') else names[0]
except Exception as e:
    out['root_bone'] = 'ERR ' + str(e)[:100]

# bounds
b = skm.get_bounds()
out['bounds_extent_x2'] = [round(b.box_extent.x * 2, 2), round(b.box_extent.y * 2, 2), round(b.box_extent.z * 2, 2)]
out['bounds_origin'] = [round(b.origin.x, 2), round(b.origin.y, 2), round(b.origin.z, 2)]
ib = skm.get_imported_bounds()
out['imported_min_max'] = {'origin': [round(ib.origin.x, 2), round(ib.origin.y, 2), round(ib.origin.z, 2)],
                           'size': [round(ib.box_extent.x * 2, 2), round(ib.box_extent.y * 2, 2), round(ib.box_extent.z * 2, 2)],
                           'min': [round(ib.origin.x - ib.box_extent.x, 2), round(ib.origin.y - ib.box_extent.y, 2), round(ib.origin.z - ib.box_extent.z, 2)],
                           'max': [round(ib.origin.x + ib.box_extent.x, 2), round(ib.origin.y + ib.box_extent.y, 2), round(ib.origin.z + ib.box_extent.z, 2)]}
out['slots'] = [(str(m.get_editor_property('material_slot_name')), m.get_editor_property('material_interface').get_path_name() if m.get_editor_property('material_interface') else None) for m in skm.get_editor_property('materials')]
sme = unreal.get_editor_subsystem(unreal.SkeletalMeshEditorSubsystem)
out['lods'] = sme.get_lod_count(skm) if hasattr(sme, 'get_lod_count') else None
tri = []
for lod in range(out['lods'] or 1):
    try:
        md = skm.get_mesh_description(lod)
        tri.append({'lod': lod, 'triangles': md.get_triangle_count(), 'vertices': md.get_vertex_count(), 'polygon_groups': md.get_polygon_group_count()})
    except Exception as e:
        tri.append({'lod': lod, 'err': str(e)[:150]})
out['lod_mesh'] = tri
try:
    out['num_sections_lod0'] = sme.get_num_sections(skm, 0)
except Exception as e:
    out['num_sections_lod0'] = 'ERR ' + str(e)[:100]
try:
    out['render_verts_lod0'] = sme.get_num_verts(skm, 0)
except Exception as e:
    out['render_verts_lod0'] = 'ERR ' + str(e)[:100]
out['physics_asset'] = str(skm.get_editor_property('physics_asset'))
out['nanite'] = str(skm.get_editor_property('nanite_settings').get_editor_property('enabled')) if hasattr(skm, 'get_editor_property') else None
RESULT = out
