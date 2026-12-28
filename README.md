# Mehr als Tiere / Beyond the Animals

Website for the student project *Mehr als Tiere* (IHI Zittau, TU Dresden) at Tierpark Zittau.
Visitors scan a QR code at a station, read about a hidden ecosystem service, answer a quiz and download a postcard.

Live site: https://mehralstiere.github.io

## Where things are

| What | File |
|---|---|
| Start page: Discover the stations | `index.html` |
| Station 1 to 6: texts and quiz | `station-1/index.html` … `station-6/index.html` |
| Postcard page of each station | `station-1/postkarte/index.html` … |
| Station photos | `assets/img/station-1/foto.jpg` … |
| Map on the start page | `assets/img/karte.jpg` |
| Postcards (3 per station) | `assets/postcards/station-1-1.jpg` … `station-6-3.jpg` |
| Colours, fonts and layout | `assets/style.css` |
| Language switch, quiz, postcard carousel | `assets/station.js` |
| Fonts (DM Sans, DM Serif Display, DM Serif Text, SIL Open Font License) | `assets/fonts/` |

Each station has its own folder. The folder name is the web address:
`station-3/` → https://mehralstiere.github.io/station-3/

## How to change a text

1. Open the file on github.com, for example `station-3/index.html`.
2. Click the pencil icon (Edit).
3. Change only the words between the tags. Do not delete the `<` `>` tags or the quotation marks.
4. Click **Commit changes**. After 1 to 2 minutes the website shows the new text.

## How to add the German version

Next to each English text, add the same tag with `lang="de"` and the German text, for example:

```html
<p lang="en">Do you see the pile of dead wood?</p>
<p lang="de">Siehst du den Haufen aus totem Holz?</p>
```

As soon as a page has German text, the DE / EN switch appears and German becomes the default.
English is then reached with `?lang=en` at the end of the address.

## How to change a photo, the map or a postcard

Upload the new image with **the same file name** as the old one (Add file → Upload files → Commit changes).

- Station photos: landscape, about 1200 × 900 pixels, JPG.
- Postcards: A6 portrait, 1240 × 1748 pixels, JPG, ideally under 1 MB.

## Link to the project page on the TU Dresden website

The project introduction (Site 0) is on the TU Dresden website. Open `assets/station.js` and paste its
address into the line `var SITE0_URL = "";`. The "What are ecosystem services?" links then point there.
While the line is empty, those links are hidden.

## Data

The site is plain HTML, CSS and JavaScript. It sets no cookies, stores nothing and loads nothing from other servers.
