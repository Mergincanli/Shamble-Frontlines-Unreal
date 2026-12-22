"""Foot contact check: how far does a planted foot slide, and what speed was a clip made for?

Two ways in, one calculation:
  check_clip(path, game_speed)   an Anim Sequence, read in the editor; nothing is played or changed
  analyse(samples, ...)          your own samples, for example from a Play check, or outside Unreal

Run it through the editor's Python tool:
    import importlib.util
    spec = importlib.util.spec_from_file_location('foot_check', r'<full path of this file>')
    fc = importlib.util.module_from_spec(spec); spec.loader.exec_module(fc)
    fc.check_clip('/Game/Shamble/Characters/Shared/Mannequins/Anims/Rifle/Jog/MF_Rifle_Jog_Fwd', game_speed=630)

What it measures: the ball bone of each foot (ball_l, ball_r). A foot is down while that bone is within contact_cm of
its lowest height, and planted while it also keeps still. "Still" in a clip means moving backward under the character at
the clip's own ground speed, so that speed is the one the clip was made for. In Play it means standing still in the world.

A foot that slides fast is not "still", so it never counts as planted. low_steps catches that one: how far each foot
travels over the ground while it is low, still or not. A clean step gives a few centimetres there, a wrong direction a metre.

It reads bones, not the sole, and it knows nothing about slopes. It finds the bad step; the eye judges the good one.
"""
import math

PX_PER_CM = 1.11   # on the ground at the game camera, 1920 x 1080


def _median(values):
    v = sorted(values)
    n = len(v)
    return 0.0 if not n else (v[n // 2] if n % 2 else 0.5 * (v[n // 2 - 1] + v[n // 2]))


def _velocities(rows):
    """Horizontal velocity at each sample, from its neighbours."""
    out = []
    for i in range(len(rows)):
        a, b = rows[max(0, i - 1)], rows[min(len(rows) - 1, i + 1)]
        dt = (b[0] - a[0]) or 1e-9
        out.append(((b[1] - a[1]) / dt, (b[2] - a[2]) / dt))
    return out


def analyse(samples, in_place, game_speed=None, contact_cm=3.0, still_cm_s=150.0, min_time=0.04):
    """samples: {'ball_l': [(t, x, y, z), ...], 'ball_r': [...]} in seconds and centimetres.

    in_place=True   positions relative to the character (a clip), X and Y in the clip's own axes
    in_place=False  positions in the world (Play)
    game_speed      cm/s he really moves at in the game; only for clips
    """
    feet = {}
    for foot, rows in samples.items():
        rows = sorted(rows)
        low = min(r[3] for r in rows)
        feet[foot] = [(r, v, r[3] <= low + contact_cm) for r, v in zip(rows, _velocities(rows))]
    out = {'contacts': [], 'low_steps': [], 'notes': []}
    gx = gy = made_for = 0.0            # velocity of the ground under the character
    if in_place:
        down = [v for rows in feet.values() for _, v, d in rows if d]
        gx, gy = _median([v[0] for v in down]), _median([v[1] for v in down])
        near = [v for v in down if math.hypot(v[0] - gx, v[1] - gy) <= still_cm_s] or down
        gx, gy = _median([v[0] for v in near]), _median([v[1] for v in near])
        made_for = math.hypot(gx, gy)
        out['made_for_cm_s'] = round(made_for, 1)
        if made_for > 5.0:
            out['travel_direction_deg'] = round(math.degrees(math.atan2(-gy, -gx)), 1)
            if game_speed:
                out['play_rate_for_game_speed'] = round(game_speed / made_for, 3)
    k = game_speed / made_for if game_speed and made_for > 5.0 else None
    for foot, rows in feet.items():
        runs, run, n_down, n_moving = [], [], 0, 0
        lows, low_run = [], []
        for r, _, d in rows:
            if d:
                low_run.append(r)
            elif low_run:
                lows.append(low_run)
                low_run = []
        if low_run:
            lows.append(low_run)
        for low_run in lows:
            if len(low_run) >= 3 and low_run[-1][0] - low_run[0][0] >= min_time:
                pts = [(r[1] - gx * r[0], r[2] - gy * r[0]) for r in low_run]
                out['low_steps'].append({'foot': foot, 'from_s': round(low_run[0][0], 3), 'to_s': round(low_run[-1][0], 3),
                                         'travel_cm': round(max(math.dist(a, b) for a in pts for b in pts), 1)})
        for r, v, d in rows:
            still = d and math.hypot(v[0] - gx, v[1] - gy) <= still_cm_s
            n_down += d
            n_moving += d and not still
            if still:
                run.append(r)
            elif run:
                runs.append(run)
                run = []
        if run:
            runs.append(run)
        runs = [r for r in runs if len(r) >= 3 and r[-1][0] - r[0][0] >= min_time]
        out['low_but_moving_' + foot] = round(n_moving / n_down, 2) if n_down else None
        if not runs:
            out['notes'].append(foot + ' never stands still: read low_steps')
        for run in runs:
            pts = [(r[1] - gx * r[0], r[2] - gy * r[0]) for r in run]       # the ground's travel taken out
            slide = max(math.dist(a, b) for a in pts for b in pts)
            row = {'foot': foot, 'from_s': round(run[0][0], 3), 'to_s': round(run[-1][0], 3),
                   'slide_cm': round(slide, 2), 'slide_px': round(slide * PX_PER_CM, 1)}
            if k is not None:           # the same step if the clip stays at play rate 1 while he moves at game_speed
                q = [(r[1] - gx * k * r[0], r[2] - gy * k * r[0]) for r in run]
                row['slide_at_rate_1_cm'] = round(max(math.dist(a, b) for a in q for b in q), 2)
            out['contacts'].append(row)
    out['contacts'].sort(key=lambda c: c['from_s'])
    out['low_steps'].sort(key=lambda c: c['from_s'])
    if out['low_steps']:
        out['worst_low_travel_cm'] = max(c['travel_cm'] for c in out['low_steps'])
    if out['contacts']:
        out['worst_slide_cm'] = max(c['slide_cm'] for c in out['contacts'])
    return out


def read_clip(anim, bones=('ball_l', 'ball_r'), rate=120.0):
    """Bone positions relative to the root, sampled by time. Needs the Unreal editor."""
    import unreal
    lib, ext = unreal.AnimationLibrary, unreal.AnimPoseExtensions
    length = lib.get_sequence_length(anim)
    options = unreal.AnimPoseEvaluationOptions()
    world = unreal.AnimPoseSpaces.WORLD             # the feet are taken relative to the root, so a locked root changes nothing
    n = max(2, int(round(length * rate)))
    samples = {b: [] for b in bones}
    for i in range(n + 1):
        t = length * i / n
        pose = ext.get_anim_pose_at_time(anim, t, options)
        root = ext.get_bone_pose(pose, 'root', world)
        for b in bones:
            p = unreal.MathLibrary.inverse_transform_location(root, ext.get_bone_pose(pose, b, world).translation)
            samples[b].append((t, p.x, p.y, p.z))
    keys = lib.get_num_keys(anim)                   # the root's own keys, before any lock
    a, b = (lib.get_bone_pose_for_frame(anim, 'root', k, False).translation for k in (0, keys - 1))
    move = b - a
    return samples, length, [round(v, 1) for v in (move.x, move.y, move.z)]


def check_clip(path, game_speed=None, **settings):
    """The report for one Anim Sequence, with its flags. Read-only."""
    import unreal
    anim = unreal.load_asset(path)
    samples, length, move = read_clip(anim)
    out = analyse(samples, True, game_speed, **settings)
    out.update({'clip': path, 'length_s': round(length, 3), 'keys': unreal.AnimationLibrary.get_num_keys(anim),
                'root_travel_cm': move, 'root_speed_cm_s': round(math.hypot(move[0], move[1]) / length, 1) if length else 0.0})
    for name in ('enable_root_motion', 'force_root_lock', 'additive_anim_type', 'rate_scale'):
        try:
            out[name] = str(anim.get_editor_property(name))
        except Exception:
            out[name] = 'not readable'
    return out
