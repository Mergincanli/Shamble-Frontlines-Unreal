# Apply the aim line: the interface on the rifle and the Hornet, their GetShotLine, BP_AimLine's graphs, the soldier's changes, compile.
import unreal
D = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/AimLine_1215/'
T = 'BlueprintToolsets.BlueprintToolset.'
out = {'log': []}
BPI = {'refPath': '/Game/Shamble/Weapons/BPI_ShotLine.BPI_ShotLine_C'}

async def tool(name, **kw):
    try:
        r = await call_tool(T + name, **kw)
        return r
    except Exception as e:
        out['log'].append((name, str(kw.get('blueprint') or kw.get('variableName'))[:80], str(e)[:600]))
        return None

async def write(asset, f):
    try:
        r = await call_tool('BlueprintToolsets.BlueprintDslToolset.Write', assetPath=asset, dsl=open(D + f, encoding='utf-8').read())
        out['log'].append(('write ' + f, 'ok', str(r.get('warnings') if isinstance(r, dict) else r)[:300]))
        return True
    except Exception as e:
        out['log'].append(('write ' + f, 'ERROR', str(e)[:1500]))
        return False

RIFLE = '/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9'
HORNET = '/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet'
LINE = '/Game/Shamble/Core/AimLine/BP_AimLine'
SOLDIER = '/Game/Shamble/Core/BP_ThirdPersonCharacter'
for bp in (RIFLE, HORNET):
    await tool('AddInterface', blueprint={'refPath': bp + '.' + bp.split('/')[-1]}, interfaceClass=BPI)
if await write(RIFLE, 'rifle_shotline.dsl'):
    await tool('CompileBlueprint', blueprint={'refPath': RIFLE + '.BP_Weapon_AMK9'})
if await write(HORNET, 'hornet_shotline.dsl'):
    await tool('CompileBlueprint', blueprint={'refPath': HORNET + '.BP_Hornet'})
await tool('AddObjectVariable', blueprint={'refPath': SOLDIER + '.BP_ThirdPersonCharacter'}, variableName='AimLine', objectClass={'refPath': LINE + '.BP_AimLine_C'}, options={'category': 'Aim', 'tooltip': 'His aim line (BP_AimLine), spawned at Begin Play. It shows where the shot of the weapon in use would go.'})
if await write(LINE, 'aimline.dsl'):
    await tool('CompileBlueprint', blueprint={'refPath': LINE + '.BP_AimLine'})
if await write(SOLDIER, 'soldier.dsl'):
    await tool('CompileBlueprint', blueprint={'refPath': SOLDIER + '.BP_ThirdPersonCharacter'})
# class defaults of the line: magenta, and tick after everything else (so the muzzle is where the animation put it this frame)
lbp = unreal.load_asset(LINE)
cdo = unreal.get_default_object(lbp.generated_class())
cdo.set_editor_property('LineColour', unreal.LinearColor(1.0, 0.0, 1.0, 1.0))
pt = cdo.get_editor_property('primary_actor_tick')
pt.set_editor_property('tick_group', unreal.TickingGroup.TG_POST_UPDATE_WORK)
cdo.set_editor_property('primary_actor_tick', pt)
out['cdo'] = (str(cdo.get_editor_property('LineColour')), str(cdo.get_editor_property('primary_actor_tick').get_editor_property('tick_group')))
for p in (RIFLE, HORNET, LINE, SOLDIER):
    out[p.split('/')[-1]] = str(unreal.load_asset(p).get_editor_property('status'))
RESULT = out
