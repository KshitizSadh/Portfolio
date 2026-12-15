# Kshitiz Sadh — Security Portfolio

Single-page portfolio for a security analyst working across offensive
(VAPT / penetration testing) and defensive (SOC) tracks.

**Live site:** https://kshitizsadh.netlify.app/

Built with plain HTML, CSS and JavaScript — no build step.

## Structure

```
index.html              → the whole site (all sections, one page, anchor nav)
assets/css/style.css    → design system + all styles
assets/js/main.js       → nav, typed terminal, scroll reveals, contact form
icons/                  → tool icons used in the Skills section
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## About the site

The portfolio presents featured projects (AI security alert triage, AegisRecon,
vulnsplain, Wazuh SIEM lab), experience at Razz Security, certifications
(CRTA, Google Cybersecurity Professional Certificate), and technical skills
across offensive security, SOC operations and Python security automation.
