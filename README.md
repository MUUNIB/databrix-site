# Databrix website

A plain HTML / CSS / JavaScript site. No build step, no npm install.

## Run it in VS Code

1. Open this folder in VS Code (`File > Open Folder…`).
2. Install the **Live Server** extension (VS Code will suggest it automatically).
3. Right-click `index.html` and choose **Open with Live Server**.

Other ways: double-click `index.html`, or run `python -m http.server 8000` in this folder and open http://localhost:8000.

## Files

```
index.html        Home (hero scene, What We Do, tech marquee, 3D project ring, advantages, guarantees, CTA)
services.html     12 services: the 5 from the reference (AI & ML, Web, App, UI/UX, Cloud & DevOps) + yours (BI, ETL, ML, AI automation, social media, ads, SEO) + process
portfolio.html    All 17 projects with filters, detail pop-up and the technologies list
about.html        Mission, values, founder, journey
pricing.html      5 tabs (Web, App, AI, Data & BI, Digital Marketing) x 3 plans + FAQ
blog.html         Blog (topic cards marked "Coming soon")
contact.html      Contact details + form
legal.html        Privacy, Terms, Refunds
css/styles.css    All styling (light + dark theme, colours are CSS variables at the top)
js/config.js      YOUR DETAILS: email, phone, WhatsApp, social links, form endpoint
js/projects.js    YOUR PROJECTS: add / edit / remove portfolio items here
js/main.js        Behaviour (theme, menu, 3D ring, filters, pricing tabs, forms)
assets/           Logo, favicon and the two hero pictures (day + night), all SVG
```

## Things you will want to change

- **Contact + social links** → `js/config.js` (one place; every page reads it). Leave a link as `''` to hide its icon.
- **Projects** → `js/projects.js`. Copy a block, edit the text. The home-page 3D ring shows the first 6 projects that have `featured: true`; the portfolio page shows all of them.
- **Services** → each service is a block in `services.html` (copy one to add another). The "What We Do" strip and the "More From Databrix" cards are in `index.html`, and the contact-form dropdown is in `contact.html`.
- **Logo** → `assets/logo.svg` (wordmark) and `assets/favicon.svg` (icon). The logo in the header is drawn as vector paths, so it does not depend on any font.
- **Colours** → the `:root` / `[data-theme='dark']` variables at the top of `css/styles.css` (`--accent` is the teal).
- **Contact form** → works by opening the visitor's email app. For a real "send" button, make a free form at formspree.io and paste its URL into `formEndpoint` in `js/config.js`. The pricing buttons open the form with that plan already selected.
- **Header / footer text** → these are repeated in each `.html` file; use VS Code's *Replace in Files* (Ctrl+Shift+H).

## Review before going live

- `legal.html` is a generic starting template. Have it checked before you rely on it.
- Pricing: no prices are shown. Every plan says "Let's Talk / Price decided after discussion". The plan names, features, support windows and delivery times on the Web, App and AI tabs follow the reference site and are placeholders: edit them to match what you really deliver. To show real prices later, replace the `Let's Talk` text in each plan.
- The "24h response", "NDA on Day One", "On-Time Delivery", "Dedicated Support" and guarantee wording is starter copy. Confirm each is something you will honour.
- Services copied from the reference (UI/UX Design, Cloud & DevOps, Kubernetes/Terraform in the technologies list, and so on): remove anything you do not offer.
- Project screens are illustrations drawn with sample data, not real screenshots.
- The Facebook, Instagram and LinkedIn links in `js/config.js` still point to the CodeVanta Labs pages. Swap them when you have Databrix pages.

## Deploy

It is a static site, so it works on Vercel, Netlify, GitHub Pages or any host: upload the folder contents (`index.html` at the top level).
