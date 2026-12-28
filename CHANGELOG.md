# Changelog

All notable changes to Heyra are documented here. Newest first.

## 2026-12-28

### Changed
- Heyra is on Mac, Windows and Linux: the download button picks your system, with the
  others and the Homebrew line in a menu beside it. The copy and llms.txt say so too.
- The page is much shorter: the orb, the scene, four points, one picture and four
  questions. The server has its own page at `/server`.

## 2026-11-02

### Changed
- The page: section titles larger and on their own row, one width for every
  section, "Run it on a server" with a host-it-yourself link, a GitHub button
  beside Download, and the text-only privacy section folded into the FAQ.

### Fixed
- On phones: the chevron, the Mac scene and the wave around the orb are centred.

## 2026-10-30

### Changed
- The model runs once on a second of silence before the server listens, so
  the first caller after a start doesn't wait for its first run.
- Static files carry `last-modified`, and a matching `if-modified-since` gets
  an empty 304. Fonts and pictures are cached for a week.
- The page: new branding, the orb's scroll journey, real app pictures, a
  rebuilt Bench, `/llms-full.txt`, and AI agents named in `/robots.txt`.

## 2026-10-20

### Added
- `/sitemap.xml`, and `/robots.txt` points to it, so search engines find the
  page without guessing. Both use the public address the build is given and
  stay neutral on a self-hosted server without one.
- The page declares its address for link previews (`og:url`).

## 2026-10-07

### Fixed
- On a phone, pressing the orb stuck on "Opening the microphone" and never
  asked for the microphone. A touch press cannot start audio, only lifting the
  finger can, and the page waited for it. The first press now opens the
  microphone and asks you to let go and hold again; after that holds record
  straight away.

### Changed
- The space bar talks only while the orb is on screen and nothing has focus,
  so it still scrolls the page and presses buttons.

## 2026-10-02

### Changed
- The page is set in a typewriter monospace (Courier Prime, served from Heyra
  itself) with more space between the heading, the stone, what it heard and
  the footer. The design is otherwise unchanged.

### Added
- MIT licence for the code. The image carries LICENSE and a NOTICE crediting
  NVIDIA's model and its CC BY 4.0 licence, and the page links both.

### Changed
- One simple way in: anyone gets a free allowance with no key (100 clips a day
  each, 1000 in total, 15 second clips), and optional keys get their own
  allowance, 30 second clips, the front of the queue and two places strangers
  cannot take. `KEYS`, `KEY_DAILY`, `FREE_PER_VISITOR` and `FREE_DAILY` replace
  the named client keys and the per-page origin list. Losing the keys can only
  ever fall back to the capped free allowance. The page asks for a key only
  when one is needed; a "Have a key?" link takes one at any time, and free
  recordings stop just short of 15 seconds.
- Nothing is tied to a particular site, and the README covers running it
  locally, in Docker and as the API alone.
- Fonts are served by Heyra itself, so the page makes no third-party requests
  and no longer waits on a font service to render.
- `/healthz` reports today's clip counts, free and keyed. `/llms.txt`
  describes the API for agents, and the page has share tags, structured data
  and a link to the code.
- Settings are checked at startup: a number out of range or empty, or a key
  setting with no keys, stops the server.
- Days reset at midnight UTC. A failed transcription, or a clip that is
  unreadable, too long or too short, does not count against the allowance.

### Fixed
- Simultaneous requests could all pass the daily allowance and the queue limit
  before any was counted. Allowances are now checked and reserved in one step,
  and at most eight requests are handled at once, uploads included. The key is
  checked and a place taken before any of the upload is read, which is capped
  at 6 MB and given up on after 20 seconds.
- A static file linked from outside the page's folder is not served, and a
  malformed address is a 404 rather than an error.
- The page keeps a pasted key as it is, apart from surrounding spaces, cannot
  start a second recording while the microphone is opening, and stops just
  short of 30 seconds.

### Removed
- The refused-key log line, a debugging aid from a one-off problem.

## [0.3.0] - 2026-09-28

### Added
- Web pages listed in `OPEN_ORIGINS` can call without a key, within a small
  allowance per visitor and per day, limited to 15 second clips.

## [0.2.0] - 2026-09-28

### Changed
- The ring around the button is a live level meter: each notch follows a band
  of your voice while you hold, and settles when you let go. A countdown
  appears only in the last five seconds.
- What Heyra heard appears large under the button, with earlier results
  quieter beneath it. Shorter messages throughout, and the code example folds
  away.
- The page keeps only the characters a key can contain when one is pasted.
- A refused key is logged by length and a short fingerprint, never the key
  itself.

## [0.1.0] - 2026-09-28

### Added
- Speech to text over HTTP: POST a short WAV and get the words back, in English
  or 24 other European languages, in about a quarter of a second for a 3 second
  clip. Each caller has its own key and daily allowance. Audio is never stored.
- A page to try it: hold the button, speak, and read what was heard and how
  long it took. It asks for a key once and keeps it in that browser.
