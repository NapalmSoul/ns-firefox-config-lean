# NapalmSoul's Firefox Config - Lean Version

Lean `user.js` for Firefox and Firefox-based browsers (Zen etc.) - faster rendering, better cache, GPU acceleration, HTTP/3 (mostly on by default now, but won't hurt). No privacy hardening, no feature removal, safe for default users.

The smol brother of [ns-firefox-config](https://github.com/NapalmSoul/ns-firefox-config)

## What's in here

- Progressive rendering - page starts drawing immediately rather than waiting for full load
- Full WebRender GPU acceleration - compiled shader caching to disk
- Cache resized to sane values - default media limit is 50KiB which kills audio streams (Bandcamp, SoundCloud, Spotify etc.), bumped to 100MiB
- HTTP/3 over QUIC - connection tuning for faster parallel resource loading
- Increased content process count for better tab parallelism

## Installation

Drop `user.js` into your Firefox profile folder and restart.

**Firefox (Linux):** `~/.mozilla/firefox/<PROFILE_FOLDER>/`
or
`~/.config/mozilla/firefox/<PROFILE_FOLDER_>/`

**Firefox (Windows):** `%APPDATA%\Mozilla\Firefox\Profiles\<PROFILE_FOLDER>\`

**Zen (Linux):** `~/.zen/<PROFILE_FOLDER>/`
or
`~/.config/zen/<PROFILE_FOLDER>/`

### End Notes

- Shader cache benefits build up over the first few launches
- `dom.ipc.processCount = 8` - lower this to match your core count if below 8, or push it higher if you have many-a-thread, keep `dom.ipc.processCount.webIsolated` at half the value of the `...processCount`
- Nothing here touches privacy settings, DRM, WebRTC or extensions

*Just like with the full version of this config - I might just be bothered to flesh this out with a neat little install script or something, maybe one day...*
