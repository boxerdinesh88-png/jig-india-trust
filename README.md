# Jig India Trust — Website

A fast, responsive, six-page static website for **Jig India Trust**, built with plain HTML, CSS and JavaScript. No frameworks, no build step, no database — it runs anywhere and deploys free on GitHub Pages.

**Live site:** https://boxerdinesh88-png.github.io/jig-india-trust/

---

## Pages

| File | Page | What's on it |
|---|---|---|
| `index.html` | Home | Hero, impact counters, mission, four programmes, approach, quote, ways to give, newsletter |
| `about.html` | About | Story, mission & vision, values, timeline, team, governance |
| `programs.html` | Programmes | Shiksha (education), Harit (environment), Swasthya (health), Swavalamban (livelihoods), locations |
| `impact.html` | Impact | Statistics, three stories, photo gallery, reports, testimonials |
| `get-involved.html` | Get involved | Donation tiers, pledge form, bank details, volunteer roles & form, CSR partnerships |
| `contact.html` | Contact | Address, phone, email, OpenStreetMap map, contact form, FAQ |
| `404.html` | Not found | Friendly GitHub Pages fallback |

## Tech

- **HTML5 + CSS3 + vanilla JS** — nothing to install, nothing to compile
- **Fonts:** Fraunces (display) + Inter (body) via Google Fonts
- **Icons:** inline SVG sprite (works offline, no icon library)
- **Images:** free-to-use photos from Unsplash (see credits below)
- **SEO:** meta descriptions, Open Graph tags, `sitemap.xml`, `robots.txt`, JSON-LD organisation schema
- **Accessibility:** skip link, keyboard focus styles, ARIA labels, reduced-motion support
- **Responsive:** desktop, tablet and mobile layouts (hamburger menu under 860px)

## Run locally

The site works by simply opening `index.html`. For a proper local server:

```bash
# from this folder
python -m http.server 8123
# then open http://localhost:8123
```

## Customise

- **Colours & fonts:** all design tokens live at the top of `css/style.css` (`:root`).
- **Text:** edit the HTML directly — each page is self-contained and commented by section.
- **Logo:** `img/logo.png` is the official JIG badge (also used as the favicon). Replace it with a higher-resolution original if available.
- **Photos:** drop new files into `img/` and update the `src` attributes. Keep images under ~300 KB.
- **Contact details:** search for `jigindiatrust.org` and `+91 98100 12345` and replace across pages.

> The address, phone number, registration numbers, bank details and impact figures are **placeholders** for demonstration. Please replace them with the trust's real details before going live.

## Forms

Forms are front-end only (they show a confirmation and store nothing). To receive submissions:

1. Create a free form endpoint at [Formspree](https://formspree.io), [Getform](https://getform.io) or Google Forms.
2. Add its URL to the form tag:
   ```html
   <form data-form data-endpoint="https://formspree.io/f/YOUR_ID">
   ```
3. For donations, connect a payment gateway (Razorpay, Instamojo, UPI link) in place of the pledge form.

## Deploy on GitHub Pages

This repository is already set up for Pages via the `main` branch `/` root.

If you ever need to do it again:

```bash
git add .
git commit -m "Update site"
git push
```

Then in **GitHub → Settings → Pages**, choose **Deploy from a branch → main → / (root)** and save. The site goes live at:

`https://boxerdinesh88-png.github.io/jig-india-trust/`

The included `.nojekyll` file tells GitHub to serve the files as-is.

## Image credits

Photographs are from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license) (free for commercial and non-commercial use, no attribution required). Photos are illustrative and do not depict actual beneficiaries of the trust.

## License

Code: MIT. Text and branding: © Jig India Trust.
