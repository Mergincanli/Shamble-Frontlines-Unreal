# Menu task: variables and graphs the menu graphs need.
import json
out = {}
PC = '/Game/Shamble/Core/BP_ThirdPersonPlayerController.BP_ThirdPersonPlayerController'
SOLDIER = '/Game/Shamble/Core/BP_ThirdPersonCharacter.BP_ThirdPersonCharacter'
MENU = '/Game/Shamble/UI/Menu/WBP_GameMenu.WBP_GameMenu'
T = 'BlueprintToolsets.BlueprintToolset.'

async def var(bp, name, typ, cat, tip, default=None):
    opts = {'category': cat, 'tooltip': tip}
    if default is not None:
        opts['defaultValue'] = default
    try:
        r = await call_tool(T + 'AddVariable', blueprint={'refPath': bp}, variableName=name, typeName=typ, options=opts)
        out[name] = 'ok'
    except Exception as e:
        out[name] = 'ERR ' + str(e)[:160]

try:
    r = await call_tool(T + 'AddObjectVariable', blueprint={'refPath': PC}, variableName='GameMenu',
                        objectClass={'refPath': '/Game/Shamble/UI/Menu/WBP_GameMenu.WBP_GameMenu_C'},
                        options={'category': 'Menu', 'tooltip': 'The in-game menu, made the first time it opens.'})
    out['GameMenu'] = 'ok'
except Exception as e:
    out['GameMenu'] = 'ERR ' + str(e)[:160]
await var(PC, 'bMenuOpen', 'Boolean', 'Menu', 'True while the in-game menu is open.', 'false')
groups = [('EdViewDistance', 'sg.ViewDistanceQuality'), ('EdAntiAliasing', 'sg.AntiAliasingQuality'), ('EdShadow', 'sg.ShadowQuality'),
          ('EdGlobalIllumination', 'sg.GlobalIlluminationQuality'), ('EdReflection', 'sg.ReflectionQuality'), ('EdPostProcess', 'sg.PostProcessQuality'),
          ('EdTexture', 'sg.TextureQuality'), ('EdEffects', 'sg.EffectsQuality'), ('EdFoliage', 'sg.FoliageQuality'), ('EdShading', 'sg.ShadingQuality')]
for n, cv in groups:
    await var(PC, n, 'Integer', 'Menu|Editor quality', 'The editor\'s own ' + cv + ' when Play started. Put back when Play-in-Editor stops.')
await var(PC, 'EdResolution', 'Float', 'Menu|Editor quality', 'The editor\'s own sg.ResolutionQuality when Play started. Put back when Play-in-Editor stops.')
await var(SOLDIER, 'bMenuOpen', 'Boolean', 'Menu', 'Set by the player controller while the in-game menu is open: he does not turn to the cursor.', 'false')
try:
    r = await call_tool(T + 'AddFunctionGraph', blueprint={'refPath': MENU}, graphName='OnKeyDown')
    out['OnKeyDown'] = str(r)[:200]
except Exception as e:
    out['OnKeyDown'] = 'ERR ' + str(e)[:160]
RESULT = json.dumps(out)
