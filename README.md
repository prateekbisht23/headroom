# Headroom

An illustrated crowd that moves to your music, in five venues. Play a track, and the crowd nods on the kick, lifts on the hi-hat, braces for the drop and goes off when it lands. Add filters, effects and an air horn from your keyboard while it mixes itself.

**Live at [headroom.bishh.dev](https://headroom.bishh.dev)**

The app is one HTML file using Canvas and Web Audio. There is no build step, no account, and your music never leaves your browser.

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
| `W` | Smart loop. Tap to loop the best 1, 2, 4 or 8 bars around where you are, tap again to leave. Hold to repeat the current beat |
| `R` | Riser |
| `A` `S` `D` | Cut lows, mids, highs. Tap for a full cut, hold to cut gradually and leave it there, tap to undo |
| `F` `E` | Muffle and reverb. They work the same way as the cuts |
| `Z` `X` `B` | Scratch the song that's playing, echo, rewind |
| `C` `V` | Air horn, wow |
| `←` `→` | Filter sweep. `↑` or `↓` resets it |

The waveform shows the whole song. Choruses are lit and a pin marks where the next mix starts. Click to jump.

Click a song in the queue to line it up next, or click it twice to mix into it now. **Cancel** takes it back.

Click someone in the crowd and they turn round.

Hold `3` to open up: the crowd backs off into a ring, turns to watch, and a few people dance inside it. Let go and everyone crashes back in.

## The venues

| Venue | The set |
|---|---|
| Underground | A low, dark room with people on every side of the booth, and steel ribs that light up on the beat |
| Rooftop | Golden hour on a brick-walled terrace, festoon lights, drinks and friends chatting |
| Sunrise | A mountain meadow after a hike: puffer jackets, beanies, a few backpacks, tents at the edges |
| Sunset | A beach party: swimwear, straw hats, drinks, a parasol and surfboards |
| Submerged | An underwater party: some masks and snorkels, bubbles, and a DJ in a diving helmet |

Each venue in `moods` holds its colours and layout; its drawing lives in `sets`.

## The crowd

Each bar of a song is checked for a beat you can feel, so people respond to what is playing:

- **No beat or a breakdown:** slow swaying and drifting. Waving starts with one person and spreads until a group is in sync.
- **A groove:** nodding, two-stepping, clapping, chatting.
- **The last eight bars before a drop:** they go still and watch, and hands start to rise.
- **The drop:** it spreads back from the booth. Heavy songs get headbanging, stomping and jumping; lighter ones get hands in the air.

Everyone has favourite moves, avoids repeating them, and sometimes copies a friend. Now and then a few people film, someone smokes or turns round to sing.

## Playing songs

**Straight away.** A new visitor gets the Headroom set: about 100 songs across hip hop, trap, R&B, house, techno and more. They come from Audius under Creative Commons licences and stream one at a time, so nothing is downloaded until it's about to play. The set steps aside once you queue five songs of your own, and stays in **Library → Headroom set**.

**Search** next to the Library button finds songs in the queue by title, artist, style or BPM. Enter picks the first match. **Clear queue** is in the Library.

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

Songs from Audius have an `aud` ID instead of a file, plus the licence, a link, and `an`: the beats, key and song structure worked out beforehand, so the page can plan mixes without downloading everything. Many are non-commercial licences, so replace those before using the site commercially. If an artist removes a song, it's skipped.

If Audius can't be reached, the page plays three short demo tracks generated in code.

## Music from Audius

**Library → Find music** searches [Audius](https://audius.co) and shows only full songs whose Creative Commons licence allows changes, since a DJ mix changes a recording. Songs marked "All rights reserved" or "no derivatives" are left out. The artist, licence and a link are shown while a song plays.

Audio is streamed from Audius when needed and isn't stored. Pasting an Audius playlist link loads the songs in it that can be mixed.

Spotify, YouTube Music and SoundCloud aren't included because their rules don't let other apps mix their audio.

## How the mixing works

There are two mixers. The standard one is on by default. The new one, which listens to its mixes before playing them, is in **Settings → New mixer**.

Everything runs in the browser, with no AI models unless you switch them on.

### The standard mixer

Each song is analysed once in the browser: tempo, beat grid, musical key, loudness, energy, phrases, singing and choruses. Then, while a song plays, the next mix is planned in the background.

- **Finding the chorus:** the backing that repeats every few bars is averaged away, which leaves the vocal. The stretches of vocal that come back later in the song are its choruses.
- **Where to leave:** after a chorus. Leaving inside one, or a few bars before one, costs so much that it only happens when nothing else is possible. **Settings → Song length** sets how many choruses play first.
- **On a loop:** when it helps, the last catchy bars loop while the next song comes in underneath.
- **Where to enter:** at a verse, a chorus or the run-up to one, so the new song's voice doesn't fight the old one.
- **When you pick a song:** it lines up as next and waits for a good exit. Click it again to mix straight away.
- **Tempo and key:** the next song is stretched to match without changing its pitch, then shifted by up to a semitone if that makes the keys agree. The tempo eases back afterwards.
- **Blend:** lows, mids and highs are handed over separately. Only one bassline plays at a time.
- **Drop swap:** as a chorus ends, builds up and lands on the big moment of the next song.
- **Quick swap:** a short bass swap when the keys clash.
- **Bridge:** drums that move from one tempo to the other when songs are more than 8% apart.

### Showpieces

Some moves are performed: the audio is built beforehand from the two real songs by moving a play position, as a hand moves a record. They work between songs that don't match, because the next song lands on its own big moment at its own tempo.

| Move | What happens |
|---|---|
| Backspin, record stop | The record is pulled back or stopped, silence, then the next song |
| Echo out | The song dissolves into echoes |
| Scratch | The next song's first hit is scratched over the current beat |
| Tempo bend | The song is pitched to the next one's tempo until both run side by side |

Every move that could work gets a score for tempo, key, energy, how recently it was used and how long since the last big moment. The best one wins. **Settings → DJ style** sets how often it shows off.

### Choosing the next song

This is how the standard mixer chooses. With **DJ picks** on, every song in the queue is listened to once in the background and compared on five things: tempo, the notes it uses, where the drums fall in a bar, how the sound is balanced, and energy. Then the best route through the whole queue is worked out, so an odd one out isn't left for a bad jump later. The song marked **AI pick** is next; hover over it to see why. Choosing a song yourself always wins, and turning DJ picks off plays in your order.

Chorus detection is a good guess, not a lyric sheet, and can miss one.

### The new mixer (still being tested)

It has no list of tricks. Fader positions, EQ, bass swap, blend length, loops, echo and tempo are all adjustable, and it searches for what suits the two songs. For each change of song it:

1. **Finds the drums.** It follows where the beat really lands through each song, and moves the bar line when the chords show it is in the wrong place.
2. **Tries things out.** A few thousand settings are scored on paper for clashing notes, doubled bass, overlapping voices, dips in volume and lost energy.
3. **Listens.** The best 14 are rendered as real audio and scored again. The winner is played.
4. **Keeps listening.** While the mix plays, it holds one bassline and one voice in front, evens out the volume, nudges drums that drift and leaves early if the songs don't get along.

**Choosing the next song.** With **DJ picks** on, the current song is tried against every song in the queue that hasn't played, the best three are rendered in full, and the winner is next. The queue shows "Best of 49" beside it; hover to see why. The first time, it listens to the whole queue in the background, which takes a minute or two for 50 songs, and it remembers the result.

**Learning your taste.** Rate a mix **Good** or **Bad** after it plays. After 8 ratings it starts to adjust, but only when that predicts ratings it hasn't seen better than its starting settings do. Ratings stay in your browser.

**Testing it.** [`blind.html`](blind.html) mixes the same 20 pairs of songs with both mixers and hides which is which. In the first round the new mixer won 9, lost 7 and tied 4, short of the 14 wins it needs to become the default. It has been reworked since and needs another round.

It needs a few seconds to plan a mix. If it runs out of time or can't start, the standard mixer takes over with plain moves only. It doesn't use Full AI mix yet.

## Known limits

- Songs are stored per browser and per address, so a library built on one address doesn't appear on another.
- Songs with soft or live drumming are harder to line up.
- Picking the right moment to change songs is still the weakest part of both mixers.

## AI mix (optional)

Off by default. **Settings → AI mix** downloads models once, keeps them in the browser, and runs them on the visitor's own device. Songs are never uploaded.

| Setting | What it adds | Download |
|---|---|---|
| Smart timing | [Beat This!](https://github.com/CPJKU/beat_this) finds beats and the first beat of each bar. Songs without a steady beat are cut in rather than blended | About 20 MB |
| Full AI mix | [HTDemucs](https://github.com/facebookresearch/demucs) splits the bars that overlap, so drums, bass, melody and vocals change over separately. A voice can be left alone before the change, or ride over the next beat. Needs WebGPU on a computer | About 200 MB more |

If a model can't load or a split isn't ready in time, the standard mixer carries on without it. Models come from Hugging Face ([beats](https://huggingface.co/Andremi/audioweb-models), [splitter](https://huggingface.co/timcsy/demucs-web-onnx)) and run with [ONNX Runtime Web](https://onnxruntime.ai) and [demucs-web](https://github.com/timcsy/demucs-web).

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `blind.html` | The blind test between the two mixers |
| `tracks/` | Songs that every visitor hears, listed in `tracks.json` |
