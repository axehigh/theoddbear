# AGENTS.md

Static single-page site. No framework, no build step, no `package.json`, no tests, no CI. Everything is hand-edited and deployed as-is — do not introduce tooling, bundlers, or build output.

## Verifying changes

Open `index.html` directly in a browser — the site must work from `file://`, no dev server needed.

Quick checks: menu scrollspy highlights the current section; stat bars animate on scroll; `SOUND` toggle works (SFX off by default); pressing `C` anywhere increments the footer `CREDITS` counter.

## Hard constraints

- `js/main.js` must stay a classic non-module script (`<script src>`). ES modules break on `file://`.
- Keep JS dependency-free, ES5-style vanilla (IIFE, no imports); CSS stays one hand-written stylesheet.
- Deploy = upload the folder as-is to the PHP host's web root. No PHP or database exists today; don't assume a backend.

## Wiring gotchas (break silently if missed)

- **Stat bars**: bar width comes from the `data-value` attribute on each `.statbars li`, but the displayed number is a separate hardcoded `<span class="stat-num">`. Change both together or the number and bar disagree.
- **Scrollspy** (`js/main.js`): menu entries must be `<a class="menu-item" href="#existing-section-id">`. Entries whose `href` doesn't match a real ID are silently skipped. The sound toggle is a `<button>` and deliberately excluded.
- **SFX**: hover/click sounds only attach to elements with a `data-sfx` attribute. `#sfxToggle` has its own listener and toggles `aria-pressed`.
- **Warroom banner**: the `.warroom-banner` div in `index.html` is intentionally empty — the image is injected as a CSS background in `css/style.css`. Don't "fix" it with an `<img>`. Same for the `.crt` scanline overlay (decorative, `aria-hidden`).

## Assets

- `assets/img/gen/` — custom generated pixel art (JPGs). Note that `dungeon-bg.jpg` (page background) and `grimdark-banner.jpg` are referenced only from CSS, not from `index.html`.
- `assets/img/games/` — real app icons downloaded from Google Play (PNGs). Don't regenerate or replace with AI art. The `*-shot.png` variants exist but are currently unreferenced.
- Only external runtime dependency: Google Fonts CDN (`Press Start 2P`, `VT323`) — the site needs network access for fonts. Offline swap procedure is in `README.md`.

## Content

All copy lives in `index.html` (sections: `#career`, `#games`, `#warhammer`, `#contact`). See README's "Editing content" for the per-section map.
