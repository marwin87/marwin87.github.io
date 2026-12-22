# marwin87.github.io

My portfolio as a chat: https://marwin87.github.io

Plain HTML, CSS and JavaScript, no framework and no build step. It is served as-is by GitHub Pages from `main`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

Browsers cache `style.css` and `script.js` for a few minutes, so do a hard reload after changing them.

## Structure

```
index.html           page shell, the answer bank (.question-bank) and the chip template (#question-chip-template)
style.css            styling, light and dark theme
script.js            conversation, topics, typed-question matching, gallery, language switching
img/
  cards/             the three project cards on the start screen
  compass/           screenshots for Compass (gallery and answers)
  agentichire/       screenshots for AgenticHire AI
  olibilo/           screenshots for Olibilo
  preview.png        link preview (og:image), keep its path: LinkedIn caches the URL
fonts/               Gabarito, SIL OFL 1.1 license (fonts/OFL.txt)
scripts/
  make-images.py     originals -> cropped .webp gallery images
  make-preview.sh    scripts/og.html -> img/preview.png
  og.html            source of the link preview
```

## Adding a question

One question touches four places, and the `id` must be identical in all of them:

1. `index.html`: a `<div class="turn" data-question-id="...">` in `.question-bank` (the question bubble and the answer).
2. `index.html`: a `<button type="button" data-question-id="...">` chip in `<template id="question-chip-template">`.
3. `script.js`: the id in the list for its project in `questionIdsByTopic` (this decides which tab shows the chip).
4. `script.js`: keywords for it in `extraKeywordsByQuestion`, so a typed question can find it.

Every visible text needs both a `<span class="pl">` and a `<span class="en">`. Write Polish without gendered forms addressed to the reader (use "Próg ustawiasz po swojemu", not "ustawiasz sam").

Answers about the three projects are checked against their READMEs, so keep them to what the READMEs say:
[Compass](https://github.com/marwin87/compass/blob/main/README.md),
[AgenticHire AI](https://github.com/marwin87/agentic-hire-ai/blob/master/README.md),
[Olibilo](https://github.com/marwin87/olibilo/blob/main/README.md).

## Images

The gallery images are the screenshots from those READMEs, cropped to the same proportions and saved as `.webp`:

```bash
pip install pillow
python3 scripts/make-images.py PATH_TO_ORIGINALS     # see the docstring for the folder layout
```

The crop offsets live in the script. It reproduces the files in `img/compass`, `img/agentichire` and `img/olibilo` that were added with the galleries, and resizes three of them into the start-screen cards in `img/cards`. The older shots (the first five Compass ones and the first AgenticHire and Olibilo crops) were prepared by hand and are not covered.

## Link preview

```bash
scripts/make-preview.sh      # needs a Chromium-based browser (Chrome, Brave, Chromium)
```

After deploying a new `preview.png`, refresh LinkedIn's cache in the [Post Inspector](https://www.linkedin.com/post-inspector/).
