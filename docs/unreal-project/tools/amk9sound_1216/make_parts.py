# AMK-9 sound: the new parts (their graphs are in the .dsl files next to this script).
#  IA_Reload + R in IMC_Default                       /Game/Shamble/Core/Input
#  PDA_WeaponHandling (a Primary Data Asset class)     /Game/Shamble/Weapons        the numbers a weapon's handling needs
#  DA_AMK9_Handling (its data asset, the AMK-9's)      /Game/Shamble/Weapons/AMK9
#  BPC_HandlingClock (an Actor Component)              /Game/Shamble/Weapons        one clock of named events at a rate; any weapon
#  BPC_AudioListener (a Scene Component)               /Game/Shamble/Core/Audio     the soldier's ears
#  WBP_AmmoReadout                                     /Game/Shamble/UI/HUD         the temporary "4 / 5" at the bottom right
import unreal
T = 'BlueprintToolsets.BlueprintToolset.'
eal = unreal.EditorAssetLibrary
at = unreal.AssetToolsHelpers.get_asset_tools()
log = []
async def c(tool, **kw):
    try:
        return await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName') or kw.get('name') or kw.get('paramName'), str(e)[:200]))
async def bp_new(folder, name, parent):
    path = folder + '/' + name
    if not eal.does_asset_exist(path):
        await c('Create', folderPath=folder, assetName=name, assetType={'refPath': parent})
    return {'refPath': path + '.' + name}
async def var(bp, n, t, d=None, cat=None, tip=None, edit=False):
    opts = {}
    if d is not None: opts['defaultValue'] = d
    if cat: opts['category'] = cat
    if tip: opts['tooltip'] = tip
    await c('AddVariable', blueprint=bp, variableName=n, typeName=t, options=opts)
    if edit:
        await c('SetVariableInstanceEditable', blueprint=bp, variableName=n, bInstanceEditable=True)

# A. IA_Reload, R in IMC_Default
ia_path = '/Game/Shamble/Core/Input/Actions/IA_Reload'
ia = unreal.load_asset(ia_path) if eal.does_asset_exist(ia_path) else at.create_asset('IA_Reload', '/Game/Shamble/Core/Input/Actions', unreal.InputAction, None)
imc = unreal.load_asset('/Game/Shamble/Core/Input/IMC_Default')
have = [(m.get_editor_property('action').get_name() if m.get_editor_property('action') else None, str(m.get_editor_property('key').get_editor_property('key_name')))
        for m in imc.get_editor_property('default_key_mappings').get_editor_property('mappings')]
if ('IA_Reload', 'R') not in have:
    k = unreal.Key(); k.set_editor_property('key_name', 'R'); imc.map_key(ia, k)

# B. PDA_WeaponHandling and DA_AMK9_Handling
pda = await bp_new('/Game/Shamble/Weapons', 'PDA_WeaponHandling', '/Script/Engine.PrimaryDataAsset')
DA_VARS = [  # name, type, class default, category, tooltip
    ('MagazineSize', 'Integer', '0', 'Magazine', 'Rounds in a full magazine.'),
    ('AutoReloadDelayS', 'Float', '0.0', 'Magazine', 'An empty weapon starts reloading this long after its last shot.'),
    ('ReloadRate', 'Float', '1.0', 'Reload', 'How fast the reload clock runs (1 = the times below).'),
    ('ActiveReloadRate', 'Float', '1.0', 'Reload', 'Test hook DebugActiveReload: R again during a reload sets the rate to this for the rest.'),
    ('BoltOpenS', 'Float', '0.0', 'Reload', 'Seconds from the start: the bolt opens.'),
    ('CasingS', 'Float', '0.0', 'Reload', 'Seconds from the start: the fired case drops (only when one is in the chamber).'),
    ('FirstFillS', 'Float', '0.0', 'Reload', 'Seconds from the start: the first round is pushed in.'),
    ('FillEveryS', 'Float', '0.0', 'Reload', 'Seconds between rounds.'),
    ('RoundInAfterFillS', 'Float', '0.0', 'Reload', 'A round counts this long after its Fill starts (the thumb pushes it in).'),
    ('BoltCloseAfterFillS', 'Float', '0.0', 'Reload', 'The bolt closes this long after the last Fill.'),
    ('ReadyAfterBoltCloseS', 'Float', '0.0', 'Reload', 'The weapon can fire this long after the bolt closes.'),
    ('CycleBoltOpenFraction', 'Float', '0.0', 'Bolt cycle', 'After a shot with rounds left: the bolt opens at this fraction of BoltTimeS.'),
    ('CycleCasingFraction', 'Float', '0.0', 'Bolt cycle', 'The case drops at this fraction of BoltTimeS.'),
    ('CycleBoltCloseFraction', 'Float', '0.0', 'Bolt cycle', 'The bolt closes at this fraction of BoltTimeS.')]
for n, t, d, cat, tip in DA_VARS:
    await var(pda, n, t, d, cat, tip, edit=True)
await c('CompileBlueprint', blueprint=pda)
da_path = '/Game/Shamble/Weapons/AMK9/DA_AMK9_Handling'
if not eal.does_asset_exist(da_path):
    try:
        await call_tool('EditorToolset.DataAssetToolset.Create', folderPath='/Game/Shamble/Weapons/AMK9', assetName='DA_AMK9_Handling',
                        assetType={'refPath': '/Game/Shamble/Weapons/PDA_WeaponHandling.PDA_WeaponHandling_C'})
    except Exception as e:
        log.append(('DA create', str(e)[:200]))
da = unreal.load_asset(da_path)
AMK9 = {'MagazineSize': 5, 'AutoReloadDelayS': 0.3, 'ReloadRate': 1.0, 'ActiveReloadRate': 1.5,
        'BoltOpenS': 0.0, 'CasingS': 0.67, 'FirstFillS': 1.44, 'FillEveryS': 0.45, 'RoundInAfterFillS': 0.16,
        'BoltCloseAfterFillS': 0.43, 'ReadyAfterBoltCloseS': 0.30,
        'CycleBoltOpenFraction': 0.10 / 1.2, 'CycleCasingFraction': 0.77 / 1.2, 'CycleBoltCloseFraction': 0.90 / 1.2}
for k, v in AMK9.items():
    try:
        da.set_editor_property(k, v)
    except Exception as e:
        log.append(('DA set', k, str(e)[:120]))

# C. BPC_HandlingClock
clk = await bp_new('/Game/Shamble/Weapons', 'BPC_HandlingClock', '/Script/Engine.ActorComponent')
for n, t, d, tip in [('EventNames', 'Array of Name', None, 'The events, in time order.'), ('EventTimes', 'Array of Float', None, 'Each event\'s time in seconds at rate 1.'),
                     ('EventRounds', 'Array of Integer', None, 'Each event\'s round number (0 when it has none).'), ('Rate', 'Float', '1.0', 'How fast the clock runs.'),
                     ('ClockS', 'Float', '0.0', 'Where the clock is, in seconds at rate 1.'), ('NextIndex', 'Integer', '0', 'The next event to come.'),
                     ('bRunning', 'Boolean', 'false', 'True from StartClock until the last event.'), ('StartTimeS', 'Float', '0.0', 'Game time of StartClock.')]:
    await var(clk, n, t, d, 'Clock', tip)
g = await c('AddEventDispatcher', blueprint=clk, name='OnClockEvent')
if g:
    gr = g['refPath'] if isinstance(g, dict) else g
    for pn, pt in (('EventName', 'Name'), ('Round', 'Integer'), ('ElapsedS', 'Float')):
        await c('AddFunctionParam', graph={'refPath': gr}, paramName=pn, paramType=pt, bInputParam=True)
for fn in ('StartClock', 'SetRate', 'JumpTo', 'StopClock', 'FireDue'):
    await c('AddFunctionGraph', blueprint=clk, graphName=fn)

# D. BPC_AudioListener
lis = await bp_new('/Game/Shamble/Core/Audio', 'BPC_AudioListener', '/Script/Engine.SceneComponent')
await var(lis, 'EyeHeightCm', 'Float', '165.0', 'Tuning', 'The ears: this high above his feet.', edit=True)
await var(lis, 'bFollowCameraYaw', 'Boolean', 'true', 'Tuning', 'Turn the ears with the camera\'s yaw, so left on screen is left in the ears.', edit=True)
await var(lis, 'bListenerSet', 'Boolean', 'false', 'State', 'True once the player controller hears through this component.')

# E. WBP_AmmoReadout
ws = unreal.get_editor_subsystem(unreal.WidgetBlueprintEditorSubsystem)
wpath = '/Game/Shamble/UI/HUD/WBP_AmmoReadout'
if not eal.does_asset_exist(wpath):
    wbp = ws.create_widget_blueprint('/Game/Shamble/UI/HUD', 'WBP_AmmoReadout', unreal.UserWidget)
    root = ws.create_and_add_widget(wbp, unreal.CanvasPanel, 'Root', None, -1).widget
    info = ws.create_and_add_widget(wbp, unreal.TextBlock, 'AmmoText', root, -1)
    tb = info.widget
    tb.set_editor_property('text', unreal.Text('5 / 5'))
    f = tb.get_editor_property('font'); f.set_editor_property('size', 26); tb.set_editor_property('font', f)
    tb.set_editor_property('color_and_opacity', unreal.SlateColor(unreal.LinearColor(1.0, 1.0, 1.0, 1.0)))
    tb.set_editor_property('shadow_offset', unreal.Vector2D(2.0, 2.0))
    tb.set_editor_property('shadow_color_and_opacity', unreal.LinearColor(0.0, 0.0, 0.0, 0.85))
    tb.set_editor_property('justification', unreal.TextJustify.RIGHT)
    s = info.slot
    s.set_anchors(unreal.Anchors(minimum=unreal.Vector2D(1.0, 1.0), maximum=unreal.Vector2D(1.0, 1.0)))
    s.set_alignment(unreal.Vector2D(1.0, 1.0))
    s.set_position(unreal.Vector2D(-40.0, -32.0))
    s.set_auto_size(True)
    ws.toggle_widget_as_variable(wbp, tb, True, True)
    ws.compile_widget_blueprint(wbp)
await c('AddFunctionGraph', blueprint={'refPath': wpath + '.WBP_AmmoReadout'}, graphName='SetAmmo')
RESULT = {'log': log, 'ia': ia.get_path_name(), 'da': {k: da.get_editor_property(k) for k in AMK9}}
