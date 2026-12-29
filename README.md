# SIGMA — Cash for Gold (Frontend)

Phase 1 frontend foundation for **SIGMA — Cash for Gold**, a gold-buying startup in India. Built as a responsive, frontend-only single-page application using React, Vite, TypeScript, and Tailwind CSS v4.

## Tech Stack

- **Core:** React, Vite, TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS custom properties
- **Routing:** React Router (`react-router-dom`)
- **UI & Animation:** Motion (`motion`), Lucide React (`lucide-react`), Swiper.js (`swiper`)
- **Forms & Validation:** React Hook Form, Zod, `@hookform/resolvers`
- **Tooling:** ESLint, Prettier

No backend, database, Firebase, Supabase, or authentication system is included.

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

| Command                | Description                                                         |
| ---------------------- | ------------------------------------------------------------------- |
| `npm run dev`          | Start the local Vite development server                             |
| `npm run build`        | Run TypeScript project build and bundle for production into `dist/` |
| `npm run preview`      | Preview the production build locally                                |
| `npm run typecheck`    | Run TypeScript type checks without emitting files                   |
| `npm run lint`         | Run ESLint across the repository                                    |
| `npm run lint:fix`     | Automatically fix supported ESLint issues                           |
| `npm run format`       | Format files with Prettier                                          |
| `npm run format:check` | Check formatting with Prettier                                      |

## Folder Structure

```text
sigma-gold/
├── public/
│   ├── logo/          # Place original SIGMA eagle logo & OG image here
│   ├── images/
│   │   ├── hero/
│   │   ├── services/
│   │   ├── about/
│   │   └── branches/
│   ├── icons/         # Favicon and app icons
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/    # TopBar, Navbar, Footer, MainLayout
│   │   ├── sections/  # Reserved for Phase 2 homepage/page sections
│   │   ├── common/    # Button, Container, SectionHeading, ScrollToTop, etc.
│   │   └── ui/
│   ├── config/        # SEO & structured data helpers
│   ├── data/          # Centralized business config, rates, nav, services, branches, FAQ
│   ├── hooks/
│   ├── pages/         # Route placeholder pages
│   ├── styles/        # Shared CSS keyframes & animation helpers
│   ├── types/         # Shared TypeScript interfaces
│   └── utils/         # currency, goldCalculator, whatsapp helpers
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Centralized Configuration

All business details live in [`src/data/company.ts`](src/data/company.ts) using clearly marked placeholders. Replace those values with client-verified details before publishing:

- Phone number and WhatsApp number
- Email address and office address
- Business hours and social media URLs
- Production domain (`websiteUrl`)
- Original SIGMA eagle logo asset in `public/logo/`

Gold rates in [`src/data/goldRates.ts`](src/data/goldRates.ts) are **manually maintained indicative reference values**, not live market feeds.

## Static Hosting & SPA Routing Fallback

Because this app uses client-side routing (`BrowserRouter`), configure your static host to serve `index.html` for unknown routes:

- **Netlify (`public/_redirects`):**
  ```text
  /* /index.html 200
  ```
- **Vercel (`vercel.json`):**
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
- **Nginx:**
  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

## SEO & Future Prerendering Strategy

- Initial page title, meta description, Open Graph placeholders, and Twitter card placeholders are configured in `index.html`.
- `public/robots.txt` and `public/sitemap.xml` are prepared as templates—replace `[REPLACE_WITH_PRODUCTION_DOMAIN]` before launch.
- `src/config/seo.ts` provides a `buildOrganizationJsonLd()` helper that returns `null` until verified business contact details and a live domain are configured.
- **Future prerendering:** For improved search indexing of public routes (`/`, `/about`, `/services`, `/gold-rate`, `/branches`, `/contact`, `/privacy-policy`, `/terms-and-conditions`), Phase 3 can add build-time prerendering (e.g., `vite-ssg` or a post-build Playwright/Puppeteer snapshot script) to emit static HTML per route alongside per-route `<title>` and meta descriptions.

## Current Status — Phase 1 Complete

Only the project foundation, design system, routing, reusable primitives, placeholder pages, and centralized configuration are implemented. Full homepage and page sections are intentionally deferred to Phase 2 pending approval.
