# Creates BPC_Vision (an ActorComponent Blueprint) with its variables and empty function graphs.
# Run inside the editor's Python tool with call_tool available (top-level await).
import unreal

FOLDER = '/Game/Shamble/Core/Vision'
NAME = 'BPC_Vision'
BP = FOLDER + '/' + NAME + '.' + NAME
log = []

async def T(tool, **kw):
    try:
        r = await call_tool('BlueprintToolsets.BlueprintToolset.' + tool, **kw)
        return r
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName'), str(e)[:300]))
        return None

if not unreal.EditorAssetLibrary.does_asset_exist(BP):
    await T('Create', folderPath=FOLDER, assetName=NAME, assetType={'refPath': '/Script/Engine.ActorComponent'})

bpref = {'refPath': BP}
RULE = 'Vision|Rule'
DBG = 'Vision|Debug'
STATE = 'Vision|State'
tun = [
    ('bVisionOn', 'Boolean', 'true', RULE, 'On: enemies show only while your soldier can see them. Off: every enemy shows.'),
    ('EyeHeightCm', 'Float', '165.0', RULE, 'Sight starts this high above his feet.'),
    ('ConeWidthDeg', 'Float', '190.0', RULE, 'Width of the vision cone, left to right only. No up-and-down limit, no maximum distance.'),
    ('HeightCounts', 'Boolean', 'false', RULE, 'Off: height does not hide anyone; the floor, roof or ledge either of you stands on does not block. On: any geometry on the eye line blocks (the browser game rule).'),
    ('TargetHeadCm', 'Float', '165.0', RULE, 'The point on an enemy for the head line, this high above his feet.'),
    ('TargetChestCm', 'Float', '125.0', RULE, 'The point on an enemy for the chest line, this high above his feet.'),
    ('FadeTimeS', 'Float', '0.1', RULE, 'Seconds an enemy takes to fade in or out.'),
    ('SeeThroughTag', 'Name', 'SeeThrough', RULE, 'Actors with this tag never block sight (fences, water). Soldiers and enemies never block anyway.'),
    ('FadeDataIndex', 'Integer', '0', RULE, 'Custom Primitive Data slot that carries the fade to the enemy material (0 = shown, 1 = gone).'),
    ('bDebugView', 'Boolean', 'false', DBG, 'Draw the cone edges and the eye lines: green free, red blocked. Toggle in Play with DebugKey.'),
    ('DebugConeLengthCm', 'Float', '2500.0', DBG, 'Length of the drawn cone edges.'),
]
for n, t, d, c, tip in tun:
    await T('AddVariable', blueprint=bpref, variableName=n, typeName=t, options={'defaultValue': d, 'category': c, 'tooltip': tip})
    await T('SetVariableInstanceEditable', blueprint=bpref, variableName=n, bInstanceEditable=True)

await T('AddVariable', blueprint=bpref, variableName='EnemyClass', typeName='Actor Class Reference',
        options={'defaultValue': '/Game/Shamble/Weapons/Targets/BP_TargetDummy.BP_TargetDummy_C', 'category': RULE,
                 'tooltip': 'Every actor of this class is an enemy. For now the target dummies.'})
await T('SetVariableInstanceEditable', blueprint=bpref, variableName='EnemyClass', bInstanceEditable=True)
await T('AddStructVariable', blueprint=bpref, variableName='DebugKey', structType={'refPath': '/Script/InputCore.Key'},
        options={'category': DBG, 'tooltip': 'Key that switches the debug view on and off in Play.'})
await T('SetVariableInstanceEditable', blueprint=bpref, variableName='DebugKey', bInstanceEditable=True)

state = [
    ('Enemies', 'Array of Actor Object Reference', 'Every enemy the rule looks at, found at Begin Play (RefreshLists).'),
    ('IgnoreActors', 'Array of Actor Object Reference', 'What the eye lines pass through: soldiers, enemies, the soldier\'s own rifle, SeeThrough actors.'),
    ('Alphas', 'Array of Float', 'How visible each enemy is drawn now, 0 to 1 (fades at FadeTimeS).'),
    ('Seen', 'Array of Boolean', 'The rule\'s answer for each enemy this frame.'),
    ('EyeLocation', 'Vector', 'His eyes this frame.'),
    ('LookYaw', 'Float', 'Where he looks this frame, degrees.'),
]
for n, t, tip in state:
    await T('AddVariable', blueprint=bpref, variableName=n, typeName=t, options={'category': STATE, 'tooltip': tip})
await T('AddObjectVariable', blueprint=bpref, variableName='Soldier', objectClass={'refPath': '/Game/Shamble/Core/BP_ThirdPersonCharacter.BP_ThirdPersonCharacter_C'}, options={'category': STATE})
await T('AddObjectVariable', blueprint=bpref, variableName='ShambleCamera', objectClass={'refPath': '/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.BPC_ShambleFollowCamera_C'}, options={'category': STATE})

for g in ['RefreshLists', 'GetEye', 'FeetOf', 'LineFree', 'CanSee', 'UpdateVision', 'ApplyFade']:
    await T('AddFunctionGraph', blueprint=bpref, graphName=g, flags={'category': 'Vision'})

RESULT = {'log': log, 'exists': unreal.EditorAssetLibrary.does_asset_exist(BP)}
