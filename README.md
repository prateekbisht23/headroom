# Headroom

A room of 150 illustrated people who move to your music. Play a track, and the crowd nods on the kick, lifts on the hi-hat, braces for the drop and goes off when it lands. Mix, loop and hold the drop live from your keyboard.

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
| `Space` / `Enter` | Play or stop / mix into the next track |
| `1` `2` `3` `4` | Crowd: jump, get low, open up, phones |
| `Q` `W` `E` `R` | Chop, loop the current beat, space (reverb), riser |
| `A` `S` `D` `F` | Cut lows, mids, highs, or muffle. Tap to lock, hold for a moment |
| `Z` `X` `C` `V` | Crowd woo, clap along, siren, air horn |
| `←` `→` | Filter sweep. `↑` or `↓` resets it |

Click someone in the crowd and they turn round.

## The crowd

Each person picks from about 30 moves and changes every few bars. The mix of moves follows the music: waving, swaying and lighters in a breakdown, nodding and two-stepping in a groove, jumping at a peak, headbanging when it gets heavy. Now and then someone smokes, turns round to sing or gets lifted onto shoulders.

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
- **Cut:** a filtered, reverberating cut when you ask for a far-off song by hand.

Tempo detection assumes a steady beat, so live drumming and tempo changes will drift.

## AI mix (optional)

Off by default. The **AI mix** button downloads models once, keeps them in the browser, and runs them on the visitor's own device. Songs are never uploaded.

| Setting | What it adds | Download |
|---|---|---|
| Smart timing | [Beat This!](https://github.com/CPJKU/beat_this) finds beats and the first beat of each bar. Songs without a steady beat are cut in rather than blended | About 25 MB |
| Full AI mix | [HTDemucs](https://github.com/facebookresearch/demucs) splits the bars that overlap, so drums, bass, melody and vocals change over separately. Needs WebGPU on a computer | About 200 MB more |

If a model can't load or a split isn't ready in time, the normal mixer carries on. Models come from Hugging Face ([beats](https://huggingface.co/ashudesai/songbird-models), [splitter](https://huggingface.co/timcsy/demucs-web-onnx)) and run with [ONNX Runtime Web](https://onnxruntime.ai) and [demucs-web](https://github.com/timcsy/demucs-web).
