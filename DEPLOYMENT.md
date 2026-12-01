# AfyaStock deployment guide

## Local development

1. Copy `api/.env.example` to `api/.env` and set a PostgreSQL `DATABASE_URL` and strong `JWT_SECRET`.
2. Run `npm install` from the repository root.
3. Run `npx prisma generate --schema api/prisma/schema.prisma`.
4. Run `npx prisma migrate dev --schema api/prisma/schema.prisma` and `npm run prisma:seed --workspace api`.
5. Start the API with `npm run start:dev --workspace api`.
6. Start the client with `npm run dev --workspace client` and set `VITE_API_URL=http://localhost:3000`.

## Production API (Render or another container host)

Build command:

```bash
npm install && npx prisma generate --schema api/prisma/schema.prisma && npm run build --workspace api
```

Start command:

```bash
npx prisma migrate deploy --schema api/prisma/schema.prisma && npm run start --workspace api
```

Required runtime variables are `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `PORT`. Use `migrate deploy` in production, never `migrate dev`.

## Production client (Vercel)

Build command: `npm run build --workspace client`

Output directory: `client/dist`

Set `VITE_API_URL` to the public API URL. Configure the host to rewrite application routes to `index.html` so React Router deep links work.

## Release checks

Run `npm run build --workspace api`, `npm run test --workspace api`, and `npm run build --workspace client`. Verify CORS allows the deployed client origin, Prisma Client is generated during the build, and the production database has the committed migrations.
