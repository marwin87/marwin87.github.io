# marwin87.github.io

My portfolio as a chat: https://marwin87.github.io

Plain HTML, CSS and JavaScript. No build step, served by GitHub Pages from `main`.

## Run locally

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Structure

- `index.html`, `style.css`, `script.js`: the page
- `content/`: questions and answers, one file per topic
- `img/`: screenshots, project cards, author photo, link preview
- `scripts/`: content and search checks, image and preview generators

## After changing content

```bash
node scripts/check-content.js
node scripts/check-search.js   # which typed words lead to which answer
```

More rules (adding a question, images, style) are in [AGENTS.md](AGENTS.md).
