# The Odd Bear — oddbjorn.no

Personal website for Oddbjørn Lona: IT application architect, indie game
developer (RPG Encounter, Blaze Knight, Commander Viper, Deep Space Zero,
Shellstorm, Bladeheart) and Warhammer 40k / tabletop RPG hobbyist.

## Structure

```
index.html        # single-page arcade site, no build step
css/style.css     # retro arcade styling (CRT scanlines, pixel fonts)
js/main.js        # 8-bit SFX (WebAudio, off by default), scrollspy,
                  # animated stat bars, insert-coin easter egg (press C)
assets/img/gen/   # custom-generated pixel art (bear knight, dungeon,
                  # grimdark banner, game-vault chest)
assets/img/games/ # real icons downloaded from Google Play
```

## Fonts

"Press Start 2P" and "VT323" load from Google Fonts CDN. If you want the site
fully offline-capable, download the two font files into `assets/fonts/` and
swap the `<link>` in `index.html` for `@font-face` rules.

## Deploying

Static files only — upload the whole folder to your PHP host's web root
(e.g. `oddbjorn.no`). No PHP or database is required; `index.html` is served
as-is. If you later want a guestbook or visitor counter, a small PHP script
plus a MySQL table can be added without touching the existing files.

## Editing content

- Career/stats: `#career` section in `index.html` (stat bar values live in
  the `data-value` attributes).
- Games: `#games` section — card links go to Google Play listings.
- Contact links: `#contact` section.
