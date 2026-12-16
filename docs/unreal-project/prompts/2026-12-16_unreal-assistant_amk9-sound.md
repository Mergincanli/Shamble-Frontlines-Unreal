Save this prompt word for word as docs/prompts/2026-12-16_unreal-assistant_amk9-sound.md before you start.

Read docs/README.md first, then docs/HANDOFF.md, the top of docs/CHANGELOG.md, WEAPON_AMK9.md and WEAPON_FIRE_BLUEPRINTS.md. Astra works in this editor too, so reload from disk anything you change.

Task: the AMK-9's sounds: its shot, its bolt, and a reload that loads one round at a time. The reload doesn't exist yet, so build it too. Its sounds must stay in time with the reload at any speed, because an active reload will later make it faster partway through.

Budget: about 2 hours, at most 4 captures. If a step needs C++, a new plugin, a project-wide setting or anything beyond this task, stop and ask me first. You can't hear the result, so measure what you can and leave the listening to me (point 9).

Files, read-only: D:\ChetGTP\outputs\Sounds
- AMK9-Shot.wav (4.9 s: a heavy thump and a long echo tail) and AMK9-Shot-Short.wav (3.4 s: more crack, a shorter tail). Both 48 kHz stereo.
- Springfield_01_Reload_Set: 01_Start (the bolt opens), 02_Casing (the spent case drops and bounces), 03_Fill_A and 03_Fill_B (a round pushed in: two takes, so repeated rounds don't sound the same), 04_End (the bolt closes). Ignore Reload_Full_A and _B, except as the timing reference below.
- Leave the other files in that folder alone.

1. Import into /Game/Shamble/Audio/Weapons/AMK9, and add the Audio folder to FOLDERS.md: SW_AMK9_Shot, SW_AMK9_Shot_Short, and the five reload pieces as SW_AMK9_Reload_01_Start, _02_Casing, _03_Fill_A, _03_Fill_B and _04_End. Load them so the first shot plays without delay. Mix and attenuation assets go in /Game/Shamble/Audio/Mix.

2. Hear the game from the soldier, not from the camera. The camera hangs 42.5 m away, so by default every sound would be far off. Put the audio listener on the soldier at eye height (165 cm), turned with the camera's yaw, so left on screen is left in the ears. In a vehicle it follows him.

3. The shot: MS_AMK9_Shot, a MetaSound played at the rifle's Muzzle socket on every shot, in the same frame as the tracer.
   - Outdoors AMK9-Shot; inside a building AMK9-Shot-Short, with the room's reverb on top. Inside means the muzzle is in an Audio Volume tagged Indoor. Put one over House A and one over House B in Lvl_Design_01, with a small room's reverb.
   - A little variety per shot: pitch ±2%, volume ±1 dB.
   - Attenuation ATT_Gunshot: full volume to 15 m, silent at 250 m, losing its highs from 40 m. Within 3 m of the listener it plays unspatialized, so your own shot sounds full and centred.
   - Concurrency CON_Gunshot: at most 12 at once, dropping the farthest first. Sound class SC_Weapons, with a limiter on its submix so a burst of shots never clips.

4. The handling sounds: one MetaSound, MS_AMK9_Handling, on an audio component on the rifle, with one trigger per piece: BoltOpen, Casing, Fill and BoltClose. Fill alternates A, B, A, B, starting with A at each reload, with pitch ±1.5%. Stopping it cuts its sounds within 30 ms. Attenuation ATT_Foley: full to 3 m, silent at 30 m, so enemies nearby can hear a reload. Sound class SC_Foley, 8 dB under the shots.

5. The bolt after each shot: while the rifle has rounds left, the existing 1.2 s wait (bBoltBusy, BoltTimeS) plays BoltOpen at 0.10 s, Casing at 0.77 s and BoltClose at 0.90 s, so the bolt locks as the rifle is ready again. Keep these as fractions of BoltTimeS, so they move with it. A switch, BoltCycleSounds, on.

6. Ammo and the reload: a magazine of 5, reserve unlimited for now. R reloads (IA_Reload in IMC_Default). An empty rifle reloads on its own, 0.3 s after the last shot. R during the bolt's 1.2 s waits until the bolt is done; R with a full magazine does nothing.
   - The reload is one clock that runs at ReloadRate (1.0), not a set of separate timers. Its events, in seconds from the start at rate 1.0, taken from Reload_Full_A:
     - BoltOpen at 0.00.
     - Casing at 0.67, only when a fired case is in the chamber, that is after the last round was fired.
     - Fill for the first round at 1.44, then one every 0.45 s for each further missing round. Each round counts when the thumb pushes it in, 0.16 s after its Fill starts.
     - BoltClose 0.43 s after the last Fill.
     - Ready 0.30 s after BoltClose: the rifle can fire again.
     - From empty that's 3.97 s; for one round, 2.17 s.
   - SetReloadRate can be called at any moment, and everything still to come moves with it. Also add JumpToBoltClose, for a later rule that ends a reload early. The sounds hang on these events, so they can't drift from the reload.
   - Broadcast every event (OnReloadEvent: name, round number), so the active reload bar, the HUD and a reload animation can follow the same clock later.
   - Clicking fire during a reload: the round being pushed still goes in, then BoltClose, then he can fire. Getting into a vehicle cancels the reload: the rounds already in stay, and the sounds stop.
   - Test hook, switch DebugActiveReload, on: pressing R again during a reload sets ReloadRate to 1.5 for the rest, standing in for a perfect active reload.
   - Keep all these numbers in one place, a data asset DA_AMK9_Handling, and build the clock so the next weapon can reuse it with its own events.

7. A small temporary ammo readout at the bottom right ("4 / 5"), for testing. No reload animation yet: he keeps his pose and can't fire while reloading.

8. Check in Play, and report the numbers:
   - A log of every event with its time, for a reload from empty at rate 1.0, with 2 rounds missing, and from empty with the R-again hook after round 2. Each event within one frame of the table; after the hook the rest runs 1.5 times as fast.
   - The Fill order: A, B, A, B, A.
   - Fire during a reload, and get into the Hornet during a reload: nothing keeps playing.
   - The listener's position and rotation in Play, on foot and in the Hornet.
   - In and out of House B: Short inside, the full shot outside.
   - Voices and audio cost (stat audio) while firing as fast as the rifle allows.

9. Leave a short listening checklist in the doc for me: the shot outdoors and indoors, the bolt between shots, a full and a partial reload, the R-again hook, and a shot heard from 50 m and from 150 m.

Don't change: the comic look, the camera, vision, see-through, the aim line, the Hornet, BoltTimeS, DamagePerShot and RangeCm. The soldier only gets the listener and the reload key.

Write it down: docs/WEAPON_AMK9_SOUND.md (the files, MetaSounds, mix, the listener, the reload clock with its event table and how to change it, how to give the next weapon its own events, what's open) and an entry on top of docs/CHANGELOG.md.

When you're done, save every changed asset.
