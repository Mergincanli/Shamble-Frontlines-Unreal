# BP_SeeThrough (Actor) with its variables and empty functions.
import unreal
F = '/Game/Shamble/Core/SeeThrough'
BP = F + '/BP_SeeThrough.BP_SeeThrough'
T = 'BlueprintToolsets.BlueprintToolset.'
log = []

async def c(tool, **kw):
    try:
        await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName'), str(e)[:200]))

if not unreal.EditorAssetLibrary.does_asset_exist(F + '/BP_SeeThrough'):
    await c('Create', folderPath=F, assetName='BP_SeeThrough', assetType={'refPath': '/Script/Engine.Actor'})
bp = {'refPath': BP}
S = 'See-through'
tun = [
    ('bEnabled', 'Boolean', 'true', 'On: the cut works. Off: every house is solid.'),
    ('CutHeightCm', 'Float', '125.0', 'Cut height above the floor he is on: the ground-floor open window sill (95) + 30.'),
    ('DropTimeS', 'Float', '0.2', 'Seconds a wall takes to drop or rise.'),
    ('CircleRadiusCm', 'Float', '250.0', 'Radius of the hole around him in anything else between the camera and him.'),
    ('CircleAboveFeetCm', 'Float', '30.0', 'The hole starts this far above his feet.'),
    ('FloorUpCm', 'Float', '210.0', 'On the stairs: the floor above counts once his feet are this far above the floor below.'),
    ('FloorDownCm', 'Float', '140.0', 'On the stairs: back to the floor below once his feet drop under this.'),
    ('StoreyHeightCm', 'Float', '350.0', 'Kit storey height (PLACEMENT.md).'),
    ('CutCornerCm', 'Float', '240.0', 'Size of the cut corner at the front-left (PLACEMENT.md), outside the house.'),
    ('FaceMargin', 'Float', '0.05', 'A wall counts as facing the camera above this (dot of its outward normal and the direction to the camera); it rises again below minus this. Stops flicker at 90 degrees.'),
]
for n, t, d, tip in tun:
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options={'defaultValue': d, 'category': S, 'tooltip': tip})
    await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)
await c('AddObjectVariable', blueprint=bp, variableName='Houses', objectClass={'refPath': '/Script/Engine.Actor'}, options={'category': S, 'containerType': 'Array', 'tooltip': 'The house parents the cut works on (their pieces are attached to them).'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='Houses', bInstanceEditable=True)
await c('AddObjectVariable', blueprint=bp, variableName='StairOpenings', objectClass={'refPath': '/Script/Engine.Actor'}, options={'category': S, 'containerType': 'Array', 'tooltip': 'Slab tiles taken away in Play (hidden, no collision) to make a stairwell. The house in the editor is unchanged.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='StairOpenings', bInstanceEditable=True)
await c('AddObjectVariable', blueprint=bp, variableName='Params', objectClass={'refPath': '/Script/Engine.MaterialParameterCollection'}, options={'category': S, 'defaultValue': '/Game/Shamble/Core/SeeThrough/MPC_SeeThrough.MPC_SeeThrough', 'tooltip': 'The values the kit materials read (MPC_SeeThrough).'})
st = 'See-through|State'
for n, t in [('Pieces', 'Array of Actor Object Reference'), ('PHouse', 'Array of Integer'), ('PFloor', 'Array of Integer'), ('PKind', 'Array of Integer'),
             ('PN1', 'Array of Vector'), ('PN2', 'Array of Vector'), ('PN3', 'Array of Vector'), ('PTop', 'Array of Float'), ('PDrop', 'Array of Float'),
             ('PWant', 'Array of Boolean'), ('PHidden', 'Array of Boolean'),
             ('HMin', 'Array of Vector'), ('HMax', 'Array of Vector'), ('HCut', 'Array of Boolean'),
             ('CurHouse', 'Integer'), ('CurFloor', 'Integer'), ('FeetLocal', 'Vector')]:
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options={'category': st})
await c('AddObjectVariable', blueprint=bp, variableName='PMesh', objectClass={'refPath': '/Script/Engine.PrimitiveComponent'}, options={'category': st, 'containerType': 'Array'})
for g in ['Classify', 'AddPiece', 'FindHouse', 'UpdatePieces', 'ApplyCut', 'Faces']:
    await c('AddFunctionGraph', blueprint=bp, graphName=g, flags={'category': 'See-through'})
RESULT = {'log': log}
