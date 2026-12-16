# Kshitiz Sadh — Security Analyst Portfolio

Single-page portfolio for a security analyst working across offensive
(VAPT / penetration testing) and defensive (SOC) tracks.

**Live site:** https://kshitizsadh.netlify.app/

Built with plain HTML, CSS and JavaScript — **no build step, no dependencies**.
Deploys as-is on Netlify (publish directory = repo root). The page, its design
system and its motion layer come from the globally installed
`design-taste-frontend` skill (tasteskill 2.5): one screen per section,
equal page edges, a dealt palette/type pairing, dealt photo/type moments,
and a strict hover/press motion layer. It passed the skill's finish gate
(consistency + layout checks at every width) with `GATE: PASS`.

## Page

- Nav (split): Security · Projects · Process · Certifications · Questions,
  with **Send a message** as the one filled button; résumé in the hero and footer.
- Hero: full-bleed server-corridor photograph (stand-in), name + analyst
  title in a solid box, primary action + résumé.
- Security services: four ruled rows (VAPT, SOC, CTF design, Cloud) beside
  the analyst-desk photograph, which develops in as it enters
  (`picture-develops` moment).
- Security projects: four linked GitHub cards with photographic panels,
  plus three compact repository rows.
- The security testing process: pinned steps beside a changing frame
  (`pinned-chapters` moment); still rows and visuals on phones.
- Security certifications and education: ruled rows beside the portrait
  photograph from LinkedIn (`assets/img/portrait-kshitiz.jpg`).
- Security questions: FAQ, answers open.
- Message: contact form (Name / Email / Role / Message) on system.js
  validation, sending by mailto to sadhshitiz@gmail.com; library photo.
- Footer: dark closing section, photo band, link columns, credits line
  (full list in `credits.html`).

Motion is only three things: the hero's entrance on load, the two dealt
moments, and the hover/press layer (buttons step and press, links draw
their underline, linked cards lift 2px, photographs zoom 1.03 — all
ease-out curves, transform/opacity only, gated to fine pointers and
resting under `prefers-reduced-motion`). Nothing animates on scroll
outside the moments; there are no reveals, marquees, tilts or modals.

## Structure

```
index.html                  → the whole site (all sections, one page, anchor nav)
favicon.svg                 → ring mark
share.jpg                   → Open Graph image (hero tile)
credits.html                → photograph credits list
assets/system.css, system.js        → design system tokens, nav, forms (kit)
assets/layout/                      → hero/sections layout (kit)
assets/motion/                      → hover/press layer + hero entrance (kit)
assets/ui/cards.css, base.css, ui.js → card/panel styles (kit)
assets/backgrounds/                 → ground tokens loader (kit)
assets/icons/icon.css               → icon rules (kit)
assets/moments/                     → moments loader + picture-develops, pinned-chapters (kit)
assets/img/                         → photographs (see credits.html; portrait is the owner's)
assets/resume.pdf                   → downloadable résumé
.taste-skill/                       → gate/deal history (build state)
shots/                              → checker screenshots and tiles
screenshots/                        → earlier build's QA screenshots (kept for reference)
MASTER_PROMPT.md                    → the brief this redesign replaced
```

Page CSS in `index.html` is limited to the moments' mounts, card panel
heights and the responsive screen-height rules. Kit files under `assets/`
are verbatim copies of the skill's — update them by re-copying from
`~/.claude/skills/design-taste-frontend/assets/`, never by editing.

Photographs are Wikimedia Commons stand-ins (listed in `credits.html`)
except the portrait, which is the owner's LinkedIn photograph. Replace
stand-ins with real photographs of the work when available.

## Run locally

```bash
python -m http.server 8000
```

Then visit http://localhost:8000 (opening `index.html` directly also works).

## Deploy (Netlify)

Push to GitHub and import the repo in Netlify with:

- Build command: *(leave empty)*
- Publish directory: `.` (repo root)

No environment variables or build step are required. Redeploy by pushing
any change; the résumé PDF at `assets/resume.pdf` is served as a static file.
