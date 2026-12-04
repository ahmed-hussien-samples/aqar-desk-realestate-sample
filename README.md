# Aqar Desk (sample project)

A sample real estate office system for a fictional agency, by Ahmed Hussien (Cairo). All data is fictional demo data. No real company or client is involved.

Units/listings (board by status: available, reserved, rented, sold), owners (with commission), clients (tenants and buyers with budget), contracts, and rent/sale installments. **Creating an active contract generates its installment schedule automatically** (monthly from the start date, one row per month), and the Installments screen tracks pending, paid and overdue with a paid-on date. WhatsApp button on owners and clients. Dashboard, reports with CSV export, users and roles (admin, agent, accountant, viewer; only admin and accountant edit installments). English and Arabic (RTL), light and dark, mobile first.

**Known gaps:** contracts have no printable document or clause text yet (the base tracks terms and schedule, not the legal text), no photos or file uploads for listings, no public listing website, overdue status is set by hand after creation (the sample schedule marks past dues for demonstration), editing a contract does not regenerate its installments, no commission accounting.

- `web/`: React 18 + Vite + TypeScript + Tailwind, English and Arabic (RTL), light and dark. Deployed on GitHub Pages.
- `api/`: Hono on Cloudflare Workers with Neon Postgres. A generic schema-driven API: tables, validation, roles, computed fields and hooks come from `web/schema.ts` and `web/app.config.ts`.

Each browser gets its own private demo workspace, seeded on first visit. "Reset sample data" (admin) re-seeds it. Demo logins are shown on the sign-in page (password `demo1234`).

Live: https://ahmed-hussien-samples.github.io/aqar-desk-realestate-sample/

Run: `cd web && npm i && VITE_API_URL=<api url> npm run dev`. API secrets: DATABASE_URL, ADMIN_KEY, SESSION_SECRET. Demo-only password hashing, not for real accounts.
