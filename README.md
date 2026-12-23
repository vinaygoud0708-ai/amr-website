# Website: Office of Sri Alleti Maheshwar Reddy, MLA Nirmal

Live site: https://vinaygoud0708-ai.github.io/amr-website/

A static website in English and Telugu. Every change pushed to `main` is tested, built and published
to GitHub Pages automatically.

## Changing content

| To change | Edit |
|---|---|
| Office hours, phone numbers, address, social accounts | `content/office.mjs` |
| Projects | `content/projects.mjs` |
| News, press releases, tour photos | `content/news.mjs` |
| Schemes and CMRF | `content/schemes.mjs` |
| Mandals and departments | `content/lists.mjs` |

Text is written as `['English', 'Telugu']`. The build stops if the Telugu is missing.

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
