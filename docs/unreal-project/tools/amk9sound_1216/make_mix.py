# AMK-9 sound: the mix assets in /Game/Shamble/Audio/Mix.
# ATT_Gunshot, ATT_Foley (attenuation), CON_Gunshot (concurrency), SC_Weapons, SC_Foley (sound classes),
# SUB_Weapons (submix) with its limiter LIM_Weapons, RE_SmallRoom (reverb for the Indoor audio volumes).
import unreal, math
MIX = '/Game/Shamble/Audio/Mix'
at = unreal.AssetToolsHelpers.get_asset_tools()
log = []
def make(name, cls, factory):
    path = MIX + '/' + name
    if unreal.EditorAssetLibrary.does_asset_exist(path):
        return unreal.load_asset(path)
    a = at.create_asset(name, MIX, cls, factory)
    log.append(('created', name, a is not None))
    return a

# --- attenuation
def attenuation(name, inner, silent_at, lpf_from=None, non_spatial=None):
    a = make(name, unreal.SoundAttenuation, unreal.SoundAttenuationFactory())
    s = a.get_editor_property('attenuation')
    s.set_editor_property('attenuate', True)
    s.set_editor_property('spatialize', True)
    s.set_editor_property('attenuation_shape', unreal.AttenuationShape.SPHERE)
    s.set_editor_property('attenuation_shape_extents', unreal.Vector(inner, 0, 0))      # full volume inside this radius
    s.set_editor_property('falloff_distance', silent_at - inner)                       # silent at inner + falloff
    s.set_editor_property('distance_algorithm', unreal.AttenuationDistanceModel.NATURAL_SOUND)
    s.set_editor_property('d_b_attenuation_at_max', -60.0)
    if lpf_from is not None:                                                            # loses its highs from lpf_from
        s.set_editor_property('attenuate_with_lpf', True)
        s.set_editor_property('lpf_radius_min', lpf_from)
        s.set_editor_property('lpf_radius_max', silent_at)
        s.set_editor_property('lpf_frequency_at_min', 20000.0)
        s.set_editor_property('lpf_frequency_at_max', 1500.0)
    if non_spatial is not None:                                                         # unspatialized within this radius
        s.set_editor_property('non_spatialized_radius_start', non_spatial)
        s.set_editor_property('non_spatialized_radius_end', non_spatial)
    a.set_editor_property('attenuation', s)
    return a
att_gun = attenuation('ATT_Gunshot', 1500.0, 25000.0, lpf_from=4000.0, non_spatial=300.0)
att_foley = attenuation('ATT_Foley', 300.0, 3000.0)

# --- concurrency: at most 12, the farthest is dropped first
con = make('CON_Gunshot', unreal.SoundConcurrency, unreal.SoundConcurrencyFactory())
c = con.get_editor_property('concurrency')
c.set_editor_property('max_count', 12)
c.set_editor_property('limit_to_owner', False)
c.set_editor_property('resolution_rule', unreal.MaxConcurrentResolutionRule.STOP_FARTHEST_THEN_OLDEST)
con.set_editor_property('concurrency', c)

# --- the weapons submix, with a limiter, so a burst of shots never clips
limf = unreal.SoundSubmixEffectFactory()
try:
    limf.set_editor_property('sound_effect_submix_preset_class', unreal.SubmixEffectDynamicsProcessorPreset.static_class())
except Exception as e:
    log.append(('limiter factory', str(e)[:120]))
lim = make('LIM_Weapons', unreal.SubmixEffectDynamicsProcessorPreset, limf)
ls = lim.get_editor_property('settings')
ls.set_editor_property('dynamics_processor_type', unreal.SubmixEffectDynamicsProcessorType.LIMITER)
ls.set_editor_property('threshold_db', -1.0)
ls.set_editor_property('attack_time_msec', 1.0)
ls.set_editor_property('release_time_msec', 100.0)
ls.set_editor_property('look_ahead_msec', 3.0)
lim.set_editor_property('settings', ls)
sub = make('SUB_Weapons', unreal.SoundSubmix, unreal.SoundSubmixFactory())
sub.set_editor_property('submix_effect_chain', [lim])

# --- sound classes: weapons at 0 dB into SUB_Weapons; foley 8 dB under the shots
def sound_class(name, volume_db, submix=None):
    a = make(name, unreal.SoundClass, unreal.SoundClassFactory())
    p = a.get_editor_property('properties')
    p.set_editor_property('volume', round(10 ** (volume_db / 20.0), 4))
    if submix is not None:
        p.set_editor_property('default_submix', submix)
    a.set_editor_property('properties', p)
    return a
sc_w = sound_class('SC_Weapons', 0.0, sub)
sc_f = sound_class('SC_Foley', -8.0, sub)

# --- a small room's reverb, for the Indoor audio volumes over the houses
re = make('RE_SmallRoom', unreal.ReverbEffect, unreal.ReverbEffectFactory())
for k, v in (('density', 1.0), ('diffusion', 1.0), ('gain', 0.32), ('gain_hf', 0.6), ('decay_time', 0.4), ('decay_hf_ratio', 0.83),
             ('reflections_gain', 0.15), ('reflections_delay', 0.002), ('late_gain', 1.0), ('late_delay', 0.003)):
    try:
        re.set_editor_property(k, v)
    except Exception as e:
        log.append(('reverb', k, str(e)[:80]))

def read_att(a):
    s = a.get_editor_property('attenuation')
    return {k: str(s.get_editor_property(k)) for k in ('attenuation_shape_extents', 'falloff_distance', 'distance_algorithm', 'attenuate_with_lpf', 'lpf_radius_min', 'lpf_radius_max',
                                                       'non_spatialized_radius_start', 'non_spatialized_radius_end')}
RESULT = {'log': log, 'ATT_Gunshot': read_att(att_gun), 'ATT_Foley': read_att(att_foley),
          'CON_Gunshot': {k: str(con.get_editor_property('concurrency').get_editor_property(k)) for k in ('max_count', 'resolution_rule')},
          'LIM': {k: str(lim.get_editor_property('settings').get_editor_property(k)) for k in ('dynamics_processor_type', 'threshold_db', 'attack_time_msec', 'release_time_msec', 'look_ahead_msec')},
          'SUB_chain': [x.get_name() for x in sub.get_editor_property('submix_effect_chain')],
          'SC_Weapons': [sc_w.get_editor_property('properties').get_editor_property('volume'), str(sc_w.get_editor_property('properties').get_editor_property('default_submix'))],
          'SC_Foley': [sc_f.get_editor_property('properties').get_editor_property('volume'), str(sc_f.get_editor_property('properties').get_editor_property('default_submix'))],
          'RE': {k: round(re.get_editor_property(k), 3) for k in ('decay_time', 'gain', 'density')}}
