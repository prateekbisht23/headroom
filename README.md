# Headroom

A room of 150 illustrated people who move to your music. Play a track, and the crowd nods on the kick, lifts on the hi-hat, braces for the drop and goes off when it lands. Mix, loop and hold the drop live from your keyboard.

**Live at [headroom.bishh.dev](https://headroom.bishh.dev)**

It is one HTML file using Canvas and Web Audio. There is no build step. One small server function handles SoundCloud sign-in, and everything else runs without it.

## Run it

```
python3 -m http.server 8000
```

Open http://localhost:8000.

## Controls

| Keys | What they do |
|---|---|
| `Space` / `Enter` | Play or pause / mix into the next track |
| `1` `2` `3` `4` | Crowd: jump, get low, open up, phones |
| `Q` `W` `E` `R` | Hold drop, loop roll, echo, riser |
| `A` `S` `D` `F` | Cut lows, mids, highs, or muffle. Tap to lock, hold for a moment |
| `Z` `X` `C` `V` | Clap, tom, crash, laser |
| `←` `→` | Filter sweep. `↑` or `↓` resets it |

Click someone in the crowd and they turn round.

## Playing songs

**Your own, privately.** Use **Add tracks** or drop audio files on the page. They are stored in your browser and are never uploaded.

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

## Connecting playlist services

Connecting copies song names and order into the queue. It does not bring in audio: Spotify and SoundCloud don't allow their music to be mixed by other sites, so each song needs your own file. Files are matched to songs by name.

| Service | What to set up | Where the key goes |
|---|---|---|
| Spotify | An app in the Spotify developer dashboard with your site's address as the redirect URI, ending in `/` | `spotifyClientId` in `services.json` |
| YouTube Music | A Google Cloud project with the YouTube Data API on, and a web OAuth client using the same redirect URI | `googleClientId` in `services.json` |
| SoundCloud | An app registered with a SoundCloud Artist Pro account | `SOUNDCLOUD_CLIENT_ID` and `SOUNDCLOUD_CLIENT_SECRET` as Vercel environment variables |

The two IDs in `services.json` are public by design. Never commit the SoundCloud secret.

Without any keys you can still paste a tracklist or open a CSV or M3U file.

## How it works

- Each track is analysed before it plays: tempo, beat grid, energy per bar and drops.
- The next track is blended in when tempos are within 8%. Otherwise a drum bridge moves from one tempo to the other.
- Tempo detection assumes a steady beat, so live drumming and tempo changes will drift.
