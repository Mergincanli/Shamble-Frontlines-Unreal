# Runs the walk part of docs/tools/quarter/play_checks.py: lines 1-10 and 20-99 (Play start, input basis, walk()),
# then a list of walks, then the closing lines 194-207. Left out: lines 11-18 (temporary dummies placed in the editor
# level) and 106-193 (shots and sight lines).
# build(proj) gives the night's walks through House B plus a control walk at a wall (14 Dec 14:27).
# build(proj, WALKS_A, 'play_checks_walks_A.json') gives House A's front door (bay x 1040..1440, door centre x 1240,
# front face y 3200) plus a control walk at the closed bay to its right (x 1640).
# Returns the script text; the caller compiles it with top-level await allowed.
WALKS_B = [
    "    await walk('free_ground', (2600.0, 4300.0), (3100.0, 3800.0))",
    "    await walk('B_corner_in', (4600.0 + 120 - 212, 6200.0 - 120 + 212), (4600.0 + 120 + 283, 6200.0 - 120 - 283))",
    "    await walk('B_frontdoor_out', (5240.0, 5900.0), (5240.0, 6550.0))",
    "    await walk('B_frontdoor_in', (5240.0, 6550.0), (5240.0, 5900.0))",
    "    await walk('B_corner_out', (4600.0 + 120 + 283, 6200.0 - 120 - 283), (4600.0 + 120 - 212, 6200.0 - 120 + 212))",
    "    await walk('control_wall_B_front', (5640.0, 6500.0), (5640.0, 5900.0))",
]
WALKS_A = [
    "    await walk('free_ground', (2600.0, 4300.0), (3100.0, 3800.0))",
    "    await walk('A_frontdoor_in', (1240.0, 3550.0), (1240.0, 2900.0))",
    "    await walk('A_frontdoor_out', (1240.0, 2900.0), (1240.0, 3550.0))",
    "    await walk('control_wall_A_front', (1640.0, 3550.0), (1640.0, 2900.0))",
]


def build(proj, walks=None, result='play_checks_walks.json'):
    src = open(proj + 'docs/tools/quarter/play_checks.py').read().split('\n')
    assert src[98].strip().startswith('# House B origin'), src[98]
    assert src[99].strip().startswith("await walk('free_ground'"), src[99]
    assert src[103].strip().startswith("await walk('B_corner_out'"), src[103]
    assert src[193].strip() == 'except Exception:', src[193]
    body = src[0:10] + src[19:99] + (walks or WALKS_B) + src[193:]
    text = '\n'.join(body)
    text = text.replace("d = proj + 'Saved/QuarterUpdate/'", "d = proj + 'Saved/FollowUp_1214/'")
    text = text.replace("open(d + 'play_checks.json', 'w')", "open(d + '%s', 'w')" % result)
    assert 'Saved/FollowUp_1214/' in text and result in text
    return text
