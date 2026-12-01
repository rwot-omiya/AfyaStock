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
npx prisma generate --schema api/prisma/schema.prisma
npx prisma migrate dev --schema api/prisma/schema.prisma
npm run prisma:seed --workspace api
npm run start:dev --workspace api
```

In another terminal, set `client/.env` to `VITE_API_URL=http://localhost:3000` and run `npm run dev --workspace client`.

Seed users are `staff@afyastock.example`, `admin@afyastock.example`, and `distributor@afyastock.example`, all using `Password123!` for local demonstration only.

## Tests and production

Run `npm run test --workspace api`, `npm run build --workspace api`, and `npm run build --workspace client`. Production deployment instructions are in [DEPLOYMENT.md](DEPLOYMENT.md), the project plan is in [plan.md](plan.md), and team contribution records belong in [CONTRIBUTIONS.md](CONTRIBUTIONS.md).

## SDGs and responsible scope

AfyaStock primarily supports SDG 3, Good Health and Well-Being. It also contributes to SDG 8 through pharmacy productivity and local digital jobs, SDG 9 through health-supply-chain infrastructure, SDG 10 through better local availability visibility, SDG 12 through reduced expiry waste, and SDG 17 through pharmacy–supplier collaboration. The first release minimizes personal health data and displays availability with a last-updated time so users understand that a report is not a guarantee.
