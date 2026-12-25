# Headroom

An illustrated crowd that moves to your music, in five venues. Play a track, and the crowd nods on the kick, lifts on the hi-hat, braces for the drop and goes off when it lands. Mix, loop and hold the drop live from your keyboard.

**Live at [headroom.bishh.dev](https://headroom.bishh.dev)**

It is one HTML file using Canvas and Web Audio. There is no build step and no server code.

## Run it

```
python3 -m http.server 8000
```

Open http://localhost:8000.

## Controls

| Keys | What they do |
|---|---|
| `Space` | Play or stop |
| `1` `2` `3` `4` | Crowd: jump, get low, open up, phones |
| `Q` | Chop: a gate opening and closing in time |
| `W` | Loop. Tap for 4 bars, tap again to halve it. Hold to repeat the current beat |
| `R` | Riser |
| `A` `S` `D` | Cut lows, mids, highs. Tap for a full cut, hold to cut gradually and leave it there, tap to undo |
| `F` `E` | Muffle and space. They work the same way as the cuts |
| `Z` `X` `C` `V` | Scratch, echo, rewind, boom |
| `5` `6` `7` `8` | Cue points A to D. Empty sets one on the beat, set jumps to it. `Shift` clears |
| `I` `O` `P` | Loop in, loop out, exit or go back into the loop |
| `[` `]` | Halve or double the loop |
| `←` `→` | Filter sweep. `↑` or `↓` resets it |

### The close-up waveform

A few bars at a time, for exact work. Drag the **In** and **Out** edges or a cue's flag to move them, drag the bar number strip inside a loop to move all of it, click to jump, and drag anywhere else to look around. Scroll or press `-` and `=` to zoom, from 1 beat to 32 bars.

`,` and `.` nudge whatever is selected by 5 ms, and `Shift` with them moves it a step. The step, and what edges snap to, is set by **Snap**: beat, ¼ beat or off. While stopped, clicking moves the needle without starting the song.

In the small overview, click to jump to a bar or drag across it to loop a section. Click a song in the queue to line it up, or click it twice to mix into it now.

Click someone in the crowd and they turn round.

## The venues

| Venue | The set |
|---|---|
| Underground | A low, dark room with people on every side of the booth, and steel ribs that light up on the beat |
| Rooftop | Golden hour over brick terraces, festoon lights and a folding table |
| Mountain | Sunrise on a grassy ledge, speakers on tripods, tents behind |
| Beach | Sunset over the sea, shade sails and a wooden booth |
| Submerged | The abstract teal room |

Each venue in `moods` holds its colours and layout; its drawing lives in `sets`.

## The crowd

Each bar of a song is checked for a beat you can feel, so people respond to what is playing:

- **No beat or a breakdown:** slow swaying and drifting. Waving starts with one person and spreads until a group is in sync.
- **A groove:** nodding, two-stepping, clapping, chatting.
- **The last eight bars before a drop:** they go still and watch, and hands start to rise.
- **The drop:** it spreads back from the booth. Heavy songs get headbanging, stomping and jumping; lighter ones get hands in the air.

Everyone has favourite moves, avoids repeating them, and sometimes copies a friend. Now and then a few people film, someone smokes or turns round to sing.

## Playing songs

**Your own, privately.** Open the **Library** and use **Add files**, or drop audio files on the page. Songs and playlists are stored in your browser and are never uploaded.

**For every visitor.** Put the audio in `tracks/` and list it in `tracks/tracks.json`:

```json
[
  { "file": "my-song.mp3", "title": "My song", "artist": "Me" },
  { "file": "other.mp3", "title": "Other", "bpm": 126, "firstBeat": 0.42 }
]
```

`bpm` and `firstBeat` (seconds to the first downbeat) are optional. Set them when detection gets a track wrong.

Only commit music you made, have permission to share, or that is licensed for redistribution. Credit the artist where the licence asks for it.

With no songs, the page plays three short demo tracks generated in code.

## Music from Audius

**Library → Find music** searches [Audius](https://audius.co) and shows only full songs whose Creative Commons licence allows changes, since a DJ mix changes a recording. Songs marked "All rights reserved" or "no derivatives" are left out. The artist, licence and a link are shown while a song plays.

Audio is streamed from Audius when needed and isn't stored. Pasting an Audius playlist link loads the songs in it that can be mixed.

Spotify, YouTube Music and SoundCloud aren't included because their rules don't let other apps mix their audio.

## How the mixing works

No server, and no AI unless you switch it on. Each song is analysed once in the browser: tempo, beat grid, musical key, loudness, energy per bar, phrases and drops. Then, while a song plays, the next mix is planned in the background.

- **Where to leave:** a phrase boundary just before the energy falls, after the song has had its time. Set this with Short, Normal or Full.
- **Where to enter:** lined up so the next song's strongest part arrives as the bass changes hands, skipping long intros.
- **When you pick a song:** it lines up as next and waits for a good exit, usually within 16 bars. If the current song is about to drop, thin out or end, its last few bars loop under the mix. Click the song again to mix straight away.
- **Tempo and key:** the next song is stretched to match without changing its pitch, then shifted by up to a semitone if that makes the keys agree. The tempo eases back afterwards.
- **Blend:** lows, mids and highs are handed over separately. Only one bassline plays at a time.
- **Drop swap:** builds up in one song and lands on the drop of the next.
- **Quick swap:** a short bass swap when the keys clash.
- **Bridge:** drums that move from one tempo to the other when songs are more than 8% apart.
- **Double drop:** both songs drop together, with the new one's bass and the old one's hook.

### Showpieces

Some moves are performed: the audio is built beforehand from the two real songs by moving a play position, as a hand moves a record. They work between songs that don't match, because the next song lands on its own big moment at its own tempo.

| Move | What happens |
|---|---|
| Backspin, record stop | The record is pulled back or stopped, silence, then the next song |
| Echo out | The song dissolves into echoes |
| Scratch | The next song's first hit is scratched over the current beat |
| Cue tease | The next song's hit is stabbed in and stuttered before it lands |
| Loop roll | A bar is halved again and again, climbing in pitch and moving to the next tempo |
| Tempo bend | The song is pitched to the next one's tempo until both run side by side |

Every move that could work gets a score for tempo, key, energy, how recently it was used and how long since the last big moment. The best one wins. **Settings → DJ style** sets how often it shows off.

**DJ picks** chooses the next song by where the set is (warming up, climbing, peaking or resting) and how well it mixes. Turn it off to play in your order.

Tempo detection assumes a steady beat, so live drumming and tempo changes will drift.

## AI mix (optional)

Off by default. **Settings → AI mix** downloads models once, keeps them in the browser, and runs them on the visitor's own device. Songs are never uploaded.

| Setting | What it adds | Download |
|---|---|---|
| Smart timing | [Beat This!](https://github.com/CPJKU/beat_this) finds beats and the first beat of each bar. Songs without a steady beat are cut in rather than blended | About 20 MB |
| Full AI mix | [HTDemucs](https://github.com/facebookresearch/demucs) splits the bars that overlap, so drums, bass, melody and vocals change over separately. A voice can be left alone before the change, or ride over the next beat. Needs WebGPU on a computer | About 200 MB more |

If a model can't load or a split isn't ready in time, the normal mixer carries on. Models come from Hugging Face ([beats](https://huggingface.co/Andremi/audioweb-models), [splitter](https://huggingface.co/timcsy/demucs-web-onnx)) and run with [ONNX Runtime Web](https://onnxruntime.ai) and [demucs-web](https://github.com/timcsy/demucs-web).
