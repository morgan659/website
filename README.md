# Waypost — static website build

Plain static site: one HTML file per page, shared CSS/JS/images, no build step
required to deploy. Upload the contents of this folder to DreamHost and it runs.

Design, copy, links, and forms come from the approved Waypost prototype; nothing
was reworded. Fidelity target was the approved design, rebuilt as ordinary HTML
so pages load in well under a second instead of shipping React + Babel + base64
photos on every view.

---

## What's in this round

**Built and ready (27 pages)**

| Section | Pages |
|---|---|
| Core | `index.html`, `about.html`, `contact.html` |
| Get help | `get-help.html`, `safety.html`, `resources.html` |
| Get involved | `get-involved.html`, `donate.html` |
| Education | `education.html`, `what-is-abuse.html` (Power & Control wheel), `business-impact.html`, `parenting-class.html` |
| Awareness months | `awareness-months.html`, `january-awareness.html`, `april-awareness.html`, `saam.html`, `october-awareness.html`, `human-trafficking.html`, `stalking-awareness.html`, `february-awareness.html`, `child-abuse-awareness.html`, `sexual-assault.html`, `may-awareness.html`, `domestic-violence-awareness.html` |
| Español | `servicios-es.html`, `ayuda-es.html` (shipped as approved — `lang="es"`) |
| Safety / utility | `your-safety-online.html`, `404.html` |

**Placeholders (next round)** — real pages so no link 404s, each `noindex`,
each with the crisis line and a pointer to the nearest live page. Every one has
a `<!-- TODO (build round 2) -->` comment at the top of `<main>`:

`board-member` · `guardian-angel` · `volunteer` · `wishlist` ·
`advocacy-counseling` · `legal` · `protection-order-safety-planning` ·
`family` · `family-parenting-resources` · `newsletter` ·
`request-presentation` · `request-materials`

Filenames match the approved route map exactly, so links keep working when the
real content lands.

---

## Before you upload — 3 things

1. **Google Analytics** — open `assets/js/analytics.js`, replace
   `G-XXXXXXXXXX` with your GA4 Measurement ID. That single file is loaded by
   every page. Until a real ID is in place, nothing is tracked and no requests
   are made (safe to ship as-is).
2. **Museo Sans licence** — the fonts in `assets/fonts/` are commercial.
   Confirm the licence covers web embedding before going live. If it doesn't,
   tell us and we'll swap in a licensed alternative rather than guessing.
3. **Form endpoints** — the contact form posts to the same Google Apps Script
   used by the approved prototype (`assets/js/waypost.js`, section 4). Send a
   test message and confirm it lands where staff will see it. The three
   remaining forms (presentation, materials, volunteer) come with their pages
   in round 2 and will use the same pattern.

## Deploying to DreamHost

1. In the DreamHost panel, note the domain's web directory (usually
   `/home/<user>/waypostsd.org`).
2. Upload **everything in this folder except `_build/`** — SFTP or the file
   manager, keeping the folder structure:
   `index.html`, the other `.html` files, `assets/`, `.htaccess`,
   `robots.txt`, `sitemap.xml`.
3. `.htaccess` is a hidden file — make sure your SFTP client is showing hidden
   files, or it will be silently skipped. It handles HTTPS redirect,
   compression, caching, the 404 page, and privacy headers.
4. Visit the site, then submit `https://waypostsd.org/sitemap.xml` in Google
   Search Console.

Total upload is about 4 MB.

---

## Safety features

- **Quick exit** in the header on every page, plus the **Esc** key. Both open a
  weather site in a new tab *and* replace this page, so the back button doesn't
  return here and the tab history isn't suspiciously empty.
- **Crisis line pinned** in the top bar and the footer of every page, always a
  tappable `tel:` link. Also in the noindex placeholders and the 404 page.
- **`your-safety-online.html`** explains plainly what Quick Exit can and can't
  do, how to clear history per browser, what to do if a device may be monitored,
  and what the site collects. Linked from the footer ("Privacy" and "Your safety
  online"), the home privacy bar, and the contact page.
- **`Referrer-Policy: no-referrer`** — other sites never see that a visitor came
  from Waypost.
- No advertising or remarketing tags anywhere. GA4 is configured with Google
  Signals and ad personalisation off.

## Accessibility

Skip link on every page; one `<h1>` per page with ordered headings below it;
visible 3px green focus rings; 44px minimum tap targets on mobile; `alt` text
carried over from the source; icons marked `aria-hidden` (never the only way to
read something); the Power and Control wheel has a text description plus a
written key; `lang="es"` on the two Spanish pages; `prefers-reduced-motion`
respected.

## Performance

- One CSS file (`assets/css/waypost.css`, ~28 KB) and two small JS files.
- Photos ship as **WebP with a JPEG fallback** via `<picture>`, resized to what
  the layout actually renders, with `width`/`height` set to prevent layout
  shift. Below-the-fold images are `loading="lazy"`.
- Logos, favicons, and the social share card are **PNG** (flat art with
  transparency — the right format there).
- Source photography was ~13 MB; the shipped set is ~2.6 MB.
- Pages are complete HTML — they read fine with JavaScript turned off. JS only
  adds the mobile menu, Quick Exit, icons, and form submission.

## Known follow-ups

- **Icons** load from the Lucide CDN (`unpkg.com/lucide@latest`). Works today;
  worth pinning a version or inlining the ~25 icons used so the site has no
  third-party dependency. Icons are decorative — if the CDN is blocked, no text
  is lost.
- **Fonts** are `.otf`. Converting to WOFF2 cuts them roughly 60–70% (needs a
  converter outside this project) — the single biggest remaining speed win.
- **Facebook and Instagram embeds** on the home page are third-party and slow.
  They're loaded lazily and sit below the fold. Replacing them with a few
  hand-picked photos would make the home page noticeably faster; your call.
- **Spanish** — the two approved pages ship as-is. Full translation of the
  services and help sections is still outstanding; nothing was
  machine-translated.

---

## Files

```
index.html … 38 route filenames    one file per page
assets/
  css/waypost.css                  tokens + all site styles (one request)
  js/waypost.js                    quick exit, nav, form, icons
  js/analytics.js                  GA4 — the only place to paste the ID
  fonts/                           Museo Sans + Museo Sans Rounded (.otf)
  img/photos/                      site photography (.webp + .jpg)
  img/team/                        staff portraits (.webp + .jpg)
  img/logos/                       wordmarks, mark, favicons, share card (.png/.jpg)
.htaccess  robots.txt  sitemap.xml
_build/                            build helpers — DO NOT UPLOAD
```
