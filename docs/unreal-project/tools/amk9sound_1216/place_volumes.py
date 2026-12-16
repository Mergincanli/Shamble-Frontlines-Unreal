# AMK-9 sound: two Audio Volumes tagged Indoor in Lvl_Design_01, over House A and House B (their walls' outer faces),
# with RE_SmallRoom. A spawned Audio Volume has a 200 cm cube brush; the actor's scale makes it the house's box.
import unreal
ees = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
RE = unreal.load_asset('/Game/Shamble/Audio/Mix/RE_SmallRoom')
BOXES = {  # label: (x min, x max, y min, y max, z min, z max) in cm
    'AV_Indoor_HouseA': (578, 1902, 2698, 3222, 0, 701),     # two storeys; the roof above 701 is outside
    'AV_Indoor_HouseB': (4578, 5902, 5298, 6222, 0, 1051),   # three storeys; the roof deck above 1051 is outside
}
log = []
for a in ees.get_all_level_actors():
    if a.get_actor_label() in BOXES:
        ees.destroy_actor(a)
for label, (x0, x1, y0, y1, z0, z1) in BOXES.items():
    c = unreal.Vector((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
    v = ees.spawn_actor_from_class(unreal.AudioVolume, c, unreal.Rotator(roll=0.0, pitch=0.0, yaw=0.0))
    v.set_actor_scale3d(unreal.Vector((x1 - x0) / 200.0, (y1 - y0) / 200.0, (z1 - z0) / 200.0))
    s = v.get_editor_property('settings')
    s.set_editor_property('apply_reverb', True)
    s.set_editor_property('reverb_effect', RE)
    s.set_editor_property('volume', 0.5)
    s.set_editor_property('fade_time', 0.3)
    v.set_editor_property('settings', s)
    v.tags = ['Indoor']
    v.set_actor_label(label)
    v.set_folder_path('Houses/Audio')
    o, e = v.get_actor_bounds(False)
    log.append((label, [round(o.x - e.x), round(o.x + e.x), round(o.y - e.y), round(o.y + e.y), round(o.z - e.z), round(o.z + e.z)], [str(t) for t in v.tags]))
RESULT = log
