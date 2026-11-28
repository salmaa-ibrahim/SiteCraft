# SiteCraft website

React + Vite + plain CSS. Public site, case studies, contact form and a mock-auth admin dashboard.

## Run
    npm install
    npm run dev       # development
    npm run build     # production build (dist/)

## Deploy to Vercel
`vercel.json` rewrites every path to `index.html`, so refresh, direct URLs and shared links work on all routes
(/, /services, /work, /projects/vozolegy, /about, /contact, /account, /dashboard). Unknown URLs show the custom 404 page.
Copy `.env.example` to `.env` for future API settings. No domain is hardcoded.

## Where to edit
- `src/data/projects.js` add projects (image, screenshots, liveUrl, case study text)
- `src/data/siteContent.js` hero, about, CTA and footer text and social links
- `src/data/testimonials.js` real testimonials only; the section stays hidden while empty
- `public/sitecraft-logo.png` the logo (used in the navbar, footer, dashboard and as the favicon)
- `public/` add `og-image.png` for social sharing

## Backend later
- `src/services/api.js` (contact form -> leads) and `src/services/auth.js` (mock login) are the only places to replace.
- Dashboard data lives in `src/dashboard/DashboardContext.jsx` as local mock state (resets on refresh).
- Dashboard edits do not change the public site yet; connect both to the same API to do that.
