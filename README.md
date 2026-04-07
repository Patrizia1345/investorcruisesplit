# CruiseSplit — Investor Landing Page (English)

Private investor relations landing page for **CruiseSplit** (Pre-Seed, Feb 2026).

> ⚠️ This repository is **private**. Do not share or index publicly.

## What is this?

A lean, information-gated landing page for qualified investors. It explains the idea and the problem — without revealing any financial data. Numbers, projections, and the pitch deck are only shared after an initial intro call.

**Flow:**
1. Investor lands on the page
2. Reads: Problem → Solution → Opportunity → MVP Status
3. Fills out the contact form
4. Receives a meeting invite within 24h
5. After the call → pitch deck sent via email

---

## File Structure

```
cruisesplit-investor-en/
├── index.html    # Single HTML page (English)
├── style.css     # All styles (CSS variables, responsive)
├── main.js       # Nav scroll, reveal animations, form logic
└── README.md     # This file
```

---

## Setup & Deployment

### 1. Connect the form (Formspree)

1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form → copy the Form ID (format: `xyzabcde`)
3. In `main.js`, replace:

```js
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
```

If no endpoint is set, the form falls back to `mailto:` automatically.

### 2. Deploy to Netlify (recommended)

**Option A — Netlify Drop (fastest):**
Drag the entire folder to [app.netlify.com/drop](https://app.netlify.com/drop) → live instantly, free.

**Option B — GitHub + Netlify:**
```bash
git init
git add .
git commit -m "Initial commit: investor landing page EN"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```
Then connect the repo in Netlify → auto-deploys on every push.

### 3. Custom domain (optional)

In Netlify → Site settings → Domain management → Add custom domain.  
Example: `investors.cruisesplit.com`

---

## Customisation

| What | Where |
|------|-------|
| Contact email | `index.html` footer + `main.js` mailto fallback |
| Formspree endpoint | `main.js` → `FORMSPREE_ENDPOINT` |
| Colors | `style.css` → `:root` CSS variables |
| All text & numbers | `index.html` → edit directly |

---

## Technical Notes

- **No framework** — pure HTML/CSS/JS, no build step required
- **Fonts**: Cormorant Garamond + DM Sans (Google Fonts CDN)
- **Form backend**: Formspree (GDPR-compliant EU plan available)
- **Performance**: < 50 KB without fonts, Lighthouse 95+
- **SEO**: `noindex, nofollow` meta tag set — not indexed by search engines

---

## Contact

**Patrizia Kröger, CEO**  
patrizia.kroeger@gmx.com  
+49 178 175 8089
