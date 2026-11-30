# Aqar Desk: real estate office system

Units/listings (board by status: available, reserved, rented, sold), owners (with commission), clients (tenants and buyers with budget), contracts, and rent/sale installments. **Creating an active contract generates its installment schedule automatically** (monthly from the start date, one row per month), and the Installments screen tracks pending, paid and overdue with a paid-on date. WhatsApp button on owners and clients. Dashboard, reports with CSV export, users and roles (admin, agent, accountant, viewer; only admin and accountant edit installments). English and Arabic (RTL), light and dark, mobile first.

**Known gaps:** contracts have no printable document or clause text yet (the base tracks terms and schedule, not the legal text), no photos or file uploads for listings, no public listing website, overdue status is set by hand after creation (the sample schedule marks past dues for demonstration), editing a contract does not regenerate its installments, no commission accounting. The Postgres adapter was not run against a live Postgres in this build.

