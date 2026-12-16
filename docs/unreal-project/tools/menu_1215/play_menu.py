# Menu task, Play check of the menu (no captures). Real Slate input through WidgetExecutor where it matters.
import json
out = {'steps': []}
def log(*a):
    out['steps'].append(' '.join(str(x) for x in a))

GROUPS = ['sg.ViewDistanceQuality', 'sg.AntiAliasingQuality', 'sg.ShadowQuality', 'sg.GlobalIlluminationQuality', 'sg.ReflectionQuality',
          'sg.PostProcessQuality', 'sg.TextureQuality', 'sg.EffectsQuality', 'sg.FoliageQuality', 'sg.ShadingQuality']
def levels():
    return [unreal.SystemLibrary.get_console_variable_int_value(g) for g in GROUPS] + [round(unreal.SystemLibrary.get_console_variable_float_value('sg.ResolutionQuality'), 2)]

ed_before = levels()
out['editor_before'] = ed_before
WE = 'WidgetExecutor.WidgetExecutorSubsystem.'

async def press(key):
    try:
        r = await call_tool(WE + 'PressKey', request={'key': key})
        return str(r)[:300]
    except Exception as e:
        return 'ERR ' + str(e)[:300]

LABELS = {'OptionsButton': 'Options', 'LowButton': 'Low', 'MediumButton': 'Medium', 'HighButton': 'High', 'UltraButton': 'Ultra',
          'BackButton': 'Back', 'MainMenuButton': 'Main Menu', 'ResumeButton': 'Resume'}
async def find(q):
    r = await call_tool('WidgetFinder.WidgetFinderSubsystem.Query', request={'query': q, 'limit': 5})
    return r

async def click_widget(w):
    label = LABELS[w]
    rv = await find('and(type(SButton), visible(true), has(text(%s)))' % label)
    res = list(rv['results'])
    if not res:
        return 'not found: ' + str(rv)[:200]
    try:
        r = await call_tool(WE + 'Click', request={'ref': res[0]['ref']})
        return (str(r['result']), str(r['handler']['description'])[:60])
    except Exception as e:
        return 'ERR ' + str(e)[:300]

await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
await asyncio.sleep(2.0)
world = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
pc = unreal.GameplayStatics.get_player_controller(world, 0)
pawn = pc.get_controlled_pawn()
cam = pawn.get_editor_property('ShambleCamera')
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
cam.set_editor_property('bDebugCursorOverride', True, NV)
cam.set_editor_property('DebugCursorX', 0.3, NV)
cam.set_editor_property('DebugCursorY', 0.0, NV)
await asyncio.sleep(0.6)
yaw0 = pawn.get_actor_rotation().yaw
log('start', 'pawn', pawn.get_name(), 'yaw', round(yaw0, 1), 'menuOpen', pc.get_editor_property('bMenuOpen'), 'weapon', str(pawn.get_editor_property('Weapon')))
async def player_key(key, secs=0.1):
    return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': key}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': secs})
def aimstate():
    ap = pawn.get_editor_property('AimPoint')
    return 'yaw %.1f hasAim %s rayOk %s aim (%.0f, %.0f)' % (pawn.get_actor_rotation().yaw, pawn.get_editor_property('bHasAimPoint'), pawn.get_editor_property('bRayOk'), ap.x, ap.y)
# 0. Controls before the menu: does the debug cursor turn him, does right mouse in player input aim?
for cx in [0.6, -0.6]:
    cam.set_editor_property('DebugCursorX', cx, NV)
    await asyncio.sleep(0.5)
    log('control, menu closed, cursor X', cx, ':', aimstate())
hold = asyncio.ensure_future(player_key('RightMouseButton', 0.8))
await asyncio.sleep(0.4)
log('control, menu closed, right mouse held in player input: bAimHeld', cam.get_editor_property('bAimHeld'))
await hold
await asyncio.sleep(0.3)
cam.set_editor_property('DebugCursorX', 0.3, NV)
await asyncio.sleep(0.5)
yaw0 = pawn.get_actor_rotation().yaw

# 1. P opens the menu: the key into the player's input (IMC_Default -> IA_Menu -> OpenMenu)
await player_key('P')
await asyncio.sleep(0.4)
log('P into player input: pc.bMenuOpen', pc.get_editor_property('bMenuOpen'), 'soldier.bMenuOpen', pawn.get_editor_property('bMenuOpen'))
menu = pc.get_editor_property('GameMenu')
log('menu in viewport', menu.is_in_viewport() if menu else None)

# 2. While open: he does not turn, aim or fire
cam.set_editor_property('DebugCursorX', -0.6, NV)
await asyncio.sleep(0.6)
yaw1 = pawn.get_actor_rotation().yaw
log('cursor moved while open: yaw', round(yaw0, 1), '->', round(yaw1, 1))
weapon = pawn.get_editor_property('Weapon')
shots0 = weapon.get_editor_property('ShotsFired') if weapon else None
vp = unreal.WidgetLayoutLibrary.get_viewport_size(world)
# right mouse held and a left click on the game area, outside the panel (screen point near the top left of the PIE window)
await call_tool('WidgetFinder.WidgetFinderSubsystem.StartService')
rv0 = await find('and(type(SButton), visible(true), has(text(Resume)))')
b0 = rv0['results'][0]
game_pt = {'x': float(b0['x']) - 450.0, 'y': float(b0['y']) - 200.0}
log('Resume button at', round(b0['x']), round(b0['y']), 'game point', game_pt)
try:
    await call_tool(WE + 'MouseMove', request={'screenPosition': game_pt})
    await call_tool(WE + 'MouseDown', request={'screenPosition': game_pt, 'button': 'Right'})
    await asyncio.sleep(0.3)
    aim_during = cam.get_editor_property('bAimHeld')
    await call_tool(WE + 'MouseDown', request={'screenPosition': game_pt, 'button': 'Left'})
    await asyncio.sleep(0.05)
    await call_tool(WE + 'MouseUp', request={'button': 'Left'})
    await asyncio.sleep(0.2)
    await call_tool(WE + 'MouseUp', request={'button': 'Right'})
except Exception as e:
    aim_during = 'ERR ' + str(e)[:200]
await asyncio.sleep(0.3)
shots1 = weapon.get_editor_property('ShotsFired') if weapon else None
log('right held + left click on the game area while open: bAimHeld', aim_during, 'ShotsFired', shots0, '->', shots1)

# 3. The mouse drives the menu: Options, levels, Back, Main Menu
r = await click_widget('OptionsButton')
await asyncio.sleep(0.3)
log('Options clicked', r, 'options page', str(menu.get_editor_property('OptionsPage').get_visibility()))
gus = unreal.GameUserSettings.get_game_user_settings()
def hl():
    res = {}
    for n in ['LowButton', 'MediumButton', 'HighButton', 'UltraButton']:
        c = menu.get_editor_property(n).get_editor_property('background_color')
        res[n] = 'amber' if abs(c.b - 0.2) < 0.01 else 'white'
    return res
log('current level', gus.get_overall_scalability_level(), 'highlight', hl())
for name, lvl in [('LowButton', 0), ('MediumButton', 1), ('HighButton', 2), ('UltraButton', 3), ('LowButton', 0)]:
    r = await click_widget(name)
    await asyncio.sleep(0.4)
    log('clicked', name, r, '-> sg levels', levels(), 'overall', gus.get_overall_scalability_level(), 'highlight', [k for k, v in hl().items() if v == 'amber'],
        'r.ViewDistanceScale', unreal.SystemLibrary.get_console_variable_float_value('r.ViewDistanceScale'),
        'r.ForceLOD', unreal.SystemLibrary.get_console_variable_int_value('r.ForceLOD'),
        'r.ScreenPercentage', unreal.SystemLibrary.get_console_variable_float_value('r.ScreenPercentage'))
r = await click_widget('BackButton')
await asyncio.sleep(0.3)
log('Back clicked: main page', str(menu.get_editor_property('MainPage').get_visibility()))
r = await click_widget('MainMenuButton')
await asyncio.sleep(0.3)
log('Main Menu clicked: coming later', str(menu.get_editor_property('ComingLaterText').get_visibility()), 'still open', pc.get_editor_property('bMenuOpen'))

# 4. P through Slate closes it (the menu has focus)
r = await press('P')
await asyncio.sleep(0.4)
log('P pressed again:', r[:120], '-> pc.bMenuOpen', pc.get_editor_property('bMenuOpen'), 'in viewport', menu.is_in_viewport())
cam.set_editor_property('DebugCursorX', 0.5, NV)
await asyncio.sleep(0.6)
log('after close: soldier.bMenuOpen', pawn.get_editor_property('bMenuOpen'), 'cursor X 0.5:', aimstate())
cam.set_editor_property('DebugCursorX', -0.6, NV)
await asyncio.sleep(0.6)
log('after close: cursor X -0.6:', aimstate())
hold = asyncio.ensure_future(player_key('RightMouseButton', 0.8))
await asyncio.sleep(0.4)
log('after close, right mouse held in player input: bAimHeld', cam.get_editor_property('bAimHeld'))
await hold
await asyncio.sleep(0.2)

# 5. Escape: in PIE the editor takes Escape (stops Play), so it is not pressed here. It is mapped like P (IMC_Default).
# 6. Open again and close with Resume
await player_key('P')
await asyncio.sleep(0.4)
log('reopen: bMenuOpen', pc.get_editor_property('bMenuOpen'))
r = await click_widget('ResumeButton')
await asyncio.sleep(0.4)
log('Resume clicked: bMenuOpen', pc.get_editor_property('bMenuOpen'), 'in viewport', menu.is_in_viewport())
log('level when Play stops (game)', levels())

await call_tool('EditorToolset.EditorAppToolset.StopPIE')
await asyncio.sleep(1.5)
ed_after = levels()
out['editor_after'] = ed_after
out['editor_back'] = ed_after == ed_before
RESULT = json.dumps(out)




