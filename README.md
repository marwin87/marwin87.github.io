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
index.html           page shell and the small templates (a conversation turn, the "I will answer personally" bubble)
style.css            styling, light and dark theme
script.js            builds the page from content/, conversation, typed-question matching, gallery, language switching
content/             one file per topic: its project card, questions and answers (see below)
img/
  cards/             the three project cards on the start screen
  compass/           screenshots for Compass (gallery and answers)
  agentichire/       screenshots for AgenticHire AI
  olibilo/           screenshots for Olibilo
  preview.png        link preview (og:image), keep its path: LinkedIn caches the URL
fonts/               Gabarito, SIL OFL 1.1 license (fonts/OFL.txt)
scripts/
  make-images.py     originals -> cropped .webp gallery images
  check-content.js   checks the files in content/ (ids, text pairs, links, image paths)
  make-preview.sh    scripts/og.html -> img/preview.png
  og.html            source of the link preview
```

## Adding a question or a project

The conversation is data: one file per topic in `content/` (`about-me.js`, `compass.js`, `agentichire.js`, `olibilo.js`). `script.js` builds the tabs, the start-screen cards, the chips and the answers from them.

A question is one entry in a topic's `questions` list:

```js
{
  id: "compass-privacy",                                   // unique, lowercase words with hyphens
  text: ["Co z moimi danymi?", "What about my data?"],     // the chip and the visitor's bubble
  keywords: "prywatnosc dane privacy",                     // extra words for typed questions
  answer: [
    ["Akapit po polsku.", "The same paragraph in English."],
    { link: ["https://github.com/marwin87/compass", "Zajrzyj do kodu", "Look at the code"] },
  ],
  screenshots: [["trash.webp", "kosz", "trash"]],          // optional, files from the project's folder
}
```

A new project is a new `content/<name>.js` with a `project` object (name, tagline, fact, tags, card image, screenshots folder) and its questions, plus one `<script src="content/<name>.js">` line in `index.html` before `script.js`. Its first question must have the same `id` as the topic. Then check everything:

```bash
node scripts/check-content.js
```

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
