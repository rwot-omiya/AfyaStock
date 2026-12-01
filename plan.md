# AfyaStock implementation plan

## Product
AfyaStock is a lightweight East African medicine-availability and pharmacy-inventory network for licensed pharmacies, clinics, distributors, and patients.

## Design
Three candidate directions were considered: clinical blue dashboard (0.07), pharmacy-counter utility (0.06), and warm health-supply editorial (0.08). Chosen direction: **pharmacy-counter utility**.

- Design movement: calm operational software with the clarity of a well-organized pharmacy counter.
- Core principles: clear stock state, fast scanning, trustworthy timestamps, and low-bandwidth readability.
- Color philosophy: deep ink for trust, leaf green for available stock, amber for expiry risk, and coral for urgent action.
- Layout paradigm: a left operational rail with a wide work surface and compact status panels, not a centered marketing grid.
- Signature elements: pill-shaped status tags, batch cards with expiry bars, and a compact “last synced” marker.
- Interaction philosophy: every action should confirm its business consequence, such as stock movement, alert creation, or supplier request.
- Typography: Inter/system sans for operations and Georgia for occasional patient-facing editorial headlines.
- Brand essence: practical medicine visibility for local health businesses; clear, steady, accountable.
- Brand voice: “Know what is on the shelf.” and “Replenish before patients have to search twice.”
- Wordmark: a simple A formed from two leaves and a shelf line.
- Signature color: Afya leaf #277A5B.

## Structure
- `api/prisma`: normalized inventory, batch, facility, supplier, reorder, audit, and availability data.
- `api/src/auth`: JWT login and role guards.
- `api/src/facilities`: pharmacy registration and verification.
- `api/src/medicines`: medicine catalog and public availability search.
- `api/src/inventory`: batch stock changes and low-stock/expiry alerts.
- `api/src/reorders`: supplier replenishment workflow.
- `client/src`: responsive dashboard, inventory workflow, public medicine search, and admin review pages.
- `api/test` and `api/src/**/*.spec.ts`: unit and e2e coverage for stock, conflicts, role checks, and audit behavior.

## Delivery approach
Reuse the existing NestJS, Prisma, JWT, React, and Vite foundation. Replace library nouns with health-supply-chain entities, add an inventory transaction model rather than overwriting quantities, and keep patient-facing search read-only. The first release is a simulation-ready MVP; payment, SMS, WhatsApp, regulatory, and external supplier integrations are adapters rather than claims of live integration.
