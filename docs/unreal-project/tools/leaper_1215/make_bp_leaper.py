# Leaper, Part 2: BP_Leaper (Pawn): hull box as the root, the mesh (ABP_Leaper), the vision eye; every number in Tuning.
# This is the first step, as run. Two things in it did not take: the vector arrays ('Array of Vector' is not a type
# name; 'Array of Vector Structure' is) and the key defaults (the class had to be compiled first). The final layout
# (the mesh as the root) and every later change are in fix_bp_leaper.py; the graphs are in BP_Leaper.dsl.
import unreal
F = '/Game/Shamble/Vehicles/Soviets/Leaper'
BP = F + '/BP_Leaper.BP_Leaper'
T = 'BlueprintToolsets.BlueprintToolset.'
log = []

async def c(tool, **kw):
    try:
        return await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName'), str(e)[:200]))

if not unreal.EditorAssetLibrary.does_asset_exist(F + '/BP_Leaper'):
    await c('Create', folderPath=F, assetName='BP_Leaper', assetType={'refPath': '/Script/Engine.Pawn'})
bpo = unreal.load_asset(F + '/BP_Leaper')
bp = {'refPath': BP}

# ---------------------------------------------------------------- components
sds = unreal.get_engine_subsystem(unreal.SubobjectDataSubsystem)
SDL = unreal.SubobjectDataBlueprintFunctionLibrary
def handles():
    return {SDL.get_variable_name(SDL.get_data(h)): h for h in sds.k2_gather_subobject_data_for_blueprint(bpo)}
hs = handles()
names = [str(k) for k in hs]
root_h = sds.k2_gather_subobject_data_for_blueprint(bpo)[1] if len(sds.k2_gather_subobject_data_for_blueprint(bpo)) > 1 else None
def add(cls, name, parent_name=None):
    hs = handles()
    if name in [str(k) for k in hs]:
        return [h for k, h in hs.items() if str(k) == name][0]
    all_h = sds.k2_gather_subobject_data_for_blueprint(bpo)
    parent = all_h[1] if parent_name is None else [h for k, h in hs.items() if str(k) == parent_name][0]
    h, fail = sds.add_new_subobject(unreal.AddNewSubobjectParams(parent_handle=parent, new_class=cls, blueprint_context=bpo))
    if not fail.is_empty():
        log.append(('add ' + name, str(fail)))
    sds.rename_subobject(h, unreal.Text(name))
    return h
add(unreal.BoxComponent, 'Hull')
add(unreal.SkeletalMeshComponent, 'Mesh', 'Hull')
add(unreal.SceneComponent, 'VisionEye', 'Hull')
hs = handles()
comp = {str(k): SDL.get_object(SDL.get_data(h)) for k, h in hs.items()}
log.append(('components', sorted(comp.keys())))
hull = comp.get('Hull'); mesh = comp.get('Mesh'); eye = comp.get('VisionEye')
# the hull: 4.9 x 3.0 x 2.4 m box over the body, blocks soldiers, vehicles, sight and shots; not the camera
hull.set_editor_property('box_extent', unreal.Vector(245.0, 150.0, 120.0))
hull.set_collision_profile_name('Custom')
hull.set_collision_enabled(unreal.CollisionEnabled.QUERY_AND_PHYSICS)
hull.set_collision_object_type(unreal.CollisionChannel.ECC_PAWN)
hull.set_collision_response_to_all_channels(unreal.CollisionResponseType.ECR_BLOCK)
hull.set_collision_response_to_channel(unreal.CollisionChannel.ECC_CAMERA, unreal.CollisionResponseType.ECR_IGNORE)
hull.set_editor_property('hidden_in_game', True)
# the mesh: ground pivot 215 cm below the hull's middle; driven by ABP_Leaper; stencil 2 as the Hornet; no collision
mesh.set_editor_property('relative_location', unreal.Vector(0.0, 0.0, -215.0))
mesh.set_skinned_asset_and_update(unreal.load_asset(F + '/SK_Leaper'))
mesh.set_editor_property('animation_mode', unreal.AnimationMode.ANIMATION_BLUEPRINT)
mesh.set_editor_property('anim_class', unreal.load_class(None, F + '/ABP_Leaper.ABP_Leaper_C'))
mesh.set_editor_property('render_custom_depth', True)
mesh.set_editor_property('custom_depth_stencil_value', 2)
mesh.set_collision_profile_name('NoCollision')
mesh.set_editor_property('visibility_based_anim_tick_option', unreal.VisibilityBasedAnimTickOption.ALWAYS_TICK_POSE_AND_REFRESH_BONES)
# the vision eye: the cabin, at the hull's front and top, facing where the hull faces
eye.set_editor_property('relative_location', unreal.Vector(180.0, 0.0, 30.0))
cdo = unreal.get_default_object(unreal.load_class(None, BP + '_C'))
try:
    cdo.set_editor_property('tags', ['Vehicle'])
    cdo.set_editor_property('auto_possess_ai', unreal.AutoPossessAI.DISABLED)
except Exception as e:
    log.append(('cdo', str(e)[:150]))

# ---------------------------------------------------------------- variables: every number in Tuning
tun = [
    ('WalkSpeedCmS', 'Float', '600.0', 'Tuning|Walk', 'Walking speed forward, cm/s (task: 6 m/s).'),
    ('BackSpeedCmS', 'Float', '300.0', 'Tuning|Walk', 'Walking speed backward, cm/s.'),
    ('TurnRateDegS', 'Float', '60.0', 'Tuning|Walk', 'Turning, degrees a second (task: 60).'),
    ('StepTimeS', 'Float', '0.4', 'Tuning|Walk', 'Seconds one diagonal pair is in the air.'),
    ('StepHeightWalkCm', 'Float', '41.0', 'Tuning|Walk', 'Foot lift while walking (Astra: 41 cm).'),
    ('StepHeightTurnCm', 'Float', '30.0', 'Tuning|Walk', 'Foot lift while turning on the spot (Astra: 30 cm).'),
    ('BobCm', 'Float', '6.5', 'Tuning|Walk', 'The hull rises this much in the middle of each step (Astra: 6.5 cm).'),
    ('StepTriggerCm', 'Float', '35.0', 'Tuning|Walk', 'A foot steps when it drifts this far from its spot under the hull.'),
    ('StepTurnTriggerDeg', 'Float', '8.0', 'Tuning|Walk', 'A foot steps when the hull has turned this far since it was planted.'),
    ('StepLead', 'Float', '1.0', 'Tuning|Walk', 'How far ahead a foot lands: its spot under the hull, moved on by this many step times at the current speed.'),
    ('MaxTiltDeg', 'Float', '15.0', 'Tuning|Walk', 'Most hull pitch and roll from the planted feet.'),
    ('MaxStepUpCm', 'Float', '100.0', 'Tuning|Walk', 'Highest ground a foot steps up onto; anything higher stops the Leaper.'),
    ('MaxStepDownCm', 'Float', '150.0', 'Tuning|Walk', 'Deepest drop a foot steps down into; deeper stops it.'),
    ('FootTraceUpCm', 'Float', '160.0', 'Tuning|Walk', 'The ground trace for a foot starts this far above the hull\'s ground.'),
    ('FootTraceDownCm', 'Float', '400.0', 'Tuning|Walk', 'And ends this far below it.'),
    ('HullCenterHeightCm', 'Float', '215.0', 'Tuning|Walk', 'The hull box\'s middle above the ground at rest (the mesh hangs this far below it).'),
    ('EnterRangeCm', 'Float', '450.0', 'Tuning|Seat', 'E gets in when the soldier is this close to the Leaper\'s middle, with no wall between.'),
    ('ExitDistanceCm', 'Float', '520.0', 'Tuning|Seat', 'Where he gets out: this far from the middle, right, left, behind or in front, the first free spot.'),
    ('RiderHeightCm', 'Float', '92.15', 'Tuning|Seat', 'The hidden soldier rides with his middle this high above the ground (as on foot), so the game camera frames the Leaper as it frames him.'),
    ('UpperLegRadiusCm', 'Float', '28.0', 'Tuning|Collision', 'Radius of the shot-blocking capsule on each upper leg.'),
    ('BladeRadiusCm', 'Float', '16.0', 'Tuning|Collision', 'Radius of the shot-blocking capsule on each blade.'),
]
for n, t, d, cat, tip in tun:
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options={'defaultValue': d, 'category': cat, 'tooltip': tip})
    await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)
for n, tip in [('ForwardKey', 'Walk forward (W).'), ('BackKey', 'Walk backward (S).'), ('LeftKey', 'Turn left (A).'), ('RightKey', 'Turn right (D).'), ('EnterKey', 'Get in and out (E).'), ('DebugKey', 'Debug view: foot targets, planted feet, step state (L).')]:
    await c('AddStructVariable', blueprint=bp, variableName=n, structType={'refPath': '/Script/InputCore.Key'}, options={'category': 'Tuning|Keys', 'tooltip': tip})
    await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)
state = [
    ('bDriven', 'Boolean'), ('bEnterKeyWasDown', 'Boolean'), ('bDebugKeyWasDown', 'Boolean'), ('bDebugView', 'Boolean'),
    ('MoveY', 'Float'), ('TurnInput', 'Float'), ('bBlocked', 'Boolean'),
    ('StepPair', 'Integer'), ('LastPair', 'Integer'), ('StepT', 'Float'), ('bStepTurning', 'Boolean'), ('StepsTaken', 'Integer'),
    ('BodyZOut', 'Float'), ('BodyPitchOut', 'Float'), ('BodyRollOut', 'Float'), ('GroundZ', 'Float'),
    ('bPoseOverride', 'Boolean'), ('PoseBodyZ', 'Float'), ('PoseBodyPitch', 'Float'), ('PoseBodyRoll', 'Float'),
]
for n, t in state:
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options={'category': 'Leaper|State'})
for n, tip in [('FootWorld', 'Where each foot is now, in the world: 0 FL, 1 FR, 2 RL, 3 RR.'), ('FootFrom', 'Where a stepping foot lifted.'),
               ('FootTo', 'Where a stepping foot lands.'), ('FootPlantYaw', None), ('FootLocal', 'The foot targets in the mesh\'s space, read by ABP_Leaper.'),
               ('HomeLocal', 'Each foot\'s spot under the hull, in the actor\'s space.'), ('PoseFoot', 'Test only: foot targets in the mesh\'s space while bPoseOverride is on.')]:
    typ = 'Array of Float' if n == 'FootPlantYaw' else 'Array of Vector'
    await c('AddVariable', blueprint=bp, variableName=n, typeName=typ, options={'category': 'Leaper|State', 'tooltip': tip or 'The hull\'s yaw when each foot was planted.'})
await c('AddObjectVariable', blueprint=bp, variableName='Rider', objectClass={'refPath': '/Game/Shamble/Core/BP_ThirdPersonCharacter.BP_ThirdPersonCharacter_C'}, options={'category': 'Leaper|State'})
await c('AddObjectVariable', blueprint=bp, variableName='RiderWeapon', objectClass={'refPath': '/Script/Engine.Actor'}, options={'category': 'Leaper|State'})
await c('AddObjectVariable', blueprint=bp, variableName='LegCapsules', objectClass={'refPath': '/Script/Engine.CapsuleComponent'}, options={'category': 'Leaper|State', 'containerType': 'Array'})
for g in ['ReadKeys', 'CheckEnterKey', 'TryEnter', 'TryExit', 'ExitSpot', 'PlaceRiderOut', 'SetupLegs', 'UpdateWalk', 'GroundAt', 'StartStep', 'UpdateHull', 'DrawDebugView']:
    await c('AddFunctionGraph', blueprint=bp, graphName=g)
# key defaults on the class defaults
cdo = unreal.get_default_object(unreal.load_class(None, BP + '_C'))
for n, k in [('ForwardKey', 'W'), ('BackKey', 'S'), ('LeftKey', 'A'), ('RightKey', 'D'), ('EnterKey', 'E'), ('DebugKey', 'L')]:
    try:
        key = unreal.Key(); key.set_editor_property('key_name', k)
        cdo.set_editor_property(n, key)
    except Exception as e:
        log.append(('key ' + n, str(e)[:120]))
RESULT = log
