# Mustafa Alsalhi | CodeMSA — Portfolio

Personal portfolio website for **Mustafa Mohammed Yaseen Saleh (`Mustafa Alsalhi | CodeMSA`)**, **Full Stack React & .NET Developer**.

Built with **React 19**, **TypeScript (`strict: true`)**, **Vite**, and **Tailwind CSS v4** — featuring native **Arabic / English (`RTL / LTR`)** support, **Dark / Light** theme with zero-flash initialization, accessible modals/tabs (`a11y`), and subtle GPU-accelerated motion.

## Featured Systems

- **PharmaPlus ERP** — Pharmacy ERP, POS & SaaS with double-entry accounting and FEFO batch tracking.
- **FactoryFlow ERP** — Multi-Organization industrial ERP with production workflows, QA, and financial reporting.
- **Multi-Vendor E-Commerce & Delivery Platform (Asalah Store)** — Unified web & mobile backend with geo-distance delivery fees and Railway deployment.
- **HotelPro** — Enterprise hospitality management with 9 user roles, 50+ permissions, dynamic pricing, and xUnit tests.

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4
- **Tooling:** Vite 6
- **Architecture:** Strict typed data layer, Context API (`LanguageContext`, `ThemeContext`, `ToastContext`), custom hooks (`useScrollSpy`, `useRevealOnScroll`, `useAnimatedCounter`)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Configuration Before Deployment

Update placeholder values in `src/config/site.config.ts`:
- `email`, `phone`, `whatsappNumber`, `linkedinUrl`, `cvUrl`, `siteUrl`, and `contactEndpoint` (optional webhook; falls back transparently to direct `mailto:` / WhatsApp when empty).
- Update `[SITE_DOMAIN]` in `public/robots.txt` and `public/sitemap.xml`.

## Deployment on Render (Static Site)

- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Rewrite Rule:** `/*` → `/index.html` (`Rewrite`)
