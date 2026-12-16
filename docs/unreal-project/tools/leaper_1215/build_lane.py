# Leaper, Part 2: BP_Leaper replaces the Part 1 stand-in at the vehicle spot, and the test lane north of House A.
# The lane runs north (+Y) between two rows of kit walls 10 m apart (inner faces x 700 and 1700), y 3500 to 7900:
# a 15 cm curb, a rubble pile, a 45 cm step, a 1 m ledge with a 20 degree slope down its far side, and a 130 cm block
# that closes the street (higher than the 1 m the Leaper may step up).
import unreal, math
ees = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
log = []
LANE = 'Vehicles/Leaper/Lane'
CUBE = unreal.load_asset('/Engine/BasicShapes/Cube.Cube')
GRID = unreal.load_asset('/Engine/EngineMaterials/WorldGridMaterial.WorldGridMaterial')
by_label = {a.get_actor_label(): a for a in ees.get_all_level_actors()}

# 1 BP_Leaper at the vehicle spot, in place of the Part 1 skeletal mesh actor (same label, place, folder)
old = by_label.get('Leaper_Test')
if old and old.get_class().get_name() == 'SkeletalMeshActor':
    ees.destroy_actor(old)
    log.append('removed the Part 1 SkeletalMeshActor Leaper_Test')
if not any(a.get_actor_label() == 'Leaper_Test' for a in ees.get_all_level_actors()):
    cls = unreal.load_class(None, '/Game/Shamble/Vehicles/Soviets/Leaper/BP_Leaper.BP_Leaper_C')
    lp = ees.spawn_actor_from_class(cls, unreal.Vector(-400, 3000, 0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=90.0))
    lp.set_actor_label('Leaper_Test')
    lp.set_folder_path('Vehicles/Leaper')
    log.append(('spawned BP_Leaper', lp.get_actor_location().to_tuple(), lp.get_actor_rotation().yaw))

# 2 the lane (rebuilt from scratch when run again)
for a in ees.get_all_level_actors():
    if str(a.get_folder_path()) == LANE:
        ees.destroy_actor(a)
proto = by_label['SM_Kit_Wall_Brick']          # the museum's brick wall: mesh, material, stencil 4, collision
def wall(label, x0, y0, yaw):
    a = ees.duplicate_actor(proto, None, unreal.Vector(0, 0, 0))
    a.set_actor_location_and_rotation(unreal.Vector(x0, y0, 0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=yaw), False, True)
    a.set_actor_label(label); a.set_folder_path(LANE)
    return a
for i in range(11):
    y = 3500 + 400 * i
    wall('Lane_Wall_W%02d' % (i + 1), 700, y + 400, -90)     # spans x 660..700, faces the street
    wall('Lane_Wall_E%02d' % (i + 1), 1700, y, 90)           # spans x 1700..1740
def block(label, loc, scale, rot=unreal.Rotator(roll=0.0, pitch=0.0, yaw=0.0)):
    a = ees.spawn_actor_from_object(CUBE, loc, rot)
    a.set_actor_scale3d(scale)
    smc = a.get_component_by_class(unreal.StaticMeshComponent)
    smc.set_material(0, GRID)
    smc.set_collision_profile_name('BlockAll')
    a.set_actor_label(label); a.set_folder_path(LANE)
    return a
block('Lane_Curb_15cm', unreal.Vector(1200, 4415, 7.5), unreal.Vector(10, 0.3, 0.15))
block('Lane_Step_45cm', unreal.Vector(1200, 6000, 22.5), unreal.Vector(10, 4, 0.45))
block('Lane_Ledge_100cm', unreal.Vector(1200, 6900, 50), unreal.Vector(10, 4, 1.0))
# slope: a 400 x 1000 x 60 cm box pitched 20 degrees; its top face runs from the ledge's top edge (y 7100, z 100) to the street (y 7374.7)
ang = math.radians(20.0)
ay, az, by_, bz = 7100.0, 100.0, 7100.0 + 100.0 / math.tan(ang), 0.0
n = (math.sin(ang), math.cos(ang))                              # (y, z) of the top face's normal
cy, cz = (ay + by_) / 2 - n[0] * 30, (az + bz) / 2 - n[1] * 30
block('Lane_Slope_20deg', unreal.Vector(1200, cy, cz), unreal.Vector(4.0, 10.0, 0.6), unreal.Rotator(roll=0.0, pitch=-20.0, yaw=90.0))
block('Lane_Block_130cm', unreal.Vector(1200, 7800, 65), unreal.Vector(10, 2, 1.3))
# rubble: five kit rubble pieces, scaled up to 70 to 95 cm, in y 4900..5300 across the street
rub = by_label['Rubble_Street']
for i, (x, y, yaw, s) in enumerate([(760, 4930, 10, (1.6, 1.8, 1.5)), (1080, 5150, 205, (1.4, 1.6, 1.85)), (1180, 4960, 95, (1.5, 1.5, 1.4)),
                                    (1400, 5180, 300, (1.7, 1.6, 1.7)), (1560, 4950, 160, (1.3, 1.5, 1.6))]):
    a = ees.duplicate_actor(rub, None, unreal.Vector(0, 0, 0))
    a.set_actor_location_and_rotation(unreal.Vector(x, y, 0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=yaw), False, True)
    a.set_actor_scale3d(unreal.Vector(*s))
    a.set_actor_label('Lane_Rubble_%d' % (i + 1)); a.set_folder_path(LANE)
lane = [a for a in ees.get_all_level_actors() if str(a.get_folder_path()) == LANE]
rows = []
for a in lane:
    o, e = a.get_actor_bounds(False)
    rows.append((a.get_actor_label(), [round(o.x - e.x), round(o.x + e.x), round(o.y - e.y), round(o.y + e.y), round(o.z - e.z), round(o.z + e.z)]))
log.append(('lane', len(lane), sorted(rows)))
RESULT = log
