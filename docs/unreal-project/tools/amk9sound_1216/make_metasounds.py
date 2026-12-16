# AMK-9 sound: the two MetaSounds, built with the MetaSound authoring tools, then given their mix settings.
#  MS_AMK9_Shot     one-shot, stereo. Indoor (bool) picks SW_AMK9_Shot or SW_AMK9_Shot_Short; pitch +-2 %, volume +-1 dB per shot.
#  MS_AMK9_Handling stays alive on the rifle's audio component. Triggers BoltOpen, Casing, Fill, BoltClose, Stop.
#                   Fill alternates A, B, A, B (Trigger Sequence, reset by BoltOpen, so every reload starts with A), pitch +-1.5 %.
#                   Stop cuts all five players at once. Output LastFill: 1 after a Fill A, 2 after a Fill B (for tests).
# Pitch: Wave Player's Pitch Shift is in semitones; 1 % is 12*log2(1.01) = 0.1723 semitones, so percent x 0.1723 (within 0.1 % at 2 %).
import unreal
A = 'MetaSoundToolset.MetaSoundAuthoringToolset.'
W = '/Game/Shamble/Audio/Weapons/AMK9/'
def wave(n): return W + n + '.' + n
log = []
async def t(tool, **kw):
    r = await call_tool(A + tool, **kw)
    if isinstance(r, dict) and r.get('bOk') is False:
        log.append((tool, r.get('errors')))
    return r
def nodes_of(r): return {n['className']['name'] + '|' + n['className']['variant']: n['ref'] for n in r.get('nodes', [])}
SEMI = '0.1723'

# ------------------------------------------------------------------ MS_AMK9_Shot
B = 'MS_AMK9_Shot_Builder'
existing = unreal.EditorAssetLibrary.does_asset_exist(W + 'MS_AMK9_Shot')
await t('AddGraphInputs', builderName=B, inputs=[
    {'name': 'Indoor', 'dataType': 'Bool', 'default': 'false'},
    {'name': 'Waves', 'dataType': 'WaveAsset:Array', 'default': '["%s", "%s"]' % (wave('SW_AMK9_Shot'), wave('SW_AMK9_Shot_Short'))},
    {'name': 'PitchPercent', 'dataType': 'Float', 'default': '2.0'},
    {'name': 'VolumeDb', 'dataType': 'Float', 'default': '1.0'}])
spec = [('Convert', 'Int32', 'Bool'), ('Array', 'Get', 'WaveAsset:Array'), ('UE', 'Multiply', 'Float'), ('UE', 'RandomFloat', ''), ('UE', 'Multiply', 'Float'),
        ('UE', 'Multiply', 'Float'), ('UE', 'RandomFloat', ''), ('UE', 'Decibels to Linear Gain', 'Float'), ('UE', 'Wave Player', 'Stereo'),
        ('UE', 'Multiply', 'Audio by Float'), ('UE', 'Multiply', 'Audio by Float')]
r = await t('AddNodes', builderName=B, nodes=[{'className': {'namespace': a, 'name': b, 'variant': c}} for a, b, c in spec])
refs = [n['ref'] for n in r['nodes']]
ToIndex, Pick, PitchNeg, RandPitch, Semis, VolNeg, RandVol, Gain, Player, GainL, GainR = refs
await t('SetDefaults', builderName=B, defaults=[
    {'node': PitchNeg, 'pin': 'AdditionalOperands', 'value': '-1.0'},
    {'node': Semis, 'pin': 'AdditionalOperands', 'value': SEMI},
    {'node': VolNeg, 'pin': 'AdditionalOperands', 'value': '-1.0'}])
await t('Connect', builderName=B, connections=[
    {'fromNode': 'Indoor', 'toNode': ToIndex, 'toPin': 'Bool'},
    {'fromNode': 'UE.Source.OnPlay', 'toNode': Pick, 'toPin': 'Trigger'},
    {'fromNode': 'Waves', 'toNode': Pick, 'toPin': 'Array'},
    {'fromNode': ToIndex, 'fromPin': 'Int32', 'toNode': Pick, 'toPin': 'Index'},
    {'fromNode': 'PitchPercent', 'toNode': PitchNeg, 'toPin': 'PrimaryOperand'},
    {'fromNode': 'UE.Source.OnPlay', 'toNode': RandPitch, 'toPin': 'Next'},
    {'fromNode': PitchNeg, 'fromPin': 'Out', 'toNode': RandPitch, 'toPin': 'Min'},
    {'fromNode': 'PitchPercent', 'toNode': RandPitch, 'toPin': 'Max'},
    {'fromNode': RandPitch, 'fromPin': 'Value', 'toNode': Semis, 'toPin': 'PrimaryOperand'},
    {'fromNode': 'VolumeDb', 'toNode': VolNeg, 'toPin': 'PrimaryOperand'},
    {'fromNode': 'UE.Source.OnPlay', 'toNode': RandVol, 'toPin': 'Next'},
    {'fromNode': VolNeg, 'fromPin': 'Out', 'toNode': RandVol, 'toPin': 'Min'},
    {'fromNode': 'VolumeDb', 'toNode': RandVol, 'toPin': 'Max'},
    {'fromNode': RandVol, 'fromPin': 'Value', 'toNode': Gain, 'toPin': 'Decibels'},
    {'fromNode': 'UE.Source.OnPlay', 'toNode': Player, 'toPin': 'Play'},
    {'fromNode': Pick, 'fromPin': 'Element', 'toNode': Player, 'toPin': 'Wave Asset'},
    {'fromNode': Semis, 'fromPin': 'Out', 'toNode': Player, 'toPin': 'Pitch Shift'},
    {'fromNode': Player, 'fromPin': 'Out Left', 'toNode': GainL, 'toPin': 'PrimaryOperand'},
    {'fromNode': Gain, 'fromPin': 'Linear Gain', 'toNode': GainL, 'toPin': 'AdditionalOperands'},
    {'fromNode': Player, 'fromPin': 'Out Right', 'toNode': GainR, 'toPin': 'PrimaryOperand'},
    {'fromNode': Gain, 'fromPin': 'Linear Gain', 'toNode': GainR, 'toPin': 'AdditionalOperands'},
    {'fromNode': GainL, 'fromPin': 'Out', 'toNode': 'UE.OutputFormat.Stereo.Audio:0'},
    {'fromNode': GainR, 'fromPin': 'Out', 'toNode': 'UE.OutputFormat.Stereo.Audio:1'},
    {'fromNode': Player, 'fromPin': 'On Finished', 'toNode': 'UE.Source.OneShot.OnFinished'}])
await t('LayoutGraph', builderName=B)
shot_path = await call_tool(A + 'BuildToAsset', builderName=B, assetName='MS_AMK9_Shot', packagePath=W.rstrip('/'), author='Unreal Assistant')

# ------------------------------------------------------------------ MS_AMK9_Handling
H = 'MS_AMK9_Handling_Builder'
await call_tool(A + 'CreateSourceBuilder', builderName=H, outputFormat='Stereo', bIsOneShot=False)
await t('AddGraphInputs', builderName=H, inputs=[
    {'name': 'BoltOpen', 'dataType': 'Trigger'}, {'name': 'Casing', 'dataType': 'Trigger'}, {'name': 'Fill', 'dataType': 'Trigger'},
    {'name': 'BoltClose', 'dataType': 'Trigger'}, {'name': 'Stop', 'dataType': 'Trigger'},
    {'name': 'FillPitchPercent', 'dataType': 'Float', 'default': '1.5'},
    {'name': 'StartWave', 'dataType': 'WaveAsset', 'default': wave('SW_AMK9_Reload_01_Start')},
    {'name': 'CasingWave', 'dataType': 'WaveAsset', 'default': wave('SW_AMK9_Reload_02_Casing')},
    {'name': 'FillAWave', 'dataType': 'WaveAsset', 'default': wave('SW_AMK9_Reload_03_Fill_A')},
    {'name': 'FillBWave', 'dataType': 'WaveAsset', 'default': wave('SW_AMK9_Reload_03_Fill_B')},
    {'name': 'EndWave', 'dataType': 'WaveAsset', 'default': wave('SW_AMK9_Reload_04_End')}])
await t('AddGraphOutputs', builderName=H, outputs=[{'name': 'LastFill', 'dataType': 'Int32'}])
spec = [('UE', 'Wave Player', 'Stereo')] * 5 + [('UE', 'Trigger Sequence (2)', ''), ('UE', 'RandomFloat', ''), ('UE', 'Multiply', 'Float'), ('UE', 'Multiply', 'Float'),
        ('AudioMixer', 'Audio Mixer (Stereo, 5)', ''), ('TriggerRoute', 'Trigger Route (Int32, 2)', 'Int32')]
r = await t('AddNodes', builderName=H, nodes=[{'className': {'namespace': a, 'name': b, 'variant': c}} for a, b, c in spec])
refs = [n['ref'] for n in r['nodes']]
P_Start, P_Casing, P_FillA, P_FillB, P_End, Seq, RandFill, FillNeg, FillSemis, Mixer, Route = refs
await t('SetDefaults', builderName=H, defaults=[
    {'node': FillNeg, 'pin': 'AdditionalOperands', 'value': '-1.0'},
    {'node': FillSemis, 'pin': 'AdditionalOperands', 'value': SEMI},
    {'node': Route, 'pin': 'Value 0', 'value': '1'},
    {'node': Route, 'pin': 'Value 1', 'value': '2'}])
conns = []
for player, trig, wv in ((P_Start, 'BoltOpen', 'StartWave'), (P_Casing, 'Casing', 'CasingWave'), (P_End, 'BoltClose', 'EndWave'),
                         (P_FillA, None, 'FillAWave'), (P_FillB, None, 'FillBWave')):
    if trig:
        conns.append({'fromNode': trig, 'toNode': player, 'toPin': 'Play'})
    conns.append({'fromNode': wv, 'toNode': player, 'toPin': 'Wave Asset'})
    conns.append({'fromNode': 'Stop', 'toNode': player, 'toPin': 'Stop'})
conns += [
    {'fromNode': 'Fill', 'toNode': Seq, 'toPin': 'In'},
    {'fromNode': 'BoltOpen', 'toNode': Seq, 'toPin': 'Reset'},
    {'fromNode': Seq, 'fromPin': 'Out 0', 'toNode': P_FillA, 'toPin': 'Play'},
    {'fromNode': Seq, 'fromPin': 'Out 1', 'toNode': P_FillB, 'toPin': 'Play'},
    {'fromNode': 'Fill', 'toNode': RandFill, 'toPin': 'Next'},
    {'fromNode': 'FillPitchPercent', 'toNode': FillNeg, 'toPin': 'PrimaryOperand'},
    {'fromNode': FillNeg, 'fromPin': 'Out', 'toNode': RandFill, 'toPin': 'Min'},
    {'fromNode': 'FillPitchPercent', 'toNode': RandFill, 'toPin': 'Max'},
    {'fromNode': RandFill, 'fromPin': 'Value', 'toNode': FillSemis, 'toPin': 'PrimaryOperand'},
    {'fromNode': FillSemis, 'fromPin': 'Out', 'toNode': P_FillA, 'toPin': 'Pitch Shift'},
    {'fromNode': FillSemis, 'fromPin': 'Out', 'toNode': P_FillB, 'toPin': 'Pitch Shift'},
    {'fromNode': Seq, 'fromPin': 'Out 0', 'toNode': Route, 'toPin': 'Set 0'},
    {'fromNode': Seq, 'fromPin': 'Out 1', 'toNode': Route, 'toPin': 'Set 1'},
    {'fromNode': Route, 'fromPin': 'Value', 'toNode': 'LastFill'}]
for i, p in enumerate((P_Start, P_Casing, P_FillA, P_FillB, P_End)):
    conns.append({'fromNode': p, 'fromPin': 'Out Left', 'toNode': Mixer, 'toPin': 'In %d L' % i})
    conns.append({'fromNode': p, 'fromPin': 'Out Right', 'toNode': Mixer, 'toPin': 'In %d R' % i})
conns += [{'fromNode': Mixer, 'fromPin': 'Out L', 'toNode': 'UE.OutputFormat.Stereo.Audio:0'},
          {'fromNode': Mixer, 'fromPin': 'Out R', 'toNode': 'UE.OutputFormat.Stereo.Audio:1'}]
await t('Connect', builderName=H, connections=conns)
await t('LayoutGraph', builderName=H)
handling_path = await call_tool(A + 'BuildToAsset', builderName=H, assetName='MS_AMK9_Handling', packagePath=W.rstrip('/'), author='Unreal Assistant')

# ------------------------------------------------------------------ mix settings on the two sources
MIX = '/Game/Shamble/Audio/Mix/'
shot = unreal.load_asset(W + 'MS_AMK9_Shot'); hand = unreal.load_asset(W + 'MS_AMK9_Handling')
for src, att, cls, con in ((shot, 'ATT_Gunshot', 'SC_Weapons', 'CON_Gunshot'), (hand, 'ATT_Foley', 'SC_Foley', None)):
    src.set_editor_property('attenuation_settings', unreal.load_asset(MIX + att))
    src.set_editor_property('sound_class_object', unreal.load_asset(MIX + cls))
    if con:
        src.set_editor_property('concurrency_set', [unreal.load_asset(MIX + con)])
RESULT = {'log': log, 'shot': str(shot_path), 'handling': str(handling_path),
          'shot_mix': [str(shot.get_editor_property('attenuation_settings').get_name()), str(shot.get_editor_property('sound_class_object').get_name()), [c.get_name() for c in shot.get_editor_property('concurrency_set')]],
          'hand_mix': [str(hand.get_editor_property('attenuation_settings').get_name()), str(hand.get_editor_property('sound_class_object').get_name())]}

# ------------------------------------------------------------------ added after the first build (run on 16 Dec, 10:17), for the Play checks
# MS_AMK9_Handling: output Level = an Envelope Follower (attack 1 ms, release 5 ms) on the mix's left channel: how fast Stop cuts it.
# MS_AMK9_Shot: output WaveIndex = the index the Indoor input gives (0 the full shot, 1 the short one).
#   h = AttachBuilderToAsset(builderName='HandlingEdit', assetPath='.../MS_AMK9_Handling.MS_AMK9_Handling', page='Default')
#   AddGraphOutputs([{'name': 'Level', 'dataType': 'Float'}]); AddNodes([UE / Envelope Follower]); SetDefaults(Attack Time 0.001, Release Time 0.005)
#   Connect(Mixer.Out L -> Envelope Follower.In, Envelope Follower.Envelope -> Level); CommitBuilderToAsset('HandlingEdit')
#   s = AttachBuilderToAsset(builderName='ShotEdit', assetPath='.../MS_AMK9_Shot.MS_AMK9_Shot', page='Default')
#   AddGraphOutputs([{'name': 'WaveIndex', 'dataType': 'Int32'}]); Connect(Convert Bool to Int32.Int32 -> WaveIndex); CommitBuilderToAsset('ShotEdit')
