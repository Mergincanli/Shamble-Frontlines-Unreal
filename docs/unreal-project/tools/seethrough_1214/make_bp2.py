# BP_SeeThrough, step 2: the material swap (SwapFrom -> SwapTo while he is inside), the stairwell left out of the pieces,
# CutHeightCm live while playing, and MF_SeeThrough showing back faces only on cut pieces.
import unreal
F = '/Game/Shamble/Core/SeeThrough'
BPP = F + '/BP_SeeThrough'
BP = BPP + '.BP_SeeThrough'
KIT = '/Game/Shamble/Level-Kit/Structures/Townhouse/Materials/'
T = 'BlueprintToolsets.BlueprintToolset.'
log = []
out = {}

async def c(tool, **kw):
    try:
        await call_tool(T + tool, **kw)
    except Exception as e:
        log.append((tool, kw.get('variableName') or kw.get('graphName'), str(e)[:200]))

bp = {'refPath': BP}
M = 'See-through|Materials'
await c('AddObjectVariable', blueprint=bp, variableName='SwapFrom', objectClass={'refPath': '/Script/Engine.MaterialInterface'}, options={'category': M, 'containerType': 'Array', 'tooltip': 'Kit materials. While he is inside, every static mesh wearing one of these wears the same-numbered SwapTo copy instead.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='SwapFrom', bInstanceEditable=True)
await c('AddObjectVariable', blueprint=bp, variableName='SwapTo', objectClass={'refPath': '/Script/Engine.MaterialInterface'}, options={'category': M, 'containerType': 'Array', 'tooltip': 'The see-through copies (MI_*_SeeThrough: masked, two-sided, switch SeeThrough on), one per SwapFrom entry, same order.'})
await c('SetVariableInstanceEditable', blueprint=bp, variableName='SwapTo', bInstanceEditable=True)
st = 'See-through|State'
await c('AddObjectVariable', blueprint=bp, variableName='SwapMeshes', objectClass={'refPath': '/Script/Engine.MeshComponent'}, options={'category': st, 'containerType': 'Array'})
await c('AddVariable', blueprint=bp, variableName='bSwapped', typeName='Boolean', options={'category': st})
await c('AddVariable', blueprint=bp, variableName='AppliedCut', typeName='Float', options={'category': st})
for g in ['CollectSwap', 'SetSwap']:
    await c('AddFunctionGraph', blueprint=bp, graphName=g, flags={'category': 'See-through'})

src = open('D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1214/seethrough.dsl', encoding='utf-8').read()
try:
    r = await call_tool('BlueprintToolsets.BlueprintDslToolset.Write', assetPath=BPP, dsl=src)
    out['write'] = str(r.get('warnings') if isinstance(r, dict) else r)[:1500]
except Exception as e:
    out['write_error'] = str(e)[:2500]
try:
    r = await call_tool(T + 'CompileBlueprint', blueprint=bp)
    out['compile'] = str(r)[:1500]
except Exception as e:
    out['compile_error'] = str(e)[:1500]

mq = unreal.load_asset(KIT + 'M_Kit_Quarter'); mr = unreal.load_asset(KIT + 'M_Kit_QuarterRoof')
iq = unreal.load_asset(F + '/MI_Kit_Quarter_SeeThrough'); ir = unreal.load_asset(F + '/MI_Kit_QuarterRoof_SeeThrough')
cdo = unreal.get_default_object(unreal.load_asset(BPP).generated_class())
cdo.set_editor_property('SwapFrom', [mq, mr]); cdo.set_editor_property('SwapTo', [iq, ir])
w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
inst = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_asset(BPP).generated_class())]
for a in inst:
    a.set_editor_property('SwapFrom', [mq, mr]); a.set_editor_property('SwapTo', [iq, ir])
out['inst'] = [(a.get_actor_label(), [m.get_name() for m in a.get_editor_property('SwapFrom')], [m.get_name() for m in a.get_editor_property('SwapTo')], a.get_editor_property('CutHeightCm'), [o.get_actor_label() for o in a.get_editor_property('StairOpenings')]) for a in inst]
out['cdo'] = ([m.get_name() for m in cdo.get_editor_property('SwapFrom')], cdo.get_editor_property('Params').get_name() if cdo.get_editor_property('Params') else None)

# MF: back faces only on a cut piece
mf = unreal.load_asset(F + '/MF_SeeThrough')
cu = unreal.find_object(None, mf.get_path_name() + ':MaterialExpressionCustom_0')
out['custom_found'] = cu is not None
if cu:
    code = cu.get_editor_property('code')
    new = code.replace('// 3 Back faces only where something can be clipped: they fill the cut so it reads solid', '// 3 Back faces only on a cut piece: they fill the cut so it reads solid')
    new = new.replace('float showBack = (cutOn > 0.5 || circOn > 0.5) ? 1.0 : 0.0;', 'float showBack = cutOn;')
    out['code_changed'] = new != code
    cu.set_editor_property('code', new)
    mf.set_editor_property('description', "See-through cut for the kit, used by MI_Kit_Quarter_SeeThrough and MI_Kit_QuarterRoof_SeeThrough (switch SeeThrough on). Opacity Mask: 0 above the piece's cut height (Custom Primitive Data 1 = cut Z + 100000, 0 = no cut) and inside the circle around the soldier (MPC_SeeThrough), unless Custom Primitive Data 2 is 1. Back faces show only on a cut piece (Cap = 1), so the cut reads solid. In the shadow pass nothing is clipped.")
    unreal.MaterialEditingLibrary.update_material_function(mf)
RESULT = {'log': log, **out}
