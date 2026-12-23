# Yiskab Distinctive Nigeria Limited

Responsive website for **Yiskab Distinctive Nigeria Limited**, showcasing custom stainless steel fabrication for pharmaceutical, cosmetics, food & beverage, and related process industries.

## Features

- **Pages**: Home, About, Products/Catalog, and Contact with dynamic SEO metadata and Schema.org LocalBusiness markup.
- **Interactive Catalog**: Live keyword search, category filters, clickable product detail drawer with photo zoom lightbox, and online PDF catalog preview/download.
- **Multi-Item Enquiry List**: Buyers can add multiple products, tank calculations, and custom equipment specs into one enquiry and send them together.
- **Tank Capacity Calculator**: Live volume estimator for cylindrical, conical-bottom, and rectangular vessels (cm, m, or inches) with a proportional live diagram.
- **Custom Equipment Spec Builder**: 3-step guided configurator that attaches equipment requirements directly to the enquiry list.
- **Fabrication Process Timeline**: Interactive 4-step walkthrough of how custom projects move from sketch to handover.
- **Contact & Spam Protection**: Embedded interactive map of Meiran Road, Ijaiye Ojokoro, Lagos, copyable address, WhatsApp/call/email triggers, and a spam-protected enquiry form that works both with the Express backend (SMTP) and statically on GitHub Pages (optional Formspree or pre-filled email/WhatsApp handoff).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Updating Products, Photos & Catalogs

- **Products**: Edit `src/data/products.ts` and drop photos into `public/assets/products/`. Set `image: null` to show a clean labeled photo placeholder.
- **PDF Catalogs**: Replace the placeholder PDFs inside `public/catalogs/` and update `isPlaceholder: false` inside `src/data/catalogs.ts`.
- **Company Info**: Edit `src/data/siteConfig.ts`.

## Deploying to GitHub Pages (Free Static Hosting)

This repository includes `.github/workflows/deploy-pages.yml`.

1. Push this repository to GitHub (branch `main` or `master`).
2. In your GitHub repo, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. GitHub will automatically build with `GITHUB_PAGES=true npm run build` and publish your site at `https://<your-username>.github.io/<repo-name>/`.

For automatic inbox delivery on static GitHub Pages, optionally set a `VITE_FORMSPREE_URL` variable (e.g. a Formspree endpoint) at build time. Without it, visitors still get a validated, spam-checked form with one-click pre-filled **Email App** and **WhatsApp** handoff to `yiskabltd@gmail.com` / `09028279406`.

## Full-Stack Hosting (Direct SMTP Email Forwarding)

On a Node.js host (Render, Railway, Cloud Run, etc.):

- Build command: `npm run build`
- Start command: `npm start`
- Environment variables (see `.env.example`): `ENQUIRY_TO_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`.
