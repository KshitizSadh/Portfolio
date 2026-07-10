# Kshitiz Sadh — Security Portfolio

A single-page portfolio for a security engineer working across offensive
(VAPT) and defensive (SOC) tracks. Built with plain HTML/CSS/JS — no build
step, deploys straight to GitHub Pages.

## Structure
```
index.html              → the whole site (all sections, one page, anchor nav)
assets/css/style.css    → design system + all styles
assets/js/main.js       → nav, typed terminal, scroll reveals, contact form
icons/                  → tool icons used in the Skills section
```

## Before you publish — 3 things to fill in

1. **Project links** — six project cards in the `#projects` section of
   `index.html` currently say "Repo link coming soon". Search for
   `finding-link pending` and swap each placeholder `href="#"` for the real
   GitHub / live URL, then remove the `pending` class so it renders as a
   normal green link:

   ```html
   <a href="https://github.com/you/repo" target="_blank" rel="noopener" class="finding-link">
       View on GitHub
       <svg ...>...</svg>
   </a>
   ```

2. **Contact email** — open `assets/js/main.js` and replace the placeholder
   on the `CONTACT_EMAIL` line with your real inbox. The contact form has no
   backend; it hands the message off to the visitor's email client via a
   `mailto:` link, which is the simplest thing that works reliably on a
   static GitHub Pages site.

3. **HackTheBox profile** — the social link currently points at the
   HackTheBox homepage. Swap it for your profile URL once you have one handy.

## Local preview
Just open `index.html` in a browser, or serve it locally:
```
python3 -m http.server 8000
```

## Deploying
Nothing to change — the existing `.github/workflows/static.yml` GitHub Pages
workflow will pick this up automatically on push to `main`. Because the
entry point is now `index.html` (lowercase), it resolves correctly when
visitors hit the bare root of your Pages URL — the previous `Index.html`
(capital I) didn't reliably do that on a case-sensitive server.
