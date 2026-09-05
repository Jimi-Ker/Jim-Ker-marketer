# Content checklist

Everything below is a placeholder in the live files. Work down the list and the
site is yours. Nothing here needs a build step — edit, save, commit, done.

## 1. Files to drop in (no code involved)

| What | Where it goes | Notes |
|---|---|---|
| Your CV | `assets/cv/jim-ker-cv.pdf` | Exact filename — three links point at it. **Strip your home address and personal phone first; this file is public and indexable.** |
| Headshot | `assets/img/portrait.jpg` | Square, ~800×800, compressed under ~300KB. Until it exists you'll see a dashed placeholder. |
| Video thumbnails | `assets/img/video-1.jpg`, `video-2.jpg`, `video-3.jpg` | 16:9, 1280×720. |
| Social share image | `assets/img/og-card.jpg` | 1200×630. Shows when the link is posted to LinkedIn. Optional. |
| Case study images | `assets/img/case-1.jpg`, `case-2.jpg`, `case-3.jpg` | ~1200×750. Screenshots work well. |
| Case study video thumbs | `assets/img/case-1-video.jpg`, `case-2-video.jpg` | 16:9, 1280×720. |

## 2. Lines to edit in `index.html`

Every spot is marked with an `EDIT ME` comment. In order down the file:

- [ ] **`<title>` and `<meta name="description">`** — what Google and LinkedIn show.
- [ ] **`YOUR-LINKEDIN`** — appears 4 times. Find-and-replace with your LinkedIn handle.
- [ ] **`hello@jimker-marketer.co.uk`** — appears 2 times. Your real contact address.
- [ ] **Hero** — the headline, the eyebrow role line, and the two-sentence pitch.
- [ ] **About** — three short paragraphs. Who you help, how, what changed.
- [ ] **Stats** — three numbers you can defend if asked in an interview. Delete the
      whole `<dl class="stats">` block if you'd rather not claim numbers.
- [ ] **Skills** — four groups, rename the group headings and the tags inside.
- [ ] **Tools & artefacts** — this is the important one. Each tool is one
      `<article class="card">` block. Copy a block to add a tool, delete to remove.
      Per card: kind label, Public/Internal badge, title + link, two-line
      description, tags, and an outcome line.
- [ ] **Talks** — replace `data-video-id="REPLACE_ID"` with the YouTube video ID
      (the part after `v=` in the URL). Nothing loads from YouTube until a
      visitor clicks play, so the page stays fast and no tracking fires early.
- [ ] **`jim-ker-cv.pdf`** — only if you name your CV file something else.

## 3. Lines to edit in `case-studies.html`

Same `EDIT ME` convention. Each case study is one `<article class="case-study">`
block, separated by `<hr class="rule">`.

- [ ] **Page `<title>` and description.**
- [ ] **Page intro** — one or two sentences framing what the examples show.
- [ ] **Jump links** — the tag row near the top. Delete the whole `<nav>` if you
      only have one or two case studies.
- [ ] **Each case study** — heading, one-sentence summary, the three narrative
      sections (challenge / approach / what changed), the facts panel (role,
      built with, timeframe or status), image, optional video, and links out.
- [ ] **Video IDs** — same `REPLACE_ID` swap as the homepage.

To add a case study: copy an entire `<article>` block, change its `id` and the
`id` on its `<h2>` (they must stay unique and match the `aria-labelledby`), and
put a `<hr class="rule">` between it and its neighbour.

To alternate the layout, add `case-flip` to the article's class — that puts the
image column on the left instead of the right on desktop. Alternating them reads
better than three identical rows.

## 4. Writing the tool cards

The cards carry most of the weight. A pattern that reads well:

> **Title** — plain name, not a clever one.
> **Description** — what it does and who for, in two lines. No adjectives.
> **Outcome** — the change it produced. A number is best; "replaced a manual
> monthly deck" is fine. This is the line an interviewer will ask about.

If a tool is internal and can't be linked, keep the card and set the link to `#`
with the badge reading `Internal`. Showing the shape of the work still counts.

## 5. Before you publish

- [ ] Search **both** HTML files for `REPLACE_ID`, `REPO-NAME` and `YOUR-LINKEDIN` — no hits left.
- [ ] Open the CV PDF and confirm no home address or personal mobile.
- [ ] Check anything referencing your employer is fine to publish. Named tools
      built at work, internal metrics and client names are the usual snags —
      when in doubt, describe the tool generically and drop the number.
- [ ] View both pages on your phone. The nav collapses to a menu button under 860px.
- [ ] The header nav is duplicated in `index.html` and `case-studies.html` — if you
      change a nav link, change it in both.

## 6. Changing the look

All the colours live at the top of `assets/css/style.css` under `:root`. Change
`--accent` and the whole site follows — buttons, links, tags, underlines, the
favicon tint is separate (it's inline in `index.html`).
