# Website: Office of Sri Alleti Maheshwar Reddy, MLA Nirmal

Live site: https://vinaygoud0708-ai.github.io/amr-website/

A static website in Telugu (default) and English. Every change pushed to `main` is tested, built and
published to GitHub Pages automatically. It also republishes every morning at 7 am to pick up new
YouTube uploads from his channel.

## Changing content

| To change | Edit |
|---|---|
| Opening film and its still pictures | `src/assets/video/opening.mp4` (wide), `opening-phone.mp4` (upright), `src/assets/img/opening.webp`, `opening-phone.webp`. Real footage only, slowed to 48%, from his full Maha Padayatra video (YouTube `cZLMrpXiyGc`): 1:33:00 crowd and flag, 47:27 him with the flags, 1:33:01 and 1:40:28 him waving. Timing: `src/assets/js/stage.js`, `src/assets/css/cinema.css` |
| Opening song | `src/assets/audio/theme.m4a`: 66 seconds of his campaign song (YouTube `8rn6qcBY9vQ`, from 0:10). The drums come in at 5.03 seconds, when he appears; the words of his name land on the next beats. A new song needs new times in `cinema.css` and `LOOP` in `sound.js` |
| Sound button, the song that fades out as the film is scrolled away, videos that play under the mouse | `src/assets/js/sound.js` |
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
