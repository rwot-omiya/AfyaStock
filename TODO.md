# AfyaStock submission checklist

This checklist records what is implemented in the repository and what still requires environment or team evidence. It intentionally does not claim a live deployment, screenshots, reviewed pull requests, or database-backed e2e results that have not been verified here.

## Implemented and verified in this workspace
- [x] Public medicine availability search by generic name and district, with strength, facility, status, and last-updated time.
- [x] JWT authentication with bcrypt password hashing and database-backed role/facility validation.
- [x] Role-aware frontend routes and backend guards for pharmacy staff, distributor, administrator, and patient access.
- [x] Inventory movement validation, facility scoping, negative-stock protection, low-stock alerts, and expiry-risk calculation.
- [x] Replenishment creation, validation, facility ownership, and legal submitted/accepted/fulfilled/cancelled transitions.
- [x] Facility verification status endpoint and responsive operations UI controls.
- [x] Health endpoint at `GET /health`.
- [x] Responsive UI focus states, loading/error/empty states, and centralized authenticated API handling.
- [x] API unit tests pass: 2 expiry-risk tests. API/client production builds pass.

## Requires a real PostgreSQL environment
- [ ] Run `RUN_E2E=1 npm run test --workspace api` against a disposable seeded PostgreSQL database and record the result.
- [ ] Apply the Prisma 8 migration/contract workflow to the chosen production database and verify `GET /health` and login.
- [ ] Run a manual Postman smoke test using `docs/postman_collection.json`.

## Submission evidence still to supply
- [ ] Add verified screenshots to `docs/screenshots/`.
- [ ] Add the actual deployed API and client URLs to README and DEPLOYMENT.md.
- [ ] Replace the contribution placeholders with the actual team member names, branches, PR links, and review evidence.
- [ ] Record the actual deployment provider, environment variable configuration, and migration/backup evidence.

## Advanced feature
- [x] Expiry-risk forecasting is implemented as deterministic safe/watch/urgent windows derived from batch expiry dates and surfaced as dashboard alerts.
