# Reads the open editor level and the asset registry: missing meshes, materials, textures, and redirectors.
# Reads only; changes nothing. exec() this file, then call check(map_package_name).
import unreal

AR = unreal.AssetRegistryHelpers.get_asset_registry()
DEP = unreal.AssetRegistryDependencyOptions(include_soft_package_references=True, include_hard_package_references=True,
                                            include_searchable_names=False, include_soft_management_references=False,
                                            include_hard_management_references=False)
FALLBACK = ('/Engine/EngineMaterials/WorldGridMaterial', '/Engine/EngineMaterials/DefaultMaterial')


def pkg_exists(p):
    p = str(p)
    if p.startswith('/Script/') or p.startswith('/Memory/') or p.startswith('/Temp/'):
        return True
    if AR.get_assets_by_package_name(p, include_only_on_disk_assets=True):
        return True
    if p.startswith('/Game/'):
        base = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_content_dir()) + p[len('/Game/'):]
        return unreal.Paths.file_exists(base + '.uasset') or unreal.Paths.file_exists(base + '.umap')
    return False


def redirectors():
    out = []
    for a in AR.get_assets_by_path('/Game', recursive=True, include_only_on_disk_assets=True):
        if str(a.asset_class_path.asset_name) == 'ObjectRedirector':
            out.append(str(a.package_name))
    return out


def deps_missing(map_pkg):
    # every package the map and its actor files need, followed through /Game, checked to exist on disk
    start = [map_pkg]
    ext = '/Game/__ExternalActors__/' + map_pkg[len('/Game/'):]
    for a in AR.get_assets_by_path(ext, recursive=True, include_only_on_disk_assets=True):
        start.append(str(a.package_name))
    seen, todo, missing = set(), list(start), []
    while todo:
        p = todo.pop()
        if p in seen:
            continue
        seen.add(p)
        for d in AR.get_dependencies(p, DEP) or []:
            d = str(d)
            if d in seen:
                continue
            if not pkg_exists(d):
                missing.append([p, d])
                seen.add(d)
                continue
            if d.startswith('/Game/'):
                todo.append(d)
            else:
                seen.add(d)
    return len(start), len(seen), missing


def actors_check():
    eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
    acts = eas.get_all_level_actors()
    res = {'actors': len(acts), 'mesh_components': 0, 'no_mesh': [], 'no_material': [], 'fallback_material': [],
           'skel_no_mesh': [], 'foliage_instances': 0, 'textrender_no_font': []}
    mats = {}
    for a in acts:
        for c in a.get_components_by_class(unreal.StaticMeshComponent):
            res['mesh_components'] += 1
            if isinstance(c, unreal.InstancedStaticMeshComponent):
                res['foliage_instances'] += c.get_instance_count()
            sm = c.static_mesh
            if sm is None:
                res['no_mesh'].append(a.get_actor_label() + '/' + c.get_name())
                continue
            for i in range(c.get_num_materials()):
                m = c.get_material(i)
                if m is None:
                    res['no_material'].append(a.get_actor_label() + '/' + c.get_name() + '#' + str(i))
                    continue
                pn = m.get_path_name()
                if pn.startswith(FALLBACK):
                    res['fallback_material'].append(a.get_actor_label() + '/' + c.get_name() + '#' + str(i) + ' ' + pn)
                mats[pn] = m
        for c in a.get_components_by_class(unreal.SkeletalMeshComponent):
            if c.get_skeletal_mesh_asset() is None:
                res['skel_no_mesh'].append(a.get_actor_label() + '/' + c.get_name())
        for c in a.get_components_by_class(unreal.TextRenderComponent):
            if c.get_editor_property('font') is None:
                res['textrender_no_font'].append(a.get_actor_label())
    # textures each material really uses, and whether every one of them is a loaded texture
    tex = {}
    bad_tex = []
    for pn, m in mats.items():
        base = m
        while isinstance(base, unreal.MaterialInstance):
            parent = base.get_editor_property('parent')
            if parent is None:
                bad_tex.append(pn + ': instance without parent')
                break
            base = parent
        used = []
        if isinstance(m, unreal.MaterialInstance):
            for tp in m.get_editor_property('texture_parameter_values') or []:
                t = tp.get_editor_property('parameter_value')
                if t is None:
                    bad_tex.append(pn + ': texture parameter ' + str(tp.get_editor_property('parameter_info').get_editor_property('name')) + ' empty')
                else:
                    used.append(t)
        if isinstance(base, unreal.Material):
            try:
                used += list(unreal.MaterialEditingLibrary.get_used_textures(base))
            except Exception as e:
                bad_tex.append(pn + ': ' + str(e)[:80])
        for t in used:
            if t is None:
                bad_tex.append(pn + ': None texture')
            else:
                tex[t.get_path_name()] = t
    res['materials_in_use'] = len(mats)
    res['textures_in_use'] = len(tex)
    res['texture_problems'] = bad_tex
    res['material_list'] = sorted(mats.keys())
    return res


def check(map_pkg):
    out = {'map': map_pkg}
    out.update(actors_check())
    n0, n, miss = deps_missing(map_pkg)
    out['dep_start_packages'] = n0
    out['dep_packages_followed'] = n
    out['dep_missing'] = miss
    out['redirectors_under_Game'] = redirectors()
    return out
