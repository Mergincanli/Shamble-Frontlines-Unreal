# Measure and listen

Three witnesses, in this order: the numbers, the picture, your ear. Mustafa's ear decides. If two witnesses disagree, say so in the report.

## 1. The check

```
python scripts\sound_check.py A.wav B.wav C.wav --as shot --sheet check.png --first 0.3 --listen listen.wav
```

`--as` is shot, far, tail, foley, impact, loop, ui or music. It prints what to **FIX** (clipping, clicks, silence in front, an open seam) and what to **LOOK AT**. The first list has to be empty. The second is a question: answer it in the report or change the sound. Then open `check.png` and look.

| Number | What it tells | Start here |
|---|---|---|
| Peak | Room before clipping | -1.7 dB for a shot, lower for quiet kinds |
| Loudest 400 ms (LUFS) | How loud it feels. Compare only the same kind | Beside its neighbours in the table of its guide |
| First 10 ms over 20 to 60 ms | Punch | 6 dB or more for a shot |
| Steepest fall in 0.1 s | A shot that is cut off | Under 18 dB for a finished shot |
| Above -20, -40, -60 dB | How long it rings | -20 dB before the next shot starts |
| Energy per band | Thin, muddy, a drum | See the guns guide |
| Starts at | Delay the player feels | Under 10 ms |

- Loudness counts mono as one speaker, so the same sound in stereo reads 3 dB higher. Compare mono with mono.
- "Little punch" is right for a far shot, wrong for a close one. The limits are starting points from this project's own files; change them here when Mustafa's ear says otherwise.
- Checked against FFmpeg on six files on 23 December 2026: loudness within 0.1 dB, true peak within 0.2 dB.

In the picture: the crack is a thin bright line over the full height, the dip a dark gap after it, the boom a bright block low down. An echo shows as repeats that lose their top. A flat bright bar all the way to the end means noise that was never faded.

## 2. What you can hear

You take sound in and give only text back. So you can hear files, and you can make sound only through code.

**A file Mustafa attaches** in the message is heard directly. This is the surest way.

**A file on the disk** is not heard by reading or opening it. Send it to yourself as sound:

1. Make the listening copy with `--listen`: mono, 24 kHz, everything in one clip with gaps, 20 s at most, and it refuses a silent file.
2. If you have a JavaScript tool with `nodeRepl.emitAudio`, run this. The tool's own description has the final word on the form it takes.

```js
{
  const fs = await import('node:fs');
  const b = fs.readFileSync(String.raw`D:\ChetGTP\outputs\Sounds\_work\listen.wav`);
  const ok = b.length > 4844 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 36, 40) === 'data'
    && b.readUInt16LE(22) === 1 && b.readUInt32LE(24) === 24000 && b.readUInt32LE(40) === b.length - 44 && b.length < 960100;
  let top = 0; for (let i = 44; ok && i + 1 < b.length; i += 2) top = Math.max(top, Math.abs(b.readInt16LE(i)));
  if (top < 100) throw new Error('Not a safe clip. Nothing was sent.');
  await nodeRepl.emitAudio('data:audio/wav;base64,' + b.toString('base64'));
}
```

3. Without that tool, ask Mustafa to drag `listen.wav` into the chat.

**The danger:** an empty or broken clip can block a chat for good, because it is sent again with every message (openai/codex issue 67774). So:
- send only what passed the check above, never the raw output of another program;
- first time on this PC: try it in a throwaway chat, with one clip of 2 s;
- keep one chat under about 2 minutes of sound in total. Somebody's chat was blocked after 215 s of good clips;
- write down what matters (files, picks, settings) before you send sound in a long chat.

## 3. How far to trust your ear

Tests and OpenAI's own guide agree: order and rough timing of clear sounds go well, quiet details are missed, and descriptions come out loose. Nothing shows that you can judge loudness, punch or taste.

- **Good for:** is something wrong (click, hum, wrong order, a missing layer), which of two is duller, longer or closer, does a file match its name.
- **Not for:** "it sounds great", "more satisfying", "like the reference". Leave those to Mustafa.
- **Test yourself.** Have a script put two versions into the listening copy in a random order that you don't see. Say which is which, then look. If you can't tell them apart, say that, because it may mean that the change is too small.
- Say what you heard and what you measured as two separate things. "I could not hear this" is a good answer.

## 4. The page for Mustafa

```
python scripts\listening_page.py SP70_shot.html A.wav B.wav C.wav --title "SP-70 shot" --every 0.5 --together "Outside=A.wav+Echo.wav"
```

One file with big buttons, the waveforms on one scale, all versions equally loud, and a Pick button that writes his answer. Three versions at most, with one clear difference between them that the file name says: `_A_sharp`, `_B_heavy`. Add the sound that is in the game now as the first row, so he can hear what changed.
