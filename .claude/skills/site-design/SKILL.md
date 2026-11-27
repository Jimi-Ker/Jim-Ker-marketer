---
name: site-design
description: Design and accessibility guide for Jim Ker's public portfolio site (jimker-marketer.co.uk). Use whenever changing the look, layout, colours, type or copy of any page in this repo, or before pushing a visual change.
---

# Site design guide

This is a public, regularly updated portfolio for a digital marketing lead who
specialises in AI enablement. It exists to show real work, a CV and skills.
Everything here serves that job. If a change doesn't help a visitor understand
what Jim has built or how to reach him, leave it out.

Stack: static HTML, one stylesheet (`assets/css/style.css`), a little vanilla
JavaScript, GitHub Pages. No framework, no build step. Keep it that way.

## 1. Truth comes first

- Publish only what Jim has confirmed. No invented numbers, outcomes, client
  names, talks, testimonials or tools.
- No placeholder links (`#`, `REPO-NAME`, `YOUR-LINKEDIN`), no empty image
  slots, no "coming soon" blocks. If the real thing isn't ready, the section
  doesn't ship.
- Anything built at work needs Jim's confirmation that it's cleared to publish.
- Removed sections are recoverable from git history; see `CONTENT.md`.

## 2. Look and feel

Design for a visitor who has about ten seconds: a hiring manager, a peer, or
someone who followed a link from LinkedIn.

- **Lead with the strongest real thing.** The first screen should say who Jim
  is, what he does and where to look next. Prefer showing a real tool, a
  screenshot or a short demo over describing one.
- **Hierarchy.** One clear first read, a second, a third. Use size, weight,
  contrast and space to rank things. If everything is emphasised, nothing is.
- **Type.** One or two typefaces and a fixed scale. Body text 16px or larger,
  line height about 1.5 to 1.65, lines no longer than about 70 characters.
- **Colour.** Colours live as tokens under `:root` in `style.css`. Use one main
  brand colour, one accent and a neutral base: roughly 60% neutral, 30% brand,
  10% accent. Don't hard-code hex values in components.
- **Space.** Generous and consistent. Use a small spacing scale; group related
  things closely and separate unrelated things clearly.
- **Motion.** Subtle, short and optional. Always respect
  `prefers-reduced-motion`. Nothing should be hidden until it animates in.
- **Be distinctive in one place.** Pick one memorable element (a real demo, a
  strong layout idea, a point of view in the headline) and keep the rest quiet.

### Template tells to avoid
These make a personal site look generic. Use them only when they earn their
place:
- Colouring a single word in the headline for emphasis.
- Small all-caps labels above every section title.
- Middle-dot strings as a substitute for a sentence.
- A grid of identical cards with the same radius and shadow everywhere.
- Gradient text and decorative gradients.
- Emoji as section markers.
- Everything centred.

## 3. Accessibility (WCAG 2.2 AA is the floor)

- **Contrast.** Normal text 4.5:1 or better, large text (24px, or 19px bold)
  3:1, interface parts such as input borders and focus rings 3:1. Check every
  new colour pair with numbers; don't judge by eye. Never put white text on a
  light brand colour without checking.
- **Colour is never the only signal.** Links in running text need an underline
  or another non-colour cue. Status needs a label, not just a colour.
- **Keyboard.** Every control reachable and operable by keyboard, in a logical
  order, with a clearly visible focus style that isn't hidden behind sticky
  headers. Keep the skip link working.
- **Targets.** Tap and click targets at least 24 by 24px, ideally 44px on
  touch.
- **Structure.** One `h1` per page, headings in order, landmarks (`header`,
  `nav`, `main`, `footer`), real `button` and `a` elements.
- **Images.** Meaningful images get specific alt text. Decorative ones get
  `alt=""`. Set width and height to avoid layout shift.
- **Text.** Support zoom to 200% and reflow at 320px width with no horizontal
  scroll. Don't set text in images.
- **Motion and media.** Respect reduced motion. Video starts only on click.
- **Language and links.** `lang="en-GB"` on the page. Link text makes sense out
  of context ("Read the 3TD Finance Log write-up", not "click here").

## 4. Copy

Plain, active, sentence case, first person where it helps. Say what was built
and what changed. Prefer one specific fact to three adjectives. Avoid hype,
stock phrases and long dashes used for effect.

## 5. How to work

1. Say in a line what the change is for and who it helps.
2. Make the smallest change that does it. Edit tokens before components.
3. Preview locally: `python3 -m http.server 8000` and open the page.
4. Run the checks below.
5. Commit with a message that says what changed and why. Push to `main` only
   when Jim asks; that publishes the live site.

## 6. Before any push (checklist)

- [ ] Contrast checked with numbers for every new colour pair.
- [ ] Tab through the page: focus visible, order sensible, nothing trapped.
- [ ] Phone width (about 390px) and desktop both look right; no sideways scroll.
- [ ] Zoom to 200%: nothing clipped or overlapping.
- [ ] No placeholder text, dead links or missing images
      (`grep -rn "REPLACE\|REPO-NAME\|YOUR-\|lorem" *.html`).
- [ ] Every claim and number is one Jim has confirmed.
- [ ] Reduced motion honoured; content visible without scrolling or animation.
- [ ] Page titles and descriptions are accurate; sitemap matches the pages.

Reference points: [WCAG 2.2](https://www.w3.org/TR/WCAG/) and
[WebAIM's checklist](https://webaim.org/standards/wcag/checklist).
