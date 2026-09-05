# jimker-marketer.co.uk

Personal portfolio site for Jim Ker — digital marketing lead, AI enablement.

Static HTML, CSS and a little vanilla JavaScript. No framework, no build step,
no dependencies. Edit a file, commit, and GitHub Pages publishes it.

## Structure

```
index.html              homepage, marked with EDIT ME comments
case-studies.html       example work / case studies page
assets/css/style.css    all styling for both pages; tokens at the top under :root
assets/js/main.js       mobile nav, scroll spy, reveal, click-to-load video
assets/cv/              your CV PDF
assets/img/             headshot, video thumbnails, social share image
CNAME                   custom domain for GitHub Pages
.nojekyll               tells Pages to serve files as-is
robots.txt, sitemap.xml search engine basics
CONTENT.md              checklist of everything to replace
```

## Publishing

Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `/ (root)`.

The `CNAME` file already sets the custom domain to `jimker-marketer.co.uk`, so
that field populates itself. Tick **Enforce HTTPS** once the certificate has
provisioned (usually minutes, occasionally up to 24 hours).

Because a custom domain is set, the site serves at the root of that domain —
`https://jimker-marketer.co.uk/`, not a `/Jim-Ker-marketer/` subpath. The
fallback GitHub URL is `https://jimi-ker.github.io/Jim-Ker-marketer/`; all asset
paths are relative, so both work.

Every push to `main` republishes within a minute or two.

## DNS

At the registrar for `jimker-marketer.co.uk`:

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `jimi-ker.github.io.` |

The default `www → apex` record most registrars ship with must be changed to the
CNAME value above, not left as-is.

Verify with:

```sh
dig +short jimker-marketer.co.uk A
dig +short www.jimker-marketer.co.uk CNAME
```

## Editing locally

Open `index.html` in a browser — it works straight from the filesystem. To check
it exactly as Pages will serve it:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Browser support

Modern evergreen browsers. Uses CSS grid, `aspect-ratio` and `IntersectionObserver`;
all animation and scroll behaviour degrades gracefully and respects
`prefers-reduced-motion`. The page is fully readable with JavaScript disabled.
