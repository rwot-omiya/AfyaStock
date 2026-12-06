# AfyaStock East Africa

AfyaStock is a medicine-availability and pharmacy-inventory network for East African health businesses. It helps licensed pharmacies record batch stock, identify low-stock and expiry risk, submit replenishment requests, and publish recently reported medicine availability to patients.

## Why this project

Uganda’s Ministry of Health has identified limited visibility of medicines as a contributor to stock-outs, wastage, and counterfeit-product risk. AfyaStock focuses on the operational layer that a small pharmacy can actually adopt: inventory records, expiry alerts, supplier requests, and trustworthy last-updated availability. It does not diagnose, prescribe, or advertise medicines.

## MVP features

The public page searches medicines by generic name and district. Pharmacy staff can record receipts, sales, wastage, and adjustments. The dashboard highlights low-stock and expiry-risk batches. Distributors and administrators can view replenishment requests, while administrators can review facilities. JWT roles protect operational routes, and the API records stock movements instead of silently overwriting quantities.

## Stack

The API uses NestJS, Prisma, PostgreSQL, bcrypt, JWT, class-validator, and Jest. The client uses React, React Router, Vite, and responsive CSS. The normalized schema contains facilities, suppliers, medicines, batches, stock movements, replenishment requests, users, and audit logs.

## Setup

Create `api/.env` from `api/.env.example`, set a PostgreSQL `DATABASE_URL` and `JWT_SECRET`, then run:

```bash
npm install
npm run prisma:contract --workspace api
npm run prisma:plan --workspace api
npm run prisma:migrate --workspace api
npm run prisma:seed --workspace api
npm run start:dev --workspace api
```

AfyaStock uses Prisma ORM `8.0.0-rc.36` with the PostgreSQL runtime `@prisma/orm-postgres@8.0.0-rc.25`. Prisma 8 emits a checked-in contract instead of generating the legacy Prisma Client. A real PostgreSQL `DATABASE_URL` is required for `prisma:db-sign` and `prisma:migrate`; contract emission and application builds can run without a database.

In another terminal, set `client/.env` to `VITE_API_URL=http://localhost:3000` and run `npm run dev --workspace client`.

Seed users are `staff@afyastock.example`, `admin@afyastock.example`, and `distributor@afyastock.example`, all using `Password123!` for local demonstration only.

## Tests and production

Run `npm run test --workspace api`, `npm run build --workspace api`, and `npm run build --workspace client`. Database-backed e2e tests require `RUN_E2E=1` and a real PostgreSQL `DATABASE_URL`. Production deployment instructions are in [DEPLOYMENT.md](DEPLOYMENT.md), the project plan is in [plan.md](plan.md), and team contribution records belong in [CONTRIBUTIONS.md](CONTRIBUTIONS.md).

## SDGs and responsible scope

AfyaStock primarily supports SDG 3, Good Health and Well-Being. It also contributes to SDG 8 through pharmacy productivity and local digital jobs, SDG 9 through health-supply-chain infrastructure, SDG 10 through better local availability visibility, SDG 12 through reduced expiry waste, and SDG 17 through pharmacy–supplier collaboration. The first release minimizes personal health data and displays availability with a last-updated time so users understand that a report is not a guarantee.

## Submission evidence and live URLs

The repository currently contains no verified public deployment URL or generated screenshot set. Before submission, add the real API URL and client URL here, plus screenshots in `docs/screenshots/` captured from the deployed or locally verified application. Do not replace these fields with placeholder URLs.

- Client URL: **Pending deployment evidence**
- API URL: **Pending deployment evidence**
- Health check: `GET <API_URL>/health` should return `{ "status": "ok" }`.

## Verification status

Verified in the current workspace: API TypeScript build, client Vite build, `git diff --check`, and two expiry-risk unit tests. The database-backed e2e suite remains intentionally skipped unless `RUN_E2E=1` and a real PostgreSQL `DATABASE_URL` are supplied. See [TODO.md](TODO.md) for the submission checklist and [CONTRIBUTIONS.md](CONTRIBUTIONS.md) for the evidence-based contribution log.

## Schema decisions

AfyaStock keeps facilities, medicines, batches, movements, suppliers, users, and replenishment requests as normalized relational models. A batch references both a medicine and facility through foreign keys rather than embedding medicine or facility objects. This prevents duplicated names, makes stock quantities independently auditable, supports facility-scoped authorization, and lets availability and replenishment queries use indexed relationships. Expiry-risk alerts are derived at read time from `expiryDate` and current quantity; they are not stored as stale duplicated flags.
