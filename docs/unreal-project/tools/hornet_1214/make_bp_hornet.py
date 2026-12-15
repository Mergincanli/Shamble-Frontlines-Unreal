# BP_Hornet (Character) with its variables and empty functions; collision, mesh and movement set on the class defaults.
import unreal
F = '/Game/Shamble/Vehicles/Empire/Hornet'
BP = F + '/BP_Hornet.BP_Hornet'
T = 'BlueprintToolsets.BlueprintToolset.'
log = []

async def c(tool, **kw):
    try:
        await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName'), str(e)[:200]))

if not unreal.EditorAssetLibrary.does_asset_exist(F + '/BP_Hornet'):
    await c('Create', folderPath=F, assetName='BP_Hornet', assetType={'refPath': '/Script/Engine.Character'})
bp = {'refPath': BP}
tun = [
    # driving
    ('TopSpeedCmS', 'Float', '1200.0', 'Hornet|Drive', 'Top speed forward, cm/s (12 m/s).'),
    ('AccelCmS2', 'Float', '700.0', 'Hornet|Drive', 'Speeding up, cm/s each second (7 m/s2). Also backing up.'),
    ('BrakeCmS2', 'Float', '1400.0', 'Hornet|Drive', 'Braking, cm/s each second (14 m/s2).'),
    ('ReverseSpeedCmS', 'Float', '400.0', 'Hornet|Drive', 'Top speed backwards, cm/s (4 m/s).'),
    ('CoastCmS2', 'Float', '250.0', 'Hornet|Drive', 'Slowing down with no key held, cm/s each second (2.5 m/s2).'),
    ('TurnRateDegS', 'Float', '140.0', 'Hornet|Drive', 'Turning, degrees a second, on the spot or on the move.'),
    ('StepUpCm', 'Float', '30.0', 'Hornet|Drive', 'Highest step it drives up.'),
    # getting in and out
    ('EnterRangeCm', 'Float', '200.0', 'Hornet|Ride', 'E gets in when the soldier is this close to the Hornet (from its side), with no wall between.'),
    ('ExitDistanceCm', 'Float', '160.0', 'Hornet|Ride', 'Where he gets out: this far from the Hornet\'s middle, right, left, behind or in front, the first free spot.'),
    ('RiderHeightCm', 'Float', '92.15', 'Hornet|Ride', 'The hidden soldier rides with his middle this high above the ground, so the game camera frames the Hornet as it frames him.'),
    # lean
    ('LeanForwardMaxDeg', 'Float', '12.0', 'Hornet|Lean', 'Forward lean at full acceleration.'),
    ('LeanBackMaxDeg', 'Float', '22.0', 'Hornet|Lean', 'Back lean at full braking or full reverse acceleration.'),
    ('LeanRecovery', 'Float', '7.0', 'Hornet|Lean', 'Spring speed, per second (how fast it returns).'),
    ('LeanSettle', 'Float', '0.35', 'Hornet|Lean', 'Spring damping: below 1 it swings past and settles.'),
    ('RigForwardLimitDeg', 'Float', '12.0', 'Hornet|Lean', 'The rig\'s forward limit.'),
    ('RigBackLimitDeg', 'Float', '30.0', 'Hornet|Lean', 'The rig\'s back limit.'),
    ('WheelRadiusCm', 'Float', '63.15', 'Hornet|Lean', 'Wheel radius: the wheel turns one radian per this many cm driven.'),
    # gun aim
    ('GunYawLimitDeg', 'Float', '60.0', 'Hornet|Gun', 'Gun turn to each side (model limit).'),
    ('GunUpLimitDeg', 'Float', '40.0', 'Hornet|Gun', 'Gun up (model limit).'),
    ('GunDownLimitDeg', 'Float', '17.5', 'Hornet|Gun', 'Gun down (model limit; at 20 it clips).'),
    ('AimLiftCm', 'Float', '120.0', 'Hornet|Gun', 'An aim point on a floor is lifted this much, as the rifle does.'),
    # firing
    ('PelletCount', 'Integer', '8', 'Hornet|Fire', 'Pellets per tap.'),
    ('PelletDamage', 'Float', '12.0', 'Hornet|Fire', 'Damage per pellet.'),
    ('PelletRangeCm', 'Float', '2200.0', 'Hornet|Fire', 'Pellet range (22 m).'),
    ('PelletSpreadDeg', 'Float', '8.0', 'Hornet|Fire', 'Vertical fan, each way, at no charge. Closes to 0 at full charge.'),
    ('ShotIntervalS', 'Float', '0.45', 'Hornet|Fire', 'Seconds between shots.'),
    ('ChargeTimeS', 'Float', '1.0', 'Hornet|Fire', 'Holding fire this long gives full charge: one slug.'),
    ('SlugDamage', 'Float', '120.0', 'Hornet|Fire', 'Damage of the full-charge slug.'),
    ('SlugRangeCm', 'Float', '4000.0', 'Hornet|Fire', 'Slug range (40 m).'),
    ('KickLeanDeg', 'Float', '30.0', 'Hornet|Fire', 'The full-charge kick tips the body this far, away from the shot.'),
    ('KickSlideCm', 'Float', '6.0', 'Hornet|Fire', 'The kick slides the Hornet this far away from the shot.'),
    ('KickSpeedLossCmS', 'Float', '300.0', 'Hornet|Fire', 'Speed lost to the kick, cm/s (3 m/s).'),
    ('WeakTimeS', 'Float', '0.9', 'Hornet|Fire', 'After the slug: no firing, and slow turning, this long.'),
    ('WeakTurnFactor', 'Float', '0.3', 'Hornet|Fire', 'Turning rate in the weak moment, as a share of TurnRateDegS.'),
    ('TracerTimeS', 'Float', '0.08', 'Hornet|Fire', 'Seconds the pellet tracers show (the rifle\'s value).'),
    ('HitMarkTimeS', 'Float', '0.5', 'Hornet|Fire', 'Seconds the hit marks show (the rifle\'s value).'),
    ('BeamTimeS', 'Float', '0.15', 'Hornet|Fire', 'Seconds the purple beam shows.'),
    ('BeamThicknessCm', 'Float', '12.0', 'Hornet|Fire', 'Thickness of the beam.'),
    ('TracerThicknessCm', 'Float', '3.0', 'Hornet|Fire', 'Thickness of a pellet tracer (the rifle\'s 3 cm).'),
]
for n, t, d, cat, tip in tun:
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options={'defaultValue': d, 'category': cat, 'tooltip': tip})
    await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)
await c('AddVariable', blueprint=bp, variableName='BeamColour', typeName='LinearColor', options={'defaultValue': '(R=0.55,G=0.08,B=1.0,A=1.0)', 'category': 'Hornet|Fire', 'tooltip': 'Colour of the full-charge beam.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='BeamColour', bInstanceEditable=True)
await c('AddStructVariable', blueprint=bp, variableName='EnterKey', structType={'refPath': '/Script/InputCore.Key'}, options={'category': 'Hornet|Ride', 'tooltip': 'Get in and out.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='EnterKey', bInstanceEditable=True)
state = [
    ('bDriven', 'Boolean'), ('bEnterKeyWasDown', 'Boolean'), ('MoveX', 'Float'), ('MoveY', 'Float'), ('Speed', 'Float'), ('AccelNow', 'Float'),
    ('LeanDeg', 'Float'), ('LeanVelDegS', 'Float'), ('WheelRollDeg', 'Float'), ('GunYawDeg', 'Float'), ('GunNodDeg', 'Float'),
    ('ShotYawDeg', 'Float'), ('ShotPitchDeg', 'Float'), ('Target', 'Vector'), ('bCharging', 'Boolean'), ('ChargeStartS', 'Float'),
    ('ReadyAtS', 'Float'), ('WeakUntilS', 'Float'), ('ShotsFired', 'Integer'),
]
for n, t in state:
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options={'category': 'Hornet|State'})
await c('AddObjectVariable', blueprint=bp, variableName='Rider', objectClass={'refPath': '/Game/Shamble/Core/BP_ThirdPersonCharacter.BP_ThirdPersonCharacter_C'}, options={'category': 'Hornet|State'})
await c('AddObjectVariable', blueprint=bp, variableName='RiderWeapon', objectClass={'refPath': '/Script/Engine.Actor'}, options={'category': 'Hornet|State'})
await c('AddObjectVariable', blueprint=bp, variableName='Beam', objectClass={'refPath': '/Script/Engine.StaticMeshComponent'}, options={'category': 'Hornet|State'})
await c('AddObjectVariable', blueprint=bp, variableName='Tracers', objectClass={'refPath': '/Script/Engine.StaticMeshComponent'}, options={'category': 'Hornet|State', 'containerType': 'Array'})
await c('AddObjectVariable', blueprint=bp, variableName='Marks', objectClass={'refPath': '/Script/Engine.StaticMeshComponent'}, options={'category': 'Hornet|State', 'containerType': 'Array'})
for g in ['SetupHornet', 'MakeFxPiece', 'CheckEnterKey', 'TryEnter', 'TryExit', 'ExitSpot', 'PlaceRiderOut', 'UpdateDrive', 'UpdateLean', 'UpdateAim', 'FirePellets', 'FireSlug', 'ShowTracer']:
    await c('AddFunctionGraph', blueprint=bp, graphName=g, flags={'category': 'Hornet'})
RESULT = {'log': log}
