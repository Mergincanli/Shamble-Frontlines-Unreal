"""Read-only comparison of registered 8-bit PNG maps in an approved region."""
import argparse
import json
from pathlib import Path
import numpy as np
from PIL import Image


def read(path, modes):
    with Image.open(path) as image:
        if image.format != 'PNG' or image.mode not in modes or image.n_frames != 1:
            raise ValueError(f"{path} must be a single PNG in {modes}")
        with path.open('rb') as stream:
            stream.seek(24)
            if stream.read(1) != bytes([8]):
                raise ValueError(f"Expected 8-bit PNG channels in {path}")
        return np.asarray(image).copy()


def compare(mask, a, b):
    if a.shape != b.shape or a.shape[:2] != mask.shape:
        raise ValueError("Check dimensions and channel layout")
    count, peak, first = 0, 0, None
    for start in range(0, len(mask), 256):
        sl = slice(start, start + 256)
        delta = np.abs(a[sl].astype(np.int16) - b[sl])
        delta[~mask[sl]] = 0
        changed = np.any(delta, axis=-1)
        count += int(changed.sum())
        peak = max(peak, int(delta.max()))
        if first is None and changed.any():
            y, x = np.unravel_index(changed.argmax(), changed.shape)
            first = [int(x), start + int(y)]
    return dict(changed=count, max_channel_difference=peak, first_xy=first)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mask', type=Path)
    parser.add_argument('before', type=Path)
    parser.add_argument('after', type=Path)
    parser.add_argument('maps', nargs='+')
    args = parser.parse_args()
    if args.before.resolve() == args.after.resolve():
        parser.error("Use two distinct directories")
    raw = read(args.mask, ('L',))
    if not (raw == 255).any() or np.any((raw != 0) & (raw != 255)):
        parser.error("Provide a binary 0/255 grayscale PNG with a white region")
    mask = raw == 255
    rows = {}
    for name in args.maps:
        if Path(name).name != name or name in rows or not name.lower().endswith('.png'):
            parser.error("Use distinct PNG filenames without directories")
        a, b = [read(folder / name, ('RGB', 'RGBA')) for folder in (args.before, args.after)]
        rows[name] = compare(mask, a, b)
        del a, b
    print(json.dumps(dict(protected=int(mask.sum()), maps=rows), indent=2))
    return int(any(row['changed'] for row in rows.values()))


if __name__ == '__main__':
    raise SystemExit(main())
