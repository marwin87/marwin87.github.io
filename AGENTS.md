# Repository Guidelines

Portfolio of Mariusz Winiarz, built as a chat: https://marwin87.github.io. Plain HTML, CSS and JavaScript served as-is by GitHub Pages from `main`.

## Critical rules

1. **Answers about the three projects must match their READMEs.** Do not add facts that are not there (prices, numbers, guarantees). If something cannot be confirmed, say so instead of guessing. Sources:
   [Compass](https://github.com/marwin87/compass/blob/main/README.md),
   [AgenticHire AI](https://github.com/marwin87/agentic-hire-ai/blob/master/README.md),
   [Olibilo](https://github.com/marwin87/olibilo/blob/main/README.md).
2. **Every visible text has a Polish and an English version** (`<span class="pl" lang="pl">` and `<span class="en" lang="en">`, or `data-pl` / `data-en` on attributes).
3. **No gendered forms addressed to the reader in Polish.** Write "ustawiasz po swojemu", not "ustawiasz sam". Masculine forms are fine only where Mariusz speaks ("zbudowałem") or is spoken to ("Co zbudowałeś?").
4. **No framework, no bundler, no build step.** `index.html`, `style.css`, `script.js` and the content files in `content/`, all loaded by plain `<script>` and `<link>` tags so the page also works from `file://`. Do not propose changing this unless asked.
5. **Every external link opens in a new tab:** `target="_blank" rel="noopener noreferrer"`. `mailto:` links are exempt.

## Decisions already made (do not re-propose)

- The blue/indigo palette stays.
- The author's avatar is a photo (`img/author.webp`).
- No public CV link: recruiters ask for the CV personally.
- The site must not be indexed by search engines: keep `<meta name="robots" content="noindex, noarchive, noimageindex">` in `index.html`. Do not add a `robots.txt` that disallows crawling: it hides the `noindex` tag from crawlers and stops LinkedIn from fetching the link preview.

## Working with the author

- **Git and downloads:** do not commit or stage unless asked. Do not download files without asking first: name the file, the source and the size. Approval for one batch does not cover the next.
- **Style:** answer in Polish, concisely. Make one change at a time. For visual choices (layout, colors, link style) build the options as an HTML demo and open it in the browser instead of describing them. Say what was checked and what was not.

## Adding a question or a project

All content lives in `content/`: one file per topic (`about-me.js`, `compass.js`, `agentichire.js`, `olibilo.js`). Each file calls `(window.portfolioTopics = window.portfolioTopics || []).push({...})`. Tabs, start-screen cards, chips and answers are built from those files by `script.js`.

- **A question** is one entry in the `questions` list of its topic file: `id` (lowercase words with hyphens, unique across all files), `text` (`[Polish, English]`, shown on the chip and as the visitor's bubble), `keywords` (extra words so a typed question finds it, Polish and English, no diacritics), `answer`, and optional `screenshots` and `onlyTyped: true` (not listed among the chips; shown when the typed words are all among its `keywords`).
- **An answer** is a list of blocks: a `[Polish, English]` paragraph (may contain inline HTML such as `<code>`), `{ link: [url, Polish, English] }` (external, opens in a new tab), `{ email: true }`, `{ video: [file, posterImage, width, height] }` (files live in `video/`, fetched only after the visitor presses play), `{ projectCards: true }` or `{ projectChoice: "demo" }` (project cards opening each project's `<name>-demo` question, so every project needs one; also `screenshots` and `readme`).
- **Screenshots** are `[fileName, Polish caption, English caption]` (fileName is in the project's `screenshots.folder`). The size comes from `project.screenshots`; add `{ width, height }` as a fourth item only for an image of another size. One image gets no gallery controls.
- **A project** is a new `content/<name>.js` with a `project` object (name, `page`: the project page address shown on the start-screen card, tagline, fact, tags, start-screen card image, screenshots folder and size) and its questions. The first question must have the same `id` as the topic: the start-screen card opens it. Add a `<script src="content/<name>.js">` line to `index.html`, before `script.js`; the tab order follows the order of those lines. Also add the project name and its GitHub link to the `<noscript>` list in `index.html` (what visitors without JavaScript see).
- A new project also needs its repository link in the `github` question in `content/about-me.js`.
- Run `node scripts/check-search.js` after changing `keywords` or the search code. When equally good matches come from different contexts (projects, or "about me"), the chat asks "what do you mean?" with one choice per context. For a single word the answer texts are searched as well as the keywords, so new content does not need every word added by hand. Its list of examples shows which typed words lead to which answer; add a line for a new project. `scripts/search-map.md` lists every word and what typing it shows: regenerate it with `--map` after changing content or search code, and review its diff.
- Run `node scripts/check-content.js` after any content change. It checks ids, text pairs, link and image paths, and that `index.html` loads every content file.
- **After any change to question or answer texts,** finish by going through `scripts/search-map.md` with the author: regenerate it, show which words now lead somewhere else (or that none do), point out anything odd, and only then call the change done.

## Updating a project from its repository

One project at a time, one step at a time. Show the author the findings before editing.

1. **Source.** Use the local clone in `~/Developer/<repository>` and confirm it is at the same commit as GitHub. Ask before downloading anything.
2. **What changed.** Compare the README and media (screenshots, videos) with the last checked commit from the table below: `git -C ~/Developer/<repository> diff --stat <commit> HEAD`.
3. **Report.** List "sentence on the site → what the README says → proposal", and new or removed screenshots and videos.
4. **New questions and links.** Do new features or links (project page, demo) deserve a new question, answer or `<noscript>` link? Propose them.
5. **Texts.** Edit `content/<project>.js`: both languages, plus `keywords`, `fact` and `tags`.
6. **Screenshots.** Update the list in `scripts/make-images.py`, run it with `--only <project>`, update the galleries and the start-screen card, delete unused files. If the ratio changed, show a HTML demo first.
   - **Start-screen card: `assets/site.png`.** Take it on every update from the local clone (at the same commit as GitHub, see step 1); `scripts/make-images.py` turns it into `img/cards/<project>.webp`. If the clone lacks it or is out of date, ask before downloading it from `https://raw.githubusercontent.com/marwin87/<repository>/<branch>/assets/site.png` (branch: `master` for `agentic-hire-ai`, `main` for the others). If it cannot be obtained, say so plainly, keep the old card and do not substitute another image.
7. **Video.** Compare `video/` with the file in the project repository and replace it if it differs.
8. **Verify.** `node scripts/check-content.js`, then the checks in "Before calling a change done". Play the video.
9. **Record** the checked commit in the table.

| Project | Repository | Last checked commit |
| --- | --- | --- |
| Compass | `compass` | `04e673f` (2026-12-30) |
| AgenticHire AI | `agentic-hire-ai` | `2870e86` (2026-12-30) |
| Olibilo | `olibilo` (local clone: `pay-tracker`) | `21af645` (2026-12-29) |

## Images

- `.webp` in `img/<project>/` (`compass`, `agentichire`, `olibilo`, `cards`). Gallery shots are about 3:2 (1280x860 or the same ratio), except AgenticHire: whole 1208x1000, because cropping cut off the results.
- Only screenshots from the projects' READMEs or demo data. Never real personal data.
- Generated by `scripts/make-images.py` (offsets live there), which also builds the start-screen cards in `img/cards/` from each project's `assets/site.png` (1200x627 ratio, shown whole).
- Keep `img/preview.png` at that path: its URL is in `og:image` and LinkedIn caches it. Regenerate with `scripts/make-preview.sh`. After deploying a new one, refresh LinkedIn's cache in the [Post Inspector](https://www.linkedin.com/post-inspector/).
- Images after the first two in a gallery use `loading="lazy"` (the builder in `script.js` does this).

## Accessibility and motion

- Decorative SVG gets `aria-hidden="true"`. Icon-only buttons get `aria-label`.
- Hover effects go inside `@media (hover: hover)`. Respect `prefers-reduced-motion`.

## Before calling a change done

- Check desktop (about 1280 px wide) and phone (390 px), dark and light theme, Polish and English.
- After editing `script.js` or `style.css`, hard-reload: browsers cache them for a few minutes.
- Run `node --check script.js` after editing the script, `node scripts/check-content.js` after editing anything in `content/`, and `node scripts/check-search.js` after either.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

See `README.md` for the structure and the image and preview scripts.
