# Royal India Ludo presentation

A 15-slide deck (16:9) on why Royal India Ludo stands apart from other Ludo games. The
built PDF is `dist/RoyalIndiaLudo-Presentation.pdf`.

- `deck.html` is the source: one `<section class="slide">` per slide, 1920 x 1080 each.
- `img/` holds the screenshots, all taken from the game itself (Ultra quality, development
  machine). The fight frames come from `--capture-test --finisher=garuda_dive` recorded with
  `--write-movie <dir>/f.png --fixed-fps 20` and a save with `tutorial_done=true`.
- `fonts/` holds Cinzel (the game's heading face) and Mukta, both under the SIL Open Font
  Licence. The Indian scripts use the Noto fonts in `godot/assets/fonts/`.

Rebuild the PDF from this folder (needs Node with Playwright and Chromium; make a `pv/`
folder first for the per-slide previews):

```
mkdir -p pv
node render.js "$PWD"
```

The script prints the fonts that loaded, any element that overflows its slide, and writes
`RoyalIndiaLudo-Presentation.pdf` here; copy it to `dist/`.
