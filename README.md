# Mehr als Tiere / Beyond the Animals

Station pages for the student project *Mehr als Tiere* (IHI Zittau, TU Dresden) at Tierpark Zittau.
Visitors scan a QR code at a location, read about a hidden ecosystem service, answer a quiz and download a postcard.

Live site: https://mehralstiere.github.io

## Where things are

| What | File |
|---|---|
| Station 4 (wooded slope): texts and quiz | `station-4/index.html` |
| Station 4: postcard page | `station-4/postkarte/index.html` |
| Photos | `assets/img/station-4/` |
| Postcards | `assets/postcards/` |
| Link to the project start page (site 1, TUD) | `assets/station.js`, line `var SITE1_URL = ...` |
| Colours and layout for all pages | `assets/style.css` |

Each station has its own folder. The folder name is the web address:
`station-4/` → https://mehralstiere.github.io/station-4/

## How to change a text (no coding needed)

1. Open the file on github.com, for example `station-4/index.html`.
2. Click the pencil icon (Edit) at the top right.
3. Change only the words between the tags. Every text appears twice:
   `lang="de"` is German, `lang="en"` is English. Change both.
4. Scroll down and click **Commit changes**.
5. After 1 to 2 minutes the website shows the new text.

Do not delete the `<` `>` tags or the quotation marks around attributes.

## How to change a photo or postcard

1. Open the folder (for example `assets/postcards/`).
2. Click **Add file → Upload files** and upload the new image with **the same file name** as the old one.
3. Click **Commit changes**.

## How to add a new station

1. Copy the folder `station-4` (open each file, copy the text, and create the new file under `station-5/index.html` and `station-5/postkarte/index.html`).
2. Change the texts, the quiz and the image names.
3. Add a line for the new station in `index.html`.

## Privacy

The site stores nothing and collects nothing: no cookies, no tracking, no external fonts or scripts.
The language switch only adds `?lang=en` to the web address.
