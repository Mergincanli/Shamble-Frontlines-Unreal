# Leaper, Part 2: read the proof's foot controls and body at given frames from a COPY of Leaper_SOURCE.blend.
# Blender 5.2.3 in the background; the file is never saved. Armature space, metres, Blender axes (+X forward, +Y left).
#   blender.exe --factory-startup --disable-autoexec -b "<Leaper>\FBX\_work\Leaper_SOURCE.blend" --python read_proof_frames.py -- <out.json> 1 17 33 49 65
import bpy, sys, json, math
argv = sys.argv[sys.argv.index('--') + 1:]
OUT = argv[0]
frames = [int(a) for a in argv[1:]]
rig = bpy.data.objects['RIG_Leaper']
res = {'blender': bpy.app.version_string, 'action': rig.animation_data.action.name if rig.animation_data and rig.animation_data.action else None, 'frames': {}}
for f in frames:
    bpy.context.scene.frame_set(f)
    pb = rig.pose.bones
    row = {}
    for l in ['fl', 'fr', 'rl', 'rr']:
        row['ik_foot_' + l] = [round(c, 6) for c in pb['ik_foot_' + l].head]
        row['tip_' + l] = [round(c, 6) for c in pb['leg_%s_tip' % l].head]
    b = pb['body']
    row['body_head'] = [round(c, 6) for c in b.head]
    row['body_matrix_rows'] = [[round(c, 6) for c in r] for r in b.matrix]
    row['root_head'] = [round(c, 6) for c in pb['root'].head]
    row['root_matrix_rows'] = [[round(c, 6) for c in r] for r in pb['root'].matrix]
    res['frames'][f] = row
with open(OUT, 'w') as fh:
    json.dump(res, fh, indent=1)
