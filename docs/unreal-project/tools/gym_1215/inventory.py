# Inventory for organizing Lvl_Design_01 ("the Gym"): placeable assets in the project, their import sources and dates,
# Astra's source sets, and what the level / shelf already shows. Read-only.
import unreal, json, os, datetime, glob, collections
OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Gym_1215/'
os.makedirs(OUT, exist_ok=True)
ar = unreal.AssetRegistryHelpers.get_asset_registry()
CONTENT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Content/'
res = {'now': datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}

def ftime(pkg):
    f = CONTENT + pkg[len('/Game/'):] + '.uasset'
    return datetime.datetime.fromtimestamp(os.path.getmtime(f)).strftime('%m-%d %H:%M') if os.path.exists(f) else None

# 1 assets by class under /Game/Shamble
flt = unreal.ARFilter(package_paths=['/Game/Shamble'], recursive_paths=True)
assets = ar.get_assets(flt)
by_class = collections.Counter(str(a.asset_class_path.asset_name) for a in assets)
res['classes'] = dict(by_class.most_common(30))
meshes = [a for a in assets if str(a.asset_class_path.asset_name) == 'StaticMesh']
sk = [a for a in assets if str(a.asset_class_path.asset_name) == 'SkeletalMesh']
bps = [a for a in assets if str(a.asset_class_path.asset_name) == 'Blueprint']
mats = [a for a in assets if str(a.asset_class_path.asset_name) in ('Material', 'MaterialInstanceConstant')]

# 2 static meshes: folder, file time, import source and whether the source file is newer than the import
rows = []
for a in meshes:
    pkg = str(a.package_name)
    m = unreal.load_asset(pkg)
    src = None; src_t = None; rec_t = None; newer = None
    try:
        aid = m.get_editor_property('asset_import_data')
        if aid:
            fs = aid.extract_filenames()
            src = fs[0] if fs else None
            if src and os.path.exists(src):
                src_t = datetime.datetime.fromtimestamp(os.path.getmtime(src))
    except Exception:
        pass
    ft = CONTENT + pkg[len('/Game/'):] + '.uasset'
    at = datetime.datetime.fromtimestamp(os.path.getmtime(ft)) if os.path.exists(ft) else None
    if src_t and at:
        newer = src_t > at
    rows.append({'pkg': pkg, 'folder': pkg.rsplit('/', 1)[0].replace('/Game/Shamble/', ''), 'asset_time': at.strftime('%m-%d %H:%M') if at else None,
                 'src': src.replace('\\', '/').replace('D:/ChetGTP/outputs/', '') if src else None, 'src_time': src_t.strftime('%m-%d %H:%M') if src_t else None, 'src_newer_than_asset': newer})
res['n_meshes'] = len(rows)
res['mesh_folders'] = dict(collections.Counter(r['folder'] for r in rows).most_common())
res['src_newer'] = [r for r in rows if r['src_newer_than_asset']]

# 3 the level: which meshes are placed, and where (by Outliner folder)
w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
placed = collections.defaultdict(set)
folders = collections.Counter()
for act in eas.get_all_level_actors():
    fp = str(act.get_folder_path())
    folders[fp] += 1
    for c in act.get_components_by_class(unreal.StaticMeshComponent):
        smm = c.get_editor_property('static_mesh')
        if smm:
            placed[smm.get_path_name().split('.')[0]].add(fp.split('/')[0] if fp else '(none)')
res['level_folders'] = dict(folders.most_common())
res['meshes_not_in_level'] = sorted(r['pkg'] for r in rows if r['pkg'] not in placed)
res['meshes_in_level_not_on_shelf'] = sorted(p for p, f in placed.items() if 'Shelf' not in f and p.startswith('/Game/Shamble'))
res['blueprints'] = sorted(str(a.package_name) for a in bps)
res['skeletal'] = sorted(str(a.package_name) for a in sk)
res['materials_by_folder'] = dict(collections.Counter(str(a.package_name).rsplit('/', 1)[0].replace('/Game/Shamble/', '') for a in mats).most_common())
dec = []
for a in mats:
    try:
        mm = unreal.load_asset(str(a.package_name))
        base = mm.get_base_material() if hasattr(mm, 'get_base_material') else mm
        if base and str(base.get_editor_property('material_domain')).endswith('DEFERRED_DECAL: 1>') or (base and 'DECAL' in str(base.get_editor_property('material_domain'))):
            dec.append(str(a.package_name))
    except Exception:
        pass
res['decal_materials'] = sorted(dec)

# 4 Astra's sets: FBX files per set and whether a same-named asset exists in the project
names = {str(a.asset_name).lower(): str(a.package_name) for a in assets}
env = 'D:/ChetGTP/outputs/Environment/'
sets = {}
for s in sorted(os.listdir(env)):
    fbx = glob.glob(env + s + '/**/*.fbx', recursive=True)
    if not fbx: continue
    missing = []
    for f in fbx:
        if '_archive' in f.replace('\\', '/') or '/_work' in f.replace('\\', '/'): continue
        n = os.path.splitext(os.path.basename(f))[0].lower()
        if n not in names:
            missing.append(os.path.basename(f))
    sets[s] = {'fbx': len(fbx), 'missing_in_project': len(missing), 'missing_names': missing[:40],
               'newest': datetime.datetime.fromtimestamp(max(os.path.getmtime(f) for f in fbx)).strftime('%m-%d %H:%M')}
res['astra_sets'] = sets
json.dump({'meshes': rows, **res}, open(OUT + 'inventory.json', 'w'), indent=1, default=str)
RESULT = res
