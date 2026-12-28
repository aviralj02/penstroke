<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/icon-dark.svg">
  <img src="src/app/icon.svg" alt="Penstroke logo" width="72" height="72">
</picture>

<br>
<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
  <img src=".github/assets/logo-light.svg" alt="Penstroke" width="420">
</picture>

<br>

**Sign your name. Get an SVG that signs it back.**

[**Try it live**](https://sign.heyaviral.com) · [Features](#features) · [Use your signature](#use-your-signature) · [Handwriting](#handwriting) · [Run it](#run-it) · [How it works](#how-it-works)

<br>

<img src=".github/assets/app.png" alt="Penstroke with the name Ada Lovelace written in blue handwriting" width="760">

</div>

<br>

Penstroke is a small signature studio for the browser. Draw your signature or type your name, watch it being written, then save it as an animated SVG or a clear PNG.

The name above was made with Penstroke's own exporter. Reload the page to see it written again.

## Features

- **Draw** with a mouse, trackpad, finger or stylus. Shaky lines are smoothed when you lift the pen.
- **Type** your name in one of five handwriting fonts. It is written stroke by stroke, with the dots and crossbars added last.
- **Replay** it at any time, with the pauses between your own strokes kept.
- **Colour** the whole signature with a preset ink or any hex colour.
- **Save** an animated SVG or a PNG with a transparent background, or copy the SVG code.

| Shortcut | Action |
| --- | --- |
| <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>Z</kbd> | Undo |
| <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd> | Redo |
| <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>Y</kbd> | Redo |

## Use your signature

The SVG is a single file with no scripts and no fonts to install. Add it like any other image:

```html
<img src="signature.svg" alt="Ada Lovelace" />
```

It plays once when it loads. Apps that don't support SVG animation show the finished signature.

## Handwriting

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/fonts-dark.svg">
  <img src=".github/assets/fonts-light.svg" alt="Parisienne, Great Vibes, Alex Brush, Oooh Baby and Mrs Saint Delafield, each written in its own style" width="760">
</picture>

</div>

## Run it

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/aviralj02/penstroke.git
cd penstroke
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

## How it works

**Drawn signatures.** Each stroke keeps its position, pressure and timing. When you lift the pen, the line is smoothed, its corners are kept, and it is cut into short pieces of varying width. Each piece is then drawn on cue.

**Typed signatures.** Fonts only store outlines, not pen movements. Penstroke finds the centre line of each letter, works out a natural order to write it in, and slows down around tight curves. That path then reveals the real letter shape, so the finished name matches the font.

```text
src/
├─ app/          page, layout and styles
├─ components/   one component per file
├─ icons/        one icon per file
├─ hooks/        pen input, history, replay, export
├─ lib/
│  ├─ ink/       smoothing and stroke width
│  ├─ lettering/ font loading and layout
│  ├─ trace/     letter outlines to pen strokes
│  ├─ replay/    timing and animation
│  └─ svg/       SVG and PNG export
├─ constants/    fonts, inks and sizes
└─ types/        shared types
```

Built with [Next.js](https://nextjs.org), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com) and [opentype.js](https://opentype.js.org).

## Font credits

[Parisienne](public/fonts/parisienne.LICENSE.txt), [Great Vibes](public/fonts/great-vibes.LICENSE.txt), [Alex Brush](public/fonts/alex-brush.LICENSE.txt), [Oooh Baby](public/fonts/oooh-baby.LICENSE.txt) and [Mrs Saint Delafield](public/fonts/mrs-saint-delafield.LICENSE.txt) are used under the SIL Open Font License. Each licence sits beside its font in `public/fonts`.

## Licence

The code is released under the [MIT licence](LICENSE). The fonts keep their own licences, listed above.
