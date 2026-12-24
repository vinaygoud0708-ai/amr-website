# Website: Office of Sri Alleti Maheshwar Reddy, MLA Nirmal

Live site: https://vinaygoud0708-ai.github.io/amr-website/

A static website in Telugu (default) and English. Every change pushed to `main` is tested, built and
published to GitHub Pages automatically. It also republishes every morning at 7 am to pick up new
YouTube uploads from his channel.

## Changing content

| To change | Edit |
|---|---|
| Opening scene: the flag, his cut-out, the crowd, the entrance | `src/pages/home.mjs`, `src/assets/js/stage.js`, `src/assets/js/flag.js`, `src/assets/css/cinema.css`, `src/assets/img/bjp-flag.svg`, `him.webp`, `stage-phone.webp` (upright screens), `stage-wide.webp`. How faint the big flag is: `alpha` in `stage.js` |
| Opening music | replace `src/assets/audio/theme.m4a`, or edit and run `python tools/theme.py path/to/ffmpeg`. Drum hits at 1.4, 2.2, 3.0 and 3.9 seconds match the name and caption |
| Sound button, music level, videos that play under the mouse | `src/assets/js/sound.js` |
| Poster caption and text, the fight, public service, causes, campaigns, Assembly sessions, journey | `content/leader.mjs` |
| Maha Padayatra section: text, reels, background loop | `content/padayatra.mjs` (video files in `src/assets/video/`) |
| “Among the people” wall and mosaic, “With national leaders” 3D gallery | `content/people.mjs` (photos come from `content/photos.mjs`; loops and full reels with sound from `src/assets/video/`) |
| Hand-picked videos and their titles | `content/videos.mjs` |
| Event photos and captions | `content/photos.mjs`, then `python tools/photos.py` |
| News reports (the ticker shows the newest) | `content/news.mjs` |
| Office hours, phone numbers, address, social accounts and follower counts | `content/office.mjs` |
| Nirmal works | `content/projects.mjs` |
| Schemes and CMRF | `content/schemes.mjs` |
| Mandals and departments | `content/lists.mjs` |

Text is written as `['English', 'Telugu']`. The build stops if the Telugu is missing.

Every news item and claim should link to a published source. New YouTube uploads appear on the Videos
page automatically with their YouTube title; to show one on the home page with a proper title in both
languages, add it to `content/videos.mjs`, then run `python tools/thumbs.py` for a sharp thumbnail.

## How complaints reach the office

There is no server or database. A form creates a ticket number on the citizen's own phone, and the
citizen then sends it to the office on WhatsApp or by calling. The page tells them the complaint is not
received until they do. Status tracking works only on the phone that created the ticket.

## Working on this computer

Needs Node.js. Build the site into `site/`:

```powershell
node src/build.mjs
```

View it at http://localhost:4173 (needs Python):

```powershell
python -m http.server 4173 -d site
```

Run the tests:

```powershell
node --test tests/core.test.mjs
```

`tools/photos.py` crops the original photos, which are not kept in this repository.
