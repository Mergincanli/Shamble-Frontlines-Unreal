# The Gym (Lvl_Design_01), stage A: the museum. Every asset in categorised rows, one sign per category, one label per item
# (name, what it is, size). Existing shelf pieces are moved; missing meshes are added as copies of a shelf piece (stencil kept);
# decals are shown flat on the floor. Labels and signs are editor-only Text Render actors like the old labels.
import unreal, json, math, os
V = unreal.Vector
R = unreal.Rotator
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Gym_1215/'
log = {'moved': [], 'added': [], 'labels': 0, 'signs': 0, 'warn': []}

acts = eas.get_all_level_actors()
shelf = {}
for a in acts:
    if str(a.get_folder_path()) == 'Shelf':
        smc = a.get_component_by_class(unreal.StaticMeshComponent)
        if smc and smc.get_editor_property('static_mesh'):
            shelf[smc.get_editor_property('static_mesh').get_name()] = a
labels = {a.get_actor_label(): a for a in acts if str(a.get_folder_path()) == 'Shelf/Labels'}
T_KIT = shelf['SM_Kit_Wall_Brick']; T_FOL = shelf['SM_Fol_Moss']; T_PROP = shelf['SM_SupplyCrateStack_Merged']
T_LABEL = list(labels.values())[0]

def wrap(s, n=34):
    out, line = [], ''
    for w in s.split():
        if len(line) + len(w) + 1 > n and line:
            out.append(line); line = w
        else:
            line = (line + ' ' + w).strip()
    if line: out.append(line)
    return out

def bounds_of(a):
    o, e = a.get_actor_bounds(False)
    return o.x - e.x, o.x + e.x, o.y - e.y, o.y + e.y, o.z - e.z, o.z + e.z

def make_text(name, text, loc, size, folder):
    t = eas.duplicate_actor(T_LABEL)
    t.set_actor_label(name)
    tr = t.get_component_by_class(unreal.TextRenderComponent)
    tr.set_editor_property('text', text)
    tr.set_editor_property('world_size', size)
    t.set_actor_location(loc, False, False)
    t.set_folder_path(folder)
    return t

def set_label(mesh_name, lines, x, y):
    lab = labels.get('Label_' + mesh_name)
    txt = '\n'.join(lines)
    if lab is None:
        lab = make_text('Label_' + mesh_name, txt, V(x, y, 3.0), 18.0, 'Museum/Labels')
        labels['Label_' + mesh_name] = lab
    else:
        tr = lab.get_component_by_class(unreal.TextRenderComponent)
        tr.set_editor_property('text', txt); tr.set_editor_property('world_size', 18.0)
        lab.set_actor_location(V(x, y, 3.0), False, False)
        lab.set_folder_path('Museum/Labels')
    log['labels'] += 1

def new_piece(template, mesh, label, folder, collision=None, stencil=None):
    a = eas.duplicate_actor(template)
    smc = a.static_mesh_component
    smc.set_editor_property('static_mesh', mesh)
    smc.set_editor_property('override_materials', [])
    if collision: smc.set_collision_profile_name(collision)
    if stencil is not None:
        smc.set_editor_property('render_custom_depth', True); smc.set_editor_property('custom_depth_stencil_value', stencil)
    a.set_actor_scale3d(V(1, 1, 1)); a.set_actor_rotation(R(0, 0, 0), False)
    a.set_actor_label(label); a.set_folder_path(folder)
    log['added'].append(label)
    return a

def kit(n): return '/Game/Shamble/Level-Kit/Structures/Townhouse/Meshes/SM_Kit_' + n
def fol(n): return '/Game/Shamble/Level-Kit/Foliage/Meshes/SM_Fol_' + n
def flo(n): return '/Game/Shamble/Level-Kit/Foliage/UrbanFlora/Meshes/SM_Flora_' + n
def stp(n): return '/Game/Shamble/Level-Kit/Props/StreetProps/Meshes/SM_Street_' + n

D = {}  # mesh short name -> description
for fin, word in (('', 'Brick'), ('_Plaster', 'Plaster')):
    D['Wall_WindowOpen' + fin] = word + ' bay, window with both shutters fixed open. 128 x 160 clear, sill 95.'
    D['Wall_WindowBare' + fin] = word + ' bay, bare window: opening and free hinges. Add loose shutters.'
    D['Wall_WindowClosed' + fin] = word + ' bay, window shut: timber backing, blocks shots and sight.'
    D['Wall_DoorOpen' + fin] = word + ' bay, open doorway 140 x 250, square pillars.'
    D['Wall_DoorOpen_Columns' + fin] = word + ' bay, open doorway 140 x 250, round columns (extra).'
    D['Wall_BalconyBare' + fin] = word + ' balcony bay, bare opening, free hinges. Deck hangs 8 below the origin.'
    D['Wall_BalconyClosed' + fin] = word + ' balcony bay, shut: timber backing, blocks.'
    D['Wall_BalconyOpen' + fin] = word + ' balcony bay, shutters fixed open.'
    D['Wall_CutCorner_BalconyBare' + fin] = 'Cut corner, ' + word.lower() + ', balcony: bare opening.'
    D['Wall_CutCorner_BalconyClosed' + fin] = 'Cut corner, ' + word.lower() + ', balcony: shut.'
    D['Wall_CutCorner_BalconyOpen' + fin] = 'Cut corner, ' + word.lower() + ', balcony: shutters open.'
D.update({
    'Wall_Brick': 'Plain brick bay, no opening. The kit bay is 400 wide, 350 high.',
    'Wall_Window': 'Brick bay with a glazed window (first kit).',
    'Wall_Door': 'Brick bay with a door (first kit).',
    'Wall_CutCorner': 'Cut corner: the 240 cm diagonal at the front left of a house.',
    'Wall_CutCorner_DoorOpen': 'Cut corner with a doorway.',
    'FloorSlab_Cut': 'Floor slab for the cut-corner cell.',
    'Balcony_Railing': 'Iron railing for a balcony deck. Its own collision.',
    'CornerCore': '40 x 40 core where two walls meet. Faces its local +Y and -X.',
    'CornerPillar': 'Corner pillar (first kit).',
    'Pilaster_Ground': 'Pilaster, ground storey. Stands on a bay joint. No collision.',
    'Pilaster_Middle': 'Pilaster, middle storey. No collision.',
    'Pilaster_Top': 'Pilaster, top storey. No collision.',
    'FloorSlab': 'Floor slab, one cell. Top at the storey datum.',
    'Shutter_Window': 'Loose window shutter leaf. Visual only, no collision.',
    'Shutter_Balcony': 'Loose balcony shutter leaf. Visual only, no collision.',
    'Balcony_SlideRailing': 'Part of the sliding balcony Blueprint: railing.',
    'Balcony_SlideTrack': 'Part of the sliding balcony Blueprint: track.',
    'Ruin_HalfHeight': 'Ruined wall at half height.',
    'Ruin_BrokenTop': 'Wall bay with a broken top.',
    'Ruin_Corner': 'Ruined corner.',
    'BrickRubble': 'Pile of brick rubble.',
    'Roof_Straight': 'Mansard roof, straight run.', 'Roof_Dormer': 'Mansard run with a dormer window.',
    'Roof_Outer': 'Mansard outer corner.', 'Roof_OuterDormer': 'Outer corner with a dormer.',
    'Roof_CutCorner': 'Roof over the cut corner.', 'Roof_Inner': 'Mansard inner corner.',
    'Roof_ValleySouth': 'Valley piece, south.', 'Roof_ValleyWest': 'Valley piece, west.',
    'Roof_NarrowEnd': 'Narrow-house roof, end.', 'Roof_NarrowMid': 'Narrow-house roof, middle.',
    'Roof_Flat': 'Flat roof deck.', 'Roof_Chimney': 'Chimney stack.',
    'Moss': 'Moss at a wall foot.', 'Ivy': 'Ivy. Hangs down from its origin.',
    'Moss_Cascade': 'Vined moss, cascade. Hangs from its origin.', 'Moss_Corner': 'Vined moss for a corner.',
    'Moss_Cornice': 'Vined moss along a cornice.', 'Moss_Sill': 'Vined moss under a sill.', 'Moss_Swag': 'Vined moss swag.',
    'SupplyCrateStack_Merged': 'Stack of supply crates (stencil 1, like all props).',
    'AMK9': 'AMK-9 rifle. The soldier spawns his own in Play.',
    'WindowBox': 'Window box. On a window wall add (200, 0, 72), yaw +90.',
    'ClimbingRose_350cm': 'Climbing rose, 350 tall. Root left of a doorway.',
    'CorniceGarland_4m': 'Cornice garland, 4 m. Drops 115, keep doors clear.',
    'HangingBasket': 'Hanging basket on a pier, 250-270 up.',
    'GardenTrellis': 'Wisteria trellis, 180 span. Keep shutters clear.',
    'Pot_RoseTall': 'Tall rose pot. Blocks.', 'Pot_RoseSmall': 'Small rose pot. Blocks.',
    'Pot_HerbStone': 'Stone herb pot. Blocks.', 'Pot_ClusterTrio': 'Three pots, 115 x 83. Blocks.',
    'StonePlanter': 'Stone planter 190 x 78, trailing leaves. Blocks.',
    'ParkHedge_2m': 'Flowering hedge. Repeat every 200.',
    'Tree_Blossom': 'Blossom tree, 460 tall. Stands in the tree grate.',
    'Scatter_Fern': 'Scatter: fern. Foliage mode or PCG.', 'Scatter_Wildflowers': 'Scatter: wildflowers.',
    'Scatter_MossGrassTuft': 'Scatter: moss and grass tuft.', 'Scatter_GroundIvyMat': 'Scatter: ground ivy mat.',
    'Scatter_MossyCobbleCluster': 'Scatter: six mossy setts.', 'Scatter_OvergrownPatchHero': 'Overgrown patch. Place by hand.',
    'Lamp_Gooseneck': 'Gooseneck street lamp. Turn the head to the street.',
    'Lamp_WallBracket': 'Wall lamp. Backplate on a pilaster, +X out. No collision.',
    'Lamp_PlazaDouble': 'Double plaza lamp on octagonal steps.',
    'TramPole': 'Tram pole. The arm reaches 189 along +X.',
    'ParkRailing_4m': 'Park railing panel, 4 m. Runs along +X.', 'ParkRailing_Pillar': 'Railing pillar.',
    'Bollard_Intact': 'Bollard.', 'Bollard_Bent': 'Bent bollard, leans along +X.',
    'Bollard_Chain_150cm': 'Chain between bollards 160 apart. Decoration only.',
    'ParkBench': 'Park bench. The seat faces +Y.', 'PosterKiosk': 'Morris poster kiosk.',
    'TreeGrate_2m': 'Tree grate. Sits 12 into the pavement.', 'UtilityBox': 'Utility box. Door faces +X.',
    'FireHydrant': 'Fire hydrant.',
})

def short(mesh_name):
    for p in ('SM_Kit_', 'SM_Fol_', 'SM_Flora_', 'SM_Street_', 'SM_'):
        if mesh_name.startswith(p):
            return mesh_name[len(p):]
    return mesh_name

# category -> list of entries: ('mesh', path) | ('bp', path) ; per row y (front edge of the pieces)
WALLS = ['Wall_Brick', 'Wall_Window', 'Wall_WindowOpen', 'Wall_WindowOpen_Plaster', 'Wall_WindowBare', 'Wall_WindowBare_Plaster', 'Wall_WindowClosed', 'Wall_WindowClosed_Plaster',
         'Wall_Door', 'Wall_DoorOpen', 'Wall_DoorOpen_Plaster', 'Wall_DoorOpen_Columns', 'Wall_DoorOpen_Columns_Plaster']
BALC = ['Wall_BalconyBare', 'Wall_BalconyBare_Plaster', 'Wall_BalconyClosed', 'Wall_BalconyClosed_Plaster', 'Wall_BalconyOpen', 'Wall_BalconyOpen_Plaster', 'Balcony_Railing']
CUT = ['Wall_CutCorner', 'Wall_CutCorner_DoorOpen', 'Wall_CutCorner_BalconyBare', 'Wall_CutCorner_BalconyBare_Plaster', 'Wall_CutCorner_BalconyClosed', 'Wall_CutCorner_BalconyClosed_Plaster',
       'Wall_CutCorner_BalconyOpen', 'Wall_CutCorner_BalconyOpen_Plaster', 'FloorSlab_Cut']
STRUCT = ['CornerCore', 'CornerPillar', 'Pilaster_Ground', 'Pilaster_Middle', 'Pilaster_Top', 'FloorSlab', 'Shutter_Window', 'Shutter_Balcony', 'Balcony_SlideRailing', 'Balcony_SlideTrack']
RUINS = ['Ruin_HalfHeight', 'Ruin_BrokenTop', 'Ruin_Corner', 'BrickRubble']
ROOF1 = ['Roof_Straight', 'Roof_Dormer', 'Roof_Outer', 'Roof_OuterDormer', 'Roof_CutCorner', 'Roof_Inner']
ROOF2 = ['Roof_ValleySouth', 'Roof_ValleyWest', 'Roof_NarrowEnd', 'Roof_NarrowMid', 'Roof_Flat', 'Roof_Chimney']
FOLK = ['Moss', 'Ivy', 'Moss_Cascade', 'Moss_Corner', 'Moss_Cornice', 'Moss_Sill', 'Moss_Swag']
FLORA = ['WindowBox', 'ClimbingRose_350cm', 'CorniceGarland_4m', 'HangingBasket', 'GardenTrellis', 'Pot_RoseTall', 'Pot_RoseSmall', 'Pot_HerbStone', 'Pot_ClusterTrio', 'StonePlanter', 'ParkHedge_2m', 'Tree_Blossom']
SCAT = ['Scatter_Fern', 'Scatter_Wildflowers', 'Scatter_MossGrassTuft', 'Scatter_GroundIvyMat', 'Scatter_MossyCobbleCluster', 'Scatter_OvergrownPatchHero']
STREET = ['Lamp_Gooseneck', 'Lamp_PlazaDouble', 'Lamp_WallBracket', 'TramPole', 'ParkRailing_4m', 'ParkRailing_Pillar', 'Bollard_Intact', 'Bollard_Bent', 'Bollard_Chain_150cm', 'ParkBench', 'PosterKiosk', 'TreeGrate_2m', 'UtilityBox', 'FireHydrant']
PAINT = ['Leaf_%02d' % i for i in range(1, 17)] + ['MossClump_%02d' % i for i in range(1, 12)]
FLORA_BLOCK = {'Pot_RoseTall', 'Pot_RoseSmall', 'Pot_HerbStone', 'Pot_ClusterTrio', 'StonePlanter', 'Tree_Blossom'}
WALL_PLANTS_YAW90 = {'WindowBox', 'ClimbingRose_350cm', 'CorniceGarland_4m', 'HangingBasket', 'GardenTrellis'}

ROWS = [
    (-1500, [('WALLS: plain, window and door bays (400 x 350)', [('kit', n) for n in WALLS])]),
    (-2600, [('WALLS: straight balconies', [('kit', n) for n in BALC] + [('bp', '/Game/Shamble/Level-Kit/Structures/Townhouse/Sliding/BP_Kit_BalconySliding'), ('bp', '/Game/Shamble/Level-Kit/Structures/Townhouse/Sliding/BP_Kit_BalconySliding_Plaster')]),
             ('WALLS: the cut corner', [('kit', n) for n in CUT])]),
    (-3700, [('STRUCTURE: corners, pilasters, slabs, shutters', [('kit', n) for n in STRUCT]),
             ('RUINS AND RUBBLE', [('kit', n) for n in RUINS[:3]] + [('rubble', 'BrickRubble')]),
             ('PROPS AND WEAPONS', [('crate', 'SupplyCrateStack_Merged'), ('rifle', '/Game/Shamble/Weapons/AMK9/SM_AMK9')])]),
    (-4800, [('ROOFS: edges and corners', [('kit', n) for n in ROOF1]), ('ROOFS: valleys, narrow house, deck', [('kit', n) for n in ROOF2])]),
    (-5900, [('FOLIAGE: kit moss and vines', [('fol', n) for n in FOLK]), ('URBAN FLORA: wall plants, pots, trees (Astra, 15 Dec)', [('flora', n) for n in FLORA]),
             ('URBAN FLORA: scatter for Foliage mode or PCG', [('flora', n) for n in SCAT])]),
    (-6900, [('STREET PROPS (Astra, 14 Dec)', [('street', n) for n in STREET]), ('PAINTED FOLIAGE: Foliage-tool meshes', [('paint', n) for n in PAINT])]),
]
X0 = -7600.0
placed = {}
for row_y, cats in ROWS:
    x = X0
    for cat, items in cats:
        sign = make_text('Sign_' + cat.split(':')[0].replace(' ', '_')[:20] + '_%d' % int(-row_y), cat, V(x, row_y + 420.0, 3.0), 60.0, 'Museum/Signs')
        tr = sign.get_component_by_class(unreal.TextRenderComponent); tr.set_editor_property('horizontal_alignment', unreal.HorizTextAligment.EHTA_LEFT)
        log['signs'] += 1
        for kind, n in items:
            a = None; mesh_name = None
            if kind in ('kit', 'fol', 'crate', 'rubble'):
                mesh_name = {'kit': 'SM_Kit_', 'fol': 'SM_Fol_', 'crate': 'SM_', 'rubble': 'SM_Kit_'}[kind] + n
                a = shelf.get(mesh_name)
                if a is None:
                    path = kit(n) if kind == 'kit' else None
                    m = unreal.load_asset(path) if path else None
                    if m is None:
                        log['warn'].append('missing ' + mesh_name); continue
                    a = new_piece(T_KIT, m, mesh_name, 'Museum/Kit')
                else:
                    a.set_folder_path('Museum/' + {'kit': 'Kit', 'fol': 'Foliage', 'crate': 'Props', 'rubble': 'Kit'}[kind])
                    log['moved'].append(mesh_name)
            elif kind == 'bp':
                cls = unreal.load_asset(n).generated_class()
                a = eas.spawn_actor_from_class(cls, V(x, row_y, 0), R(0, 0, 0))
                mesh_name = n.split('/')[-1]
                a.set_actor_label(mesh_name); a.set_folder_path('Museum/Kit'); log['added'].append(mesh_name)
            else:
                path = {'flora': flo, 'street': stp, 'paint': fol}.get(kind, lambda s: s)(n) if kind != 'rifle' else n
                m = unreal.load_asset(path)
                if m is None:
                    log['warn'].append('missing ' + path); continue
                mesh_name = m.get_name()
                if kind == 'flora':
                    a = new_piece(T_FOL, m, mesh_name, 'Museum/UrbanFlora', collision='BlockAll' if n in FLORA_BLOCK else 'NoCollision', stencil=3)
                elif kind == 'paint':
                    a = new_piece(T_FOL, m, mesh_name, 'Museum/Foliage', collision='NoCollision', stencil=3)
                elif kind == 'street':
                    a = new_piece(T_PROP, m, mesh_name, 'Museum/StreetProps', collision='NoCollision' if n in ('Lamp_WallBracket', 'Bollard_Chain_150cm') else 'BlockAll', stencil=1)
                else:
                    a = new_piece(T_PROP, m, mesh_name, 'Museum/Props', collision='NoCollision', stencil=1)
                if n in WALL_PLANTS_YAW90 or n == 'Lamp_WallBracket':
                    a.set_actor_rotation(R(0, 0, 90), False)
                a.set_actor_location(V(0, 0, 0), False, False)
                b = bounds_of(a)
                a.set_actor_location(V(0, 0, -b[4]), False, False)   # lowest point on the floor
            # place: left edge at x, front edge at row_y
            b = bounds_of(a); l = a.get_actor_location()
            w = b[1] - b[0]
            nx = x + (l.x - b[0]); ny = row_y - (b[3] - l.y)
            a.set_actor_location(V(nx, ny, l.z), False, False)
            b = bounds_of(a)
            size = '%d x %d x %d cm' % (round(b[1] - b[0]), round(b[3] - b[2]), round(b[5] - b[4]))
            desc = D.get(short(mesh_name), D.get(n, ''))
            if kind == 'paint':
                desc = 'Painted foliage ' + ('leaf card' if n.startswith('Leaf') else 'moss clump') + ' (Foliage Types).'
            if kind == 'bp':
                desc = 'Blueprint: straight balcony with sliding shutters. Set the two percentages in Details > Shutters.'
            set_label(mesh_name, [mesh_name, size] if kind == 'paint' else [mesh_name] + wrap(desc) + [size], (b[0] + b[1]) / 2.0, row_y + 140.0)
            placed[mesh_name] = [round(nx), round(ny), round(l.z, 1)]
            x = b[0] + max(w + (90.0 if kind == 'paint' else 250.0), 210.0 if kind == 'paint' else 380.0)
        x += 500.0

# decals: flat on the floor, one row, each with its label
DEC = [('BL1', 80, 52.5, 'Bottom left'), ('BL2', 120, 52.5, 'Bottom left'), ('BL3', 80, 70, 'Bottom left'), ('BR1', 80, 52.5, 'Bottom right'), ('BR2', 120, 52.5, 'Bottom right'), ('BR3', 80, 70, 'Bottom right'),
       ('T1', 80, 70, 'Top corner L'), ('T2', 120, 52.5, 'Top corner R'), ('T3', 80, 52.5, 'Top corner L'), ('S1', 160, 35, 'Plinth'), ('S2', 200, 52.5, 'Plinth'), ('S3', 120, 35, 'Plinth'),
       ('H1', 160, 35, 'Cornice'), ('H2', 200, 52.5, 'Cornice'), ('H3', 120, 35, 'Cornice'), ('I1', 80, 70, 'Free island'), ('I2', 120, 70, 'Free island'), ('I3', 80, 105, 'Free island'),
       ('J1', 160, 105, 'Brick to plaster'), ('J2', 160, 140, 'Brick to plaster'), ('J3', 160, 175, 'Brick to plaster'), ('C1', 80, 70, 'Exposed brick low L'), ('C2', 120, 105, 'Exposed brick low R'),
       ('C3', 80, 87.5, 'Exposed brick high L'), ('E1', 160, 70, 'Exposed brick low'), ('E2', 80, 140, 'Exposed brick L'), ('E3', 80, 105, 'Exposed brick R'), ('M1', 80, 70, 'Exposed brick small'),
       ('M2', 120, 105, 'Exposed brick medium'), ('M3', 160, 140, 'Exposed brick large')]
MARKS = [('01', 42, 104, 'Cornice fracture'), ('02', 32, 64, 'Rising fracture'), ('03', 26, 30, 'Six deep scores'), ('04', 16, 20, 'Three short cuts'), ('05', 20, 22, 'A fan of four'),
         ('06', 18, 16, 'Five fine scores'), ('07', 50, 6, 'Bed scrape'), ('08', 44, 24, 'Scored joint')]
row_y = -7800.0
x = X0
for cat, items, base in (('DECALS: torn plaster, MI_Kit_Quarter_<ID> (flat here; on walls in the Wall Gallery)', DEC, '/Game/Shamble/Level-Kit/Structures/Townhouse/Decals/Instances/MI_Kit_Quarter_'),
                         ('DECALS: brick marks, MI_Kit_Mark_<ID>', MARKS, '/Game/Shamble/Proofs/Brick/Variety/Marks/MI_Kit_Mark_')):
    make_text('Sign_Decals_' + base.split('_')[-2], cat, V(x, row_y + 420.0, 3.0), 60.0, 'Museum/Signs').get_component_by_class(unreal.TextRenderComponent).set_editor_property('horizontal_alignment', unreal.HorizTextAligment.EHTA_LEFT)
    log['signs'] += 1
    for did, wd, ht, what in items:
        mi = unreal.load_asset(base + did)
        if mi is None:
            log['warn'].append('missing decal ' + base + did); continue
        cx = x + wd / 2.0; cy = row_y - ht / 2.0
        d = eas.spawn_actor_from_class(unreal.DecalActor, V(cx, cy, 0.0), R(0, -90, 90))
        dc = d.decal
        dc.set_decal_material(mi)
        dc.set_editor_property('decal_size', V(2.0, wd / 2.0, ht / 2.0))
        dc.set_editor_property('fade_screen_size', 0.0)
        name = mi.get_name()
        d.set_actor_label('Decal_' + name); d.set_folder_path('Museum/Decals')
        set_label(name, [name, what, '%g x %g cm' % (wd, ht)], cx, row_y + 140.0)
        log['added'].append('Decal_' + name)
        x += max(wd, 150.0) + 90.0
    x += 500.0
json.dump({'placed': placed, **log}, open(OUT + 'museum_log.json', 'w'), indent=1)
RESULT = {'moved': len(log['moved']), 'added': len(log['added']), 'labels': log['labels'], 'signs': log['signs'], 'warn': log['warn'][:20]}
