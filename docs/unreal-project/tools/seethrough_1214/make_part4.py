# Part 4: rooms (one box volume each) and inner walls in BP_SeeThrough, plus the smallest test in House B:
# two TriggerBox rooms on the ground floor (West x 0..640, East x 640..1280) and two kit wall pieces as inner walls
# (W1 between the rooms, W2 inside the West room). All test actors in Houses/HouseB_RoomsTest; House B itself unchanged.
import unreal
F = '/Game/Shamble/Core/SeeThrough'
BPP = F + '/BP_SeeThrough'
BP = BPP + '.BP_SeeThrough'
T = 'BlueprintToolsets.BlueprintToolset.'
V = unreal.Vector
log = []
out = {}

async def c(tool, **kw):
    try:
        await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName') or str(kw.get('graph')), str(e)[:200]))

bp = {'refPath': BP}
S = 'See-through'
await c('AddObjectVariable', blueprint=bp, variableName='Rooms', objectClass={'refPath': '/Script/Engine.Actor'}, options={'category': S, 'containerType': 'Array', 'tooltip': 'One box volume per room (e.g. a TriggerBox). The inner walls of the room his feet are in drop when they face the camera; other rooms keep theirs.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='Rooms', bInstanceEditable=True)
await c('AddObjectVariable', blueprint=bp, variableName='InnerWalls', objectClass={'refPath': '/Script/Engine.Actor'}, options={'category': S, 'containerType': 'Array', 'tooltip': 'Inner wall pieces. A wall belongs to every room box it touches.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='InnerWalls', bInstanceEditable=True)
await c('AddVariable', blueprint=bp, variableName='CurRoom', typeName='Integer', options={'category': 'See-through|State'})
for g in ['AddInner', 'FindRoom', 'InnerFaces']:
    await c('AddFunctionGraph', blueprint=bp, graphName=g, flags={'category': S})
await c('SetFunctionFlags', graph={'refPath': BP + ':InnerFaces'}, flags={'bIsPure': True})

src = open('D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1214/seethrough.dsl', encoding='utf-8').read()
try:
    r = await call_tool('BlueprintToolsets.BlueprintDslToolset.Write', assetPath=BPP, dsl=src)
    out['write'] = str(r.get('warnings') if isinstance(r, dict) else r)[:300]
except Exception as e:
    out['write_error'] = str(e)[:2500]
try:
    r = await call_tool(T + 'CompileBlueprint', blueprint=bp)
    out['compile'] = str(r)[:1500]
except Exception as e:
    out['compile_error'] = str(e)[:1500]

# test actors
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
acts = unreal.GameplayStatics.get_all_actors_of_class(w, unreal.Actor)
have = {a.get_actor_label(): a for a in acts}
b011 = [a for a in acts if a.get_actor_label().startswith('B011')][0]
mesh = b011.static_mesh_component.get_editor_property('static_mesh')
mats = b011.static_mesh_component.get_materials()
HB = V(4600, 6200, 1)
FOLDER = 'Houses/HouseB_RoomsTest'

def wall(label, lx, ly, yaw):
    a = have.get(label) or eas.spawn_actor_from_class(unreal.StaticMeshActor, V(HB.x + lx, HB.y + ly, HB.z), unreal.Rotator(0, 0, yaw))
    a.set_actor_label(label)
    a.set_actor_location(V(HB.x + lx, HB.y + ly, HB.z), False, False)
    a.set_actor_rotation(unreal.Rotator(0, 0, yaw), False)
    smc = a.static_mesh_component
    smc.set_editor_property('static_mesh', mesh)
    for i, m in enumerate(mats):
        smc.set_material(i, m)
    a.set_folder_path(FOLDER)
    return a

def room(label, lx0, lx1):
    cx = HB.x + (lx0 + lx1) / 2.0; cy = HB.y - 440.0; cz = HB.z + 175.0
    a = have.get(label) or eas.spawn_actor_from_class(unreal.TriggerBox, V(cx, cy, cz), unreal.Rotator(0, 0, 0))
    a.set_actor_label(label)
    a.set_actor_location(V(cx, cy, cz), False, False)
    a.get_component_by_class(unreal.BoxComponent).set_box_extent(V((lx1 - lx0) / 2.0, 440.0, 175.0))
    a.set_folder_path(FOLDER)
    return a

w1 = wall('TEST_HouseB_InnerWall_01', 640, -640, 90)
w2 = wall('TEST_HouseB_InnerWall_02', 40, -240, 0)
rw = room('TEST_HouseB_Room_West', 0, 640)
re_ = room('TEST_HouseB_Room_East', 640, 1280)
st = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_asset(BPP).generated_class())][0]
st.set_editor_property('Rooms', [rw, re_])
st.set_editor_property('InnerWalls', [w1, w2])
out['placed'] = [(a.get_actor_label(), [round(v) for v in a.get_actor_location().to_tuple()], round(a.get_actor_rotation().yaw), str(a.get_folder_path())) for a in (w1, w2, rw, re_)]
out['w_mats'] = [m.get_name() for m in w1.static_mesh_component.get_materials()]
o, e = rw.get_actor_bounds(True)
out['west_bounds'] = ([round(v) for v in o.to_tuple()], [round(v) for v in e.to_tuple()])
out['st'] = ([a.get_actor_label() for a in st.get_editor_property('Rooms')], [a.get_actor_label() for a in st.get_editor_property('InnerWalls')])
RESULT = {'log': log, **out}
