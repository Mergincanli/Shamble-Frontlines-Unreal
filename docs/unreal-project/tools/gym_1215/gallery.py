# The Gym, stage B: the wall gallery (walls together, decals on them, the brick proof walls), the vehicle spot next to the houses,
# and one big sign per zone. Every piece is a copy of a museum piece (stencil and settings kept). Walls face +Y, the default camera's side.
import unreal, json, math
V = unreal.Vector
R = unreal.Rotator   # (roll, pitch, yaw)
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Gym_1215/'
log = {'added': [], 'moved': [], 'warn': []}
acts = eas.get_all_level_actors()
museum = {}
for a in acts:
    if str(a.get_folder_path()).startswith('Museum/'):
        smc = a.get_component_by_class(unreal.StaticMeshComponent)
        if smc and smc.get_editor_property('static_mesh'):
            museum.setdefault(smc.get_editor_property('static_mesh').get_name(), a)
T_LABEL = [a for a in acts if str(a.get_folder_path()) == 'Museum/Labels'][0]

def text(name, s, loc, size, folder, align_left=True):
    t = eas.duplicate_actor(T_LABEL)
    t.set_actor_label(name)
    tr = t.get_component_by_class(unreal.TextRenderComponent)
    tr.set_editor_property('text', s); tr.set_editor_property('world_size', size)
    if align_left: tr.set_editor_property('horizontal_alignment', unreal.HorizTextAligment.EHTA_LEFT)
    t.set_actor_location(loc, False, False)
    t.set_folder_path(folder)
    return t

def piece(mesh_name, x, y, z, yaw, label, folder, collision=None, stencil=None):
    tpl = museum.get(mesh_name)
    if tpl is None:
        log['warn'].append('no museum piece for ' + mesh_name); return None
    a = eas.duplicate_actor(tpl)
    a.set_actor_location(V(x, y, z), False, False); a.set_actor_rotation(R(0, 0, yaw), False); a.set_actor_scale3d(V(1, 1, 1))
    a.set_actor_label(label); a.set_folder_path(folder)
    smc = a.static_mesh_component
    if collision: smc.set_collision_profile_name(collision)
    log['added'].append(label)
    return a

def decal(mi_path, x, y, z, w, h, label, folder, yaw=-90.0):
    mi = unreal.load_asset(mi_path)
    if mi is None:
        log['warn'].append('no decal ' + mi_path); return None
    d = eas.spawn_actor_from_class(unreal.DecalActor, V(x, y, z), R(0, 0, yaw))
    d.decal.set_decal_material(mi)
    d.decal.set_editor_property('decal_size', V(2.0, w / 2.0, h / 2.0))
    d.decal.set_editor_property('fade_screen_size', 0.0)
    d.set_actor_label(label); d.set_folder_path(folder)
    log['added'].append(label)
    return d

def wall_decal(bay_x, bay_y, did, lx_left, lz_bottom, w, h, folder, tag):
    # Astra: centre on the wall skin 0.8 cm behind the outside datum; +X into the wall (yaw -90 on a zero-yaw bay)
    return decal('/Game/Shamble/Level-Kit/Structures/Townhouse/Decals/Instances/MI_Kit_Quarter_' + did, bay_x + lx_left + w / 2.0, bay_y - 0.8, lz_bottom + h / 2.0, w, h, 'Decal_%s_%s' % (tag, did), folder)

W = 'SM_Kit_Wall_'
G = 'Gallery'
# ---------------- row 1, front at y = 2400
Y1 = 2400.0
x0 = -7600.0   # E1 brick front: window, door, window with ground pilasters
f = G + '/E1_BrickFront'
for i, m in enumerate(['WindowOpen', 'DoorOpen', 'WindowOpen']):
    piece(W + m, x0 + 400 * i, Y1, 0.0, 0, 'E1_Bay%d_%s' % (i + 1, m), f)
for j in (1, 2):
    piece('SM_Kit_Pilaster_Ground', x0 + 400 * j, Y1, 0.0, 0, 'E1_Pilaster_%d' % j, f)
text('Sign_E1', 'E1  Brick front: window, door, window.\nPilaster_Ground on each joint (no collision).', V(x0, Y1 + 330, 3.0), 26.0, f)

x0 = -5900.0   # E2 plaster front with torn plaster, brick bay on the left for the J joint
f = G + '/E2_PlasterFront_Decals'
bays = ['Brick', 'WindowClosed_Plaster', 'DoorOpen_Plaster', 'WindowOpen_Plaster']
for i, m in enumerate(bays):
    piece(W + m, x0 + 400 * i, Y1, 0.0, 0, 'E2_Bay%d_%s' % (i + 1, m), f)
for j in (2, 3):
    piece('SM_Kit_Pilaster_Ground', x0 + 400 * j, Y1, 0.0, 0, 'E2_Pilaster_%d' % j, f)
fd = f + '/Decals'
b1, b2, b3 = x0 + 400, x0 + 800, x0 + 1200
decal('/Game/Shamble/Level-Kit/Structures/Townhouse/Decals/Instances/MI_Kit_Quarter_J2', x0 + 400, Y1 - 0.8, 175.0, 160, 140, 'Decal_E2_J2', fd)   # on the brick-to-plaster seam (guide: (400, -0.8, 175))
wall_decal(b1, Y1, 'S1', 40, 35, 160, 35, fd, 'E2')     # plinth remnant, bottom Z 35
wall_decal(b1, Y1, 'I1', 280, 175, 80, 70, fd, 'E2')    # island beside the window
wall_decal(b2, Y1, 'BL2', 0, 35, 120, 52.5, fd, 'E2')   # bottom left of the door bay
wall_decal(b2, Y1, 'T2', 280, 280, 120, 52.5, fd, 'E2')  # top corner right, top at 332.5
wall_decal(b3, Y1, 'H2', 120, 280, 200, 52.5, fd, 'E2')  # strip beneath the cornice, top 332.5
wall_decal(b3, Y1, 'C1', 320, 35, 80, 70, fd, 'E2')     # exposed brick low, left edge on a multiple of 40
text('Sign_E2', 'E2  Plaster front with torn plaster (Decals PLACEMENT.md):\nJ2 on the brick-to-plaster seam, S1 plinth, I1 island,\nBL2 and T2 corners, H2 under the cornice, C1 low brick.', V(x0, Y1 + 330, 3.0), 26.0, f)

x0 = -3900.0   # E3 the cut corner as on House B: CutCorner_DoorOpen, then the front bay, and the side bay behind
f = G + '/E3_CutCorner'
piece(W + 'CutCorner_DoorOpen', x0, Y1, 0.0, 0, 'E3_CutCorner_DoorOpen', f)
piece(W + 'WindowBare_Plaster', x0 + 440, Y1, 0.0, 0, 'E3_Front_WindowBare_Plaster', f)
piece(W + 'WindowOpen_Plaster', x0, Y1 - 840, 0.0, 90, 'E3_Side_WindowOpen_Plaster', f)
piece('SM_Kit_CornerCore', x0 + 840, Y1, 0.0, -90, 'E3_CornerCore', f)
text('Sign_E3', 'E3  The cut corner (House B front left):\nCutCorner_DoorOpen at (0,0), front bay at x 440,\nside bay at (0,-840) yaw 90, CornerCore at x 840.', V(x0, Y1 + 330, 3.0), 26.0, f)

# ---------------- row 2, front at y = 4800
Y2 = 4800.0
x0 = -7600.0   # E5 two storeys: ground door with columns and window, upper balcony and window; pilasters ground and middle
f = G + '/E5_TwoStoreys'
piece(W + 'DoorOpen_Columns', x0, Y2, 0.0, 0, 'E5_GF_DoorOpen_Columns', f)
piece(W + 'WindowBare', x0 + 400, Y2, 0.0, 0, 'E5_GF_WindowBare', f)
piece(W + 'BalconyOpen', x0, Y2, 358.0, 0, 'E5_1F_BalconyOpen', f)
piece(W + 'WindowOpen', x0 + 400, Y2, 350.0, 0, 'E5_1F_WindowOpen', f)
piece('SM_Kit_Pilaster_Ground', x0 + 400, Y2, 0.0, 0, 'E5_Pilaster_Ground', f)
piece('SM_Kit_Pilaster_Middle', x0 + 400, Y2, 350.0, 0, 'E5_Pilaster_Middle', f)
piece('SM_Kit_FloorSlab', x0, Y2 - 40, 330.0, 0, 'E5_Slab_1F_A', f)
piece('SM_Kit_FloorSlab', x0 + 400, Y2 - 40, 330.0, 0, 'E5_Slab_1F_B', f)
text('Sign_E5', 'E5  Two storeys: DoorOpen_Columns and WindowBare below,\nBalconyOpen (deck 8 below its origin) and WindowOpen above,\nPilaster_Ground then _Middle on the joint, FloorSlab at 330.', V(x0, Y2 + 330, 3.0), 26.0, f)

x0 = -6000.0   # E6 brick variety: the three proof walls (moved here), then a clean bay with marks
f = G + '/E6_BrickVariety'
proof = [a for a in acts if str(a.get_folder_path()) == 'Proof_Brick']
for a in proof:
    l = a.get_actor_location()
    nx = x0 + (l.x - (-3200.0)); ny = Y2 + (l.y - 3307.0)
    a.set_actor_location(V(nx, ny, l.z), False, False); a.set_folder_path(f)
    log['moved'].append((a.get_actor_label(), [round(l.x), round(l.y)], [round(nx), round(ny)]))
mx = x0 + 1800.0
clean = piece('SM_Kit_Wall_Brick', mx, Y2, 0.0, 0, 'E6_Bay4_Clean_with_Marks', f)
mi_clean = unreal.load_asset('/Game/Shamble/Proofs/Brick/Variety/Marks/MI_Kit_Quarter_Clean')
if clean and mi_clean:
    clean.static_mesh_component.set_material(0, mi_clean)
elif not mi_clean:
    log['warn'].append('MI_Kit_Quarter_Clean not found')
MK = '/Game/Shamble/Proofs/Brick/Variety/Marks/MI_Kit_Mark_'
decal(MK + '01', mx + 120, Y2 - 0.8, 332.5 - 52.0, 42, 104, 'Decal_E6_Mark01', f + '/Decals')      # cornice fracture, hanging from the cornice
decal(MK + '02', mx + 300, Y2 - 0.8, 35 + 32.0, 32, 64, 'Decal_E6_Mark02', f + '/Decals')          # rising fracture from the plinth
decal(MK + '07', mx + 220, Y2 - 0.8, 35 + 17.5 * 8, 50, 6, 'Decal_E6_Mark07', f + '/Decals')       # bed scrape on a mortar bed (course 8)
decal(MK + '04', mx + 60, Y2 - 0.8, 35 + 17.5 * 5 + 10, 16, 20, 'Decal_E6_Mark04', f + '/Decals')   # three short cuts
text('Sign_E6', 'E6  Brick variety (BRICK_PROOF.md): Brick_A_Current, Brick_B_Geometry,\nBrick_C_Normal (the proof walls, moved here), then a bay in\nMI_Kit_Quarter_Clean with marks 01 (cornice), 02 (plinth), 07 (bed), 04.', V(x0, Y2 + 330, 3.0), 26.0, f)

# ---------------- row 3, front at y = 7000
Y3 = 7000.0
x0 = -7600.0   # E4 ruins
f = G + '/E4_Ruins'
piece('SM_Kit_Ruin_BrokenTop', x0, Y3, 0.0, 0, 'E4_Ruin_BrokenTop', f)
piece('SM_Kit_Ruin_HalfHeight', x0 + 400, Y3, 0.0, 0, 'E4_Ruin_HalfHeight', f)
piece('SM_Kit_Ruin_Corner', x0 + 800, Y3, 0.0, 0, 'E4_Ruin_Corner', f)
piece('SM_Kit_BrickRubble', x0 + 300, Y3 + 120, 0.0, 0, 'E4_BrickRubble', f)
text('Sign_E4', 'E4  Ruins: Ruin_BrokenTop, Ruin_HalfHeight, Ruin_Corner, BrickRubble.', V(x0, Y3 + 400, 3.0), 26.0, f)

x0 = -5600.0   # E7 a dressed street front: urban flora and street furniture on Astra's offsets
f = G + '/E7_DressedFront'
for i, m in enumerate(['WindowOpen_Plaster', 'DoorOpen_Plaster', 'WindowOpen_Plaster']):
    piece(W + m, x0 + 400 * i, Y3, 0.0, 0, 'E7_Bay%d_%s' % (i + 1, m), f)
for j in (1, 2):
    piece('SM_Kit_Pilaster_Ground', x0 + 400 * j, Y3, 0.0, 0, 'E7_Pilaster_%d' % j, f)
FL, ST = 'SM_Flora_', 'SM_Street_'
for i in (0, 2):   # window boxes: wall + (200, 0, 72), yaw +90
    piece(FL + 'WindowBox', x0 + 400 * i + 200, Y3, 72.0, 90, 'E7_WindowBox_%d' % (i + 1), f)
piece(FL + 'ClimbingRose_350cm', x0 + 400 + 44, Y3 + 23.5, 0.0, 90, 'E7_ClimbingRose', f)          # door bay + (44, 23.5, 0), yaw +90
piece(ST + 'Lamp_WallBracket', x0 + 400, Y3 + 16.9, 277.0, 90, 'E7_WallLamp', f)                   # on the pilaster face, 277 up, yaw +90
piece(FL + 'HangingBasket', x0 + 800, Y3 + 16.9, 260.0, 90, 'E7_HangingBasket', f)                # backplate on the other pier, 260 up
piece(FL + 'CorniceGarland_4m', x0 + 800, Y3, 330.0, 90, 'E7_CorniceGarland', f)                   # upper-left pivot on the band, runs along local -Y
# pavement in front (toward +Y)
piece(ST + 'ParkBench', x0 + 200, Y3 + 260, 0.0, 0, 'E7_Bench', f)
piece(ST + 'Bollard_Intact', x0 + 1300, Y3 + 300, 0.0, 0, 'E7_Bollard_1', f)
piece(ST + 'Bollard_Intact', x0 + 1460, Y3 + 300, 0.0, 0, 'E7_Bollard_2', f)
piece(ST + 'Bollard_Chain_150cm', x0 + 1305, Y3 + 300, 70.0, 0, 'E7_Chain', f)                     # left link at (5, 0, 70)
piece(ST + 'TreeGrate_2m', x0 + 1900, Y3 + 300, -12.0, 0, 'E7_TreeGrate', f)                       # bottom at Z -12
piece(FL + 'Tree_Blossom', x0 + 1900, Y3 + 300, 0.0, 0, 'E7_Tree_Blossom', f)                       # same XY as the grate
piece(ST + 'Lamp_Gooseneck', x0 + 1000, Y3 + 420, 0.0, 90, 'E7_Lamp_Gooseneck', f)
piece(ST + 'FireHydrant', x0 + 700, Y3 + 330, 0.0, 0, 'E7_Hydrant', f)
piece(FL + 'StonePlanter', x0 + 2500, Y3 + 200, 0.0, 0, 'E7_StonePlanter', f)
piece(FL + 'Pot_ClusterTrio', x0 + 1100, Y3 + 110, 0.0, 0, 'E7_Pots', f)
piece(FL + 'Scatter_OvergrownPatchHero', x0 + 2300, Y3 + 520, 0.0, 30, 'E7_OvergrownPatch', f)
text('Sign_E7', 'E7  Dressed street front (UrbanFlora and StreetProps PLACEMENT.md): window boxes at wall + (200, 0, 72) yaw 90,\nclimbing rose at the door (44, 23.5, 0), wall lamp on a pilaster at 277, hanging basket 260, cornice garland,\nbench, bollards with chain 160 apart, gooseneck lamp, hydrant, blossom tree in its grate, planter, pots, overgrown patch.', V(x0, Y3 + 780, 3.0), 26.0, f)

# ---------------- the vehicle spot next to the houses: the whole Hornet group, same layout, moved by (+2300, +5000)
DX, DY = 2300.0, 5000.0
for a in acts:
    if str(a.get_folder_path()) == 'Targets/Hornet':
        l = a.get_actor_location()
        a.set_actor_location(V(l.x + DX, l.y + DY, l.z), False, False)
        a.set_folder_path('Vehicles/Hornet')
        log['moved'].append((a.get_actor_label(), [round(l.x), round(l.y)], [round(l.x + DX), round(l.y + DY)]))

# ---------------- zone signs
Z = 'Signs'
text('Sign_Zone_Museum', 'MUSEUM: every asset, one row per category, a label in front of each (editor only)', V(-7600, -800, 3.0), 110.0, Z)
text('Sign_Zone_Gallery', 'WALL GALLERY: walls together, decals on walls, brick variety, a dressed street front', V(-7600, 1500, 3.0), 110.0, Z)
text('Sign_Zone_Vehicles', 'VEHICLES: the Hornet test (HORNET.md)', V(-2500, 2250, 3.0), 110.0, Z)
text('Sign_Zone_Houses', 'CAMERA TEST HOUSES: House A and House B (see-through test in B)', V(500, 2000, 3.0), 110.0, Z)
text('Sign_Zone_Range', 'WEAPON RANGE: Target_Near_8m, Target_Far_15m', V(500, 900, 3.0), 70.0, Z)
text('Sign_Zone_Example', 'EXAMPLE TOWNHOUSE (from Lvl_ThirdPerson)', V(4100, 700, 3.0), 70.0, Z)
json.dump(log, open(OUT + 'gallery_log.json', 'w'), indent=1)
RESULT = {'added': len(log['added']), 'moved': log['moved'], 'warn': log['warn']}
