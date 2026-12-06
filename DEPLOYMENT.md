# AfyaStock deployment guide

## Local development

1. Copy `api/.env.example` to `api/.env` and set a PostgreSQL `DATABASE_URL` and strong `JWT_SECRET`.
2. Run `npm install` from the repository root.
3. Emit the Prisma 8 contract with `npm run prisma:contract --workspace api`.
4. For an existing database, sign it once with `npm run prisma:db-sign --workspace api`. For a new database, skip signing.
5. Plan the baseline or schema change with `npm run prisma:plan --workspace api`.
6. Run `npm run prisma:migrate --workspace api` to apply the Prisma 8 migration plan.
7. Seed demo data with `npm run prisma:seed --workspace api`.
8. Start the API with `npm run start:dev --workspace api`.
9. Start the client with `npm run dev --workspace client` and set `VITE_API_URL=http://localhost:3000`.

Prisma 8 does not use `prisma generate`, `prisma migrate dev`, or `prisma db seed`. The checked-in `api/src/prisma/contract.json` and `api/src/prisma/contract.d.ts` are emitted with `prisma contract emit`. The database migration workflow is `contract emit`, `migration plan`, then `db migrate`; the `prisma:migrate` script runs the final apply step.

## Production API (Render or another container host)

Build command:

```bash
npm install && npm run prisma:contract --workspace api && npm run build --workspace api
```

Before the first deployment to an existing database, run the one-time signing step from a controlled environment:

```bash
npm run prisma:db-sign --workspace api
```

After committing the generated migration plan, apply it during release/startup:

```bash
npm run prisma:migrate --workspace api && npm run start --workspace api
```

Run seeding separately and only when demo data is intentionally required:

```bash
npm run prisma:seed --workspace api
```

Required runtime variables are `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `PORT`. Never commit real credentials. The current sandbox has no hosted PostgreSQL connection, so database signing, migration application, and database-backed e2e execution remain deployment-time steps.

## Production client (Vercel)

Build command: `npm run build --workspace client`

Output directory: `client/dist`

Set `VITE_API_URL` to the public API URL. Configure the host to rewrite application routes to `index.html` so React Router deep links work.

## Release checks

Run `npm run prisma:contract --workspace api`, `npm run build --workspace api`, `npm run test --workspace api`, and `npm run build --workspace client`. For a database-backed release, also run `RUN_E2E=1 npm run test --workspace api` with a disposable PostgreSQL database. Verify CORS allows the deployed client origin and that the target database has been signed or initialized through the Prisma 8 migration workflow.

## Final verification record

Before calling a deployment complete, run the following against the deployed API and record the provider-specific URLs and output in the submission materials:

```bash
curl -fsS "$API_URL/health"
# expected: JSON with status "ok"
curl -fsS "$API_URL/medicines/availability?search=paracetamol&district=Kampala"
```

Run Prisma contract/migration commands only against a controlled database, take a provider backup before schema changes, and keep `DATABASE_URL` and `JWT_SECRET` in the provider secret manager rather than the repository. The current repository does not claim a live provider, URL, backup, or migration result because those details were not supplied or verified. Add them here once established.

### Submission evidence still pending

- API provider and URL: pending
- Client provider and URL: pending
- Health-check output: pending
- Database migration/backup evidence: pending
- Screenshots from the verified deployment: pending
