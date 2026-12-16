# Leaper, Part 2: the steps run after make_bp_leaper.py, in order, as one script (15-16 December 2026).
# They take BP_Leaper and ABP_Leaper to their final state: the mesh as the root (the actor is the ground under the
# Leaper's middle, where the root bone is), the hull box under it (moved onto the body bone at Begin Play), the
# cabin eye, the variables that were added or changed, the graphs (BP_Leaper.dsl, ABP_Leaper.dsl) and the defaults.
# Run with top-level await (the editor's Python tool), with call_tool available.
import unreal
F = '/Game/Shamble/Vehicles/Soviets/Leaper'
BP = F + '/BP_Leaper.BP_Leaper'
ABP = F + '/ABP_Leaper.ABP_Leaper'
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/leaper_1215/'
T = 'BlueprintToolsets.BlueprintToolset.'
log = []
async def c(tool, **kw):
    try:
        return await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName'), str(e)[:200]))
bp = {'refPath': BP}

# 1 components: the mesh is the root; Hull (box) under it at the body's rest height; VisionEye (the cabin) under Hull
bpo = unreal.load_asset(F + '/BP_Leaper')
sds = unreal.get_engine_subsystem(unreal.SubobjectDataSubsystem)
SDL = unreal.SubobjectDataBlueprintFunctionLibrary
def handles():
    return {str(SDL.get_variable_name(SDL.get_data(h))): h for h in sds.k2_gather_subobject_data_for_blueprint(bpo)}
hs = handles()
ctx = sds.k2_gather_subobject_data_for_blueprint(bpo)[0]
sds.make_new_scene_root(ctx, hs['Mesh'], bpo)
hs = handles()
def parent_of(name):
    return str(SDL.get_variable_name(SDL.get_data(SDL.get_parent_handle(SDL.get_data(hs[name])))))
if parent_of('Hull') != 'Mesh':
    sds.reparent_subobject(unreal.ReparentSubobjectParams(new_parent_handle=hs['Mesh'], blueprint_context=bpo), hs['Hull'])
if parent_of('VisionEye') != 'Hull':
    sds.reparent_subobject(unreal.ReparentSubobjectParams(new_parent_handle=hs['Hull'], blueprint_context=bpo), hs['VisionEye'])
hs = handles()
comp = {k: SDL.get_object(SDL.get_data(h)) for k, h in hs.items()}
comp['Mesh'].set_editor_property('relative_location', unreal.Vector(0, 0, 0))
comp['Hull'].set_editor_property('relative_location', unreal.Vector(0, 0, 215))      # at rest; Begin Play puts it on the body bone
comp['VisionEye'].set_editor_property('relative_location', unreal.Vector(220, 0, 25))

# 2 variables added or changed after the first script
for n, tip in [('FootWorld', 'Where each foot is now, in the world: 0 FL, 1 FR, 2 RL, 3 RR.'), ('FootFrom', 'Where a stepping foot lifted.'),
               ('FootTo', 'Where a stepping foot lands.'), ('FootLocal', "The foot targets in the mesh's space, read by ABP_Leaper."),
               ('HomeLocal', "Each foot's spot under the hull, in the actor's space."), ('PoseFoot', 'Test only: the four foot targets (FL, FR, RL, RR) in the mesh\'s space while bPoseOverride is on.')]:
    await c('AddVariable', blueprint=bp, variableName=n, typeName='Array of Vector Structure', options={'category': 'Leaper|State', 'tooltip': tip})
await c('RemoveVariable', blueprint=bp, variableName='HullCenterHeightCm')
for n, d, cat, tip in [
        ('ProbeStepCm', '100.0', 'Tuning|Walk', 'The ground ahead of the leading feet is checked every this many cm (a down line for the floor, a line between for walls).'),
        ('ProbeMarginCm', '60.0', 'Tuning|Walk', 'Free ground the leading feet keep in front of where they land; the hull front stops about this far, less 41 cm, from anything too high.'),
        ('HullBoxLiftCm', '72.0', 'Tuning|Collision', 'The hull box hangs on the body bone with its middle this far above the bone.'),
        ('AccelCmS2', '1200.0', 'Tuning|Walk', 'How fast the walking speed changes, cm/s each second (0 to 6 m/s in half a second). A sudden start drags the planted feet out of reach.'),
        ('TurnAccelDegS2', '240.0', 'Tuning|Walk', 'How fast the turning rate changes, degrees a second each second (0 to 60 in a quarter second).')]:
    await c('AddVariable', blueprint=bp, variableName=n, typeName='Float', options={'defaultValue': d, 'category': cat, 'tooltip': tip})
    await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)
for n, t, cat, tip in [
        ('SpeedNow', 'Float', 'Leaper|State', 'The walking speed this frame, cm/s (+ forward).'),
        ('TurnNow', 'Float', 'Leaper|State', 'The turning rate this frame, degrees a second (+ right).'),
        ('MaxSlideCm', 'Float', 'Leaper|Test', 'Test: the largest distance a planted foot has been from its spot since bMeasureSlide was switched on.'),
        ('bMeasureSlide', 'Boolean', 'Leaper|Test', 'Test: measure MaxSlideCm every frame.'),
        ('bExternalInput', 'Boolean', 'Leaper|Test', 'Tests now, an AI driver later: MoveY and TurnInput are set from outside instead of read from the keys.'),
        ('TurretYawDeg', 'Float', 'Leaper|State', 'Set from outside (the gunner, Part 3): the turret turn, degrees (+ right).'),
        ('GunPitchDeg', 'Float', 'Leaper|State', 'Set from outside (the gunner, Part 3): the gun nod, degrees (+ up).')]:
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options={'category': cat, 'tooltip': tip})
for n in ['bPoseOverride', 'PoseFoot', 'PoseBodyZ', 'PoseBodyPitch', 'PoseBodyRoll']:
    await c('SetVariableCategory', blueprint=bp, variableName=n, category='Leaper|Test')
for n in ['bPoseOverride', 'PoseFoot', 'PoseBodyZ', 'PoseBodyPitch', 'PoseBodyRoll', 'bMeasureSlide', 'MaxSlideCm', 'bExternalInput', 'MoveY', 'TurnInput', 'TurretYawDeg', 'GunPitchDeg']:
    await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)

# 3 function graphs: SetupLegs became the event MakeLegCapsules (Add Component by Class); the rest are new
await c('RemoveFunctionGraph', blueprint=bp, graphName='SetupLegs')
for g in ['SetupLeaper', 'PlantFeet', 'ProbeAhead', 'PairNeedsStep', 'MoveSwingFeet', 'AimSwingFeet', 'FootGround', 'WriteFeet', 'ApplyPose', 'MeasureSlide']:
    await c('AddFunctionGraph', blueprint=bp, graphName=g)

# 4 the graphs, from the text files next to this script
await call_tool('BlueprintToolsets.BlueprintDslToolset.Write', assetPath=BP, dsl=open(DOCS + 'BP_Leaper.dsl', encoding='utf-8').read())
await c('CompileBlueprint', blueprint=bp, bWarningsAsErrors=True)
abp_text = open(DOCS + 'ABP_Leaper.dsl', encoding='utf-8').read()
i = abp_text.index('(event ')
await call_tool('AnimBlueprintToolset.AnimBlueprintDslToolset.Write', assetPath=ABP, dsl=abp_text[:i])
await call_tool('BlueprintToolsets.BlueprintDslToolset.Write', assetPath=ABP, dsl=abp_text[i:])
await c('CompileBlueprint', blueprint={'refPath': ABP}, bWarningsAsErrors=True)

# 5 defaults on the class defaults (after compiling, so the new variables exist)
rest = [unreal.Vector(204.328, -325.0, 0.0), unreal.Vector(204.328, 325.0, 0.0), unreal.Vector(-204.328, -325.0, 0.0), unreal.Vector(-204.328, 325.0, 0.0)]
cdo = unreal.get_default_object(unreal.load_class(None, BP + '_C'))
for n, k in [('ForwardKey', 'W'), ('BackKey', 'S'), ('LeftKey', 'A'), ('RightKey', 'D'), ('EnterKey', 'E'), ('DebugKey', 'L')]:
    key = unreal.Key(); key.set_editor_property('key_name', k); cdo.set_editor_property(n, key)
cdo.set_editor_property('HomeLocal', rest)
cdo.set_editor_property('FootLocal', rest)
cdo.set_editor_property('StepTimeS', 0.25)      # first 0.4, then 0.3; 0.25 keeps 6 m/s within the legs' reach
cdo.set_editor_property('StepLead', 0.5)
cdo.set_editor_property('StepPair', -1)
cdo.set_editor_property('MaxStepUpCm', 110.0)   # first 100: the 1 m ledge read a hair above it
acdo = unreal.get_default_object(unreal.load_class(None, ABP + '_C'))
for n, v in zip(['FootFL', 'FootFR', 'FootRL', 'FootRR'], rest):
    acdo.set_editor_property(n, v)               # the rest spots, so the editor shows the Leaper standing
RESULT = log
