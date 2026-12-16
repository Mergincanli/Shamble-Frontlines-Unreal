# Leaper, Part 2 in Play, no captures: what the legs and the walk cost. The Leaper walks at 6 m/s (the most traces:
# two ProbeAhead lines of four samples, two ground traces for the feet in the air) while Unreal's stats are dumped
# to the log (stat dumpave over 120 frames); then the trace functions are timed one by one from Python, less the
# cost of calling a Blueprint function that does no trace.
import unreal, json, math, traceback, datetime, time
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/leaper_1215/'
LOG = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Logs/ShambleFrontlinesUnreal.log'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False
async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)
try:
    log0 = sum(1 for _ in open(LOG, encoding='utf-8', errors='replace'))
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    lp = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_class(None, '/Game/Shamble/Vehicles/Soviets/Leaper/BP_Leaper.BP_Leaper_C'))][0]
    lp.set_editor_property('bExternalInput', True, N)
    lp.set_actor_location_and_rotation(V(3200, 3400, 0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=90.0), False, True)
    lp.call_method('PlantFeet')
    await ticks(10)
    lp.set_editor_property('MoveY', 1.0, N)
    await ticks(40)
    for c in ('stat game', 'stat anim'):
        unreal.SystemLibrary.execute_console_command(w, c)
    await ticks(10)
    unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=120 -ms=0.0')
    t0 = time.time()
    while time.time() - t0 < 4.0:
        await asyncio.sleep(0.05)
    fps_frames = unreal.GameplayStatics.get_real_time_seconds(w)
    for c in ('stat game', 'stat anim'):
        unreal.SystemLibrary.execute_console_command(w, c)
    lp.set_editor_property('MoveY', 0.0, N)
    await ticks(30)
    # timed calls (Python's own call cost included, then taken off with a Blueprint call that does no trace)
    def timed(fn, args, n=2000):
        t = time.perf_counter()
        for _ in range(n):
            lp.call_method(fn, args)
        return (time.perf_counter() - t) / n * 1e3
    base = timed('FootGround', (0,))
    ground = timed('GroundAt', (lp.get_actor_location() + V(200, 300, 0), 0.0))
    probe = timed('ProbeAhead', (0, 1.0, 330.0))
    res['timed_ms'] = {'call_without_trace (FootGround)': round(base, 4), 'GroundAt (1 trace)': round(ground, 4), 'ProbeAhead to 330 cm (4 samples, 8 traces)': round(probe, 4),
                       'GroundAt_less_call': round(ground - base, 4), 'ProbeAhead_less_call': round(probe - base, 4)}
    res['walk_frame_traces_ms'] = round(2 * (probe - base) + 2 * (ground - base), 4)
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    lines = open(LOG, encoding='utf-8', errors='replace').read().splitlines()[log0:]
    keep = [l for l in lines if any(k in l for k in ('ControlRig', 'Control Rig', 'RigVM', 'Rig VM', 'AnimGraph', 'Anim Graph', 'Evaluate', 'Leaper', 'Blueprint', 'Trace', 'SceneQuery', 'Scene Query', 'Raycast', 'Game Thread', 'GameThread', 'Frame', 'Tick'))]
    res['stat_lines'] = keep[:400]
    res['log_lines_new'] = len(lines)
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(DOCS + 'cost_results.json', 'w'), indent=1, default=str)
RESULT = {k: (v if k != 'stat_lines' else v[:120]) for k, v in res.items()}
