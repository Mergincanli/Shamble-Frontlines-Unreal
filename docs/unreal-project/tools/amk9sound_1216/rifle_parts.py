# AMK-9 sound: BP_Weapon_AMK9's new components and variables (its graphs are in BP_Weapon_AMK9.dsl).
#  HandlingAudio (Audio component on the Mesh, MS_AMK9_Handling, playing from Begin Play), ReloadClock and BoltClock (BPC_HandlingClock).
import unreal
F = '/Game/Shamble/Weapons/AMK9'
BP = F + '/BP_Weapon_AMK9.BP_Weapon_AMK9'
T = 'BlueprintToolsets.BlueprintToolset.'
log = []
async def c(tool, **kw):
    try:
        return await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName') or kw.get('name') or kw.get('paramName'), str(e)[:200]))
bp = {'refPath': BP}
bpo = unreal.load_asset(F + '/BP_Weapon_AMK9')
sds = unreal.get_engine_subsystem(unreal.SubobjectDataSubsystem)
SDL = unreal.SubobjectDataBlueprintFunctionLibrary
def handles():
    return {str(SDL.get_variable_name(SDL.get_data(h))): h for h in sds.k2_gather_subobject_data_for_blueprint(bpo)}
def add(cls, name, parent_name=None):
    hs = handles()
    if name in hs:
        return hs[name]
    parent = sds.k2_gather_subobject_data_for_blueprint(bpo)[0] if parent_name is None else hs[parent_name]
    h, fail = sds.add_new_subobject(unreal.AddNewSubobjectParams(parent_handle=parent, new_class=cls, blueprint_context=bpo))
    if not fail.is_empty():
        log.append(('add ' + name, str(fail)))
    sds.rename_subobject(h, unreal.Text(name))
    return h
add(unreal.AudioComponent, 'HandlingAudio', 'Mesh')
clock_cls = unreal.load_class(None, '/Game/Shamble/Weapons/BPC_HandlingClock.BPC_HandlingClock_C')
add(clock_cls, 'ReloadClock')
add(clock_cls, 'BoltClock')
hs = handles()
comp = {k: SDL.get_object(SDL.get_data(h)) for k, h in hs.items()}
ha = comp['HandlingAudio']
ha.set_editor_property('sound', unreal.load_asset('/Game/Shamble/Audio/Weapons/AMK9/MS_AMK9_Handling'))
ha.set_editor_property('auto_activate', True)
log.append(('components', sorted(comp.keys())))

def v(n, t, d=None, cat=None, tip=None, edit=False):
    return (n, t, d, cat, tip, edit)
VARS = [
    v('HandlingData', '/Game/Shamble/Weapons/PDA_WeaponHandling', None, 'Tuning|Handling', 'All the reload and bolt numbers: DA_AMK9_Handling.', True),
    v('ShotSound', 'SoundBase Object Reference', None, 'Tuning|Sound', 'The shot: MS_AMK9_Shot, played at the Muzzle socket on every shot.', True),
    v('ShotVoiceCount', 'Integer', '6', 'Tuning|Sound', 'Audio components kept for the shot, used in turn, so tails overlap.', True),
    v('BoltCycleSounds', 'Boolean', 'true', 'Tuning|Sound', 'After each shot with rounds left: bolt open, case, bolt close, during BoltTimeS.', True),
    v('IndoorTag', 'Name', 'Indoor', 'Tuning|Sound', 'Audio Volumes with this tag count as inside: the short shot.', True),
    v('DebugActiveReload', 'Boolean', 'true', 'Test', 'Test hook: R again during a reload sets ReloadRate to ActiveReloadRate (1.5) for the rest, standing in for a perfect active reload.', True),
    v('Ammo', 'Integer', '0', 'State', 'Rounds in the rifle.'),
    v('ReloadRate', 'Float', '1.0', 'State', 'The reload clock\'s rate now.'),
    v('bReloading', 'Boolean', 'false', 'State', 'True from the reload\'s start to Ready: no firing.'),
    v('bReloadQueued', 'Boolean', 'false', 'State', 'R came during the bolt: reload when the bolt is done.'),
    v('bCaseInChamber', 'Boolean', 'false', 'State', 'The last round was fired: a fired case is in the chamber (the reload plays Casing).'),
    v('bStopAfterRound', 'Boolean', 'false', 'State', 'Fire came during a Fill: after that round goes in, the bolt closes.'),
    v('LastReloadEvent', 'Name', None, 'State', 'The reload event that fired last.'),
    v('ShotVoices', 'Array of AudioComponent Object Reference', None, 'State', 'The shot\'s audio components.'),
    v('NextShotVoice', 'Integer', '0', 'State', 'The shot component to use next.'),
    v('IndoorVolumes', 'Array of Actor Object Reference', None, 'State', 'Audio Volumes tagged IndoorTag, found at Begin Play.'),
    v('bLastShotIndoor', 'Boolean', 'false', 'State', 'The last shot was inside (the short shot).'),
    v('AmmoWidget', '/Game/Shamble/UI/HUD/WBP_AmmoReadout', None, 'State', 'The temporary readout at the bottom right.'),
    v('TH_AutoReload', 'TimerHandle', None, 'State', 'The empty rifle\'s reload timer.'),
    v('LogNames', 'Array of Name', None, 'Test', 'Every reload event since the last reload started, in order (and SetRate, Cancel).'),
    v('LogRounds', 'Array of Integer', None, 'Test', 'Their round numbers.'),
    v('LogTimes', 'Array of Float', None, 'Test', 'Their times, seconds since the reload started.'),
    v('LogClock', 'Array of Float', None, 'Test', 'Where the reload clock was then, seconds at rate 1.')]
for n, t, d, cat, tip, edit in VARS:
    opts = {'category': cat, 'tooltip': tip}
    if d is not None: opts['defaultValue'] = d
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options=opts)
    if edit:
        await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)
g = await c('AddEventDispatcher', blueprint=bp, name='OnReloadEvent')
if g:
    gr = g['refPath'] if isinstance(g, dict) else g
    for pn, pt in (('EventName', 'Name'), ('Round', 'Integer')):
        await c('AddFunctionParam', graph={'refPath': gr}, paramName=pn, paramType=pt, bInputParam=True)
for fn in ('RequestReload', 'StartReload', 'StopReloadEarly', 'JumpToBoltClose', 'SetReloadRate', 'CancelReload', 'AfterShot', 'PlayShotSound', 'IsIndoor',
           'IsRiding', 'HandlingTrigger', 'UpdateAmmo', 'LogEvent'):
    await c('AddFunctionGraph', blueprint=bp, graphName=fn)
await c('CompileBlueprint', blueprint=bp)
cdo = unreal.get_default_object(unreal.load_class(None, BP + '_C'))
cdo.set_editor_property('HandlingData', unreal.load_asset(F + '/DA_AMK9_Handling'))
cdo.set_editor_property('ShotSound', unreal.load_asset('/Game/Shamble/Audio/Weapons/AMK9/MS_AMK9_Shot'))
RESULT = {'log': log, 'cdo': [str(cdo.get_editor_property('HandlingData').get_name()), str(cdo.get_editor_property('ShotSound').get_name())]}
