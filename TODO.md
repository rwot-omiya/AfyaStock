# AfyaStock delivery outcomes

## Product MVP
- [ ] A visitor can search the medicine catalog by generic name, strength, and area, and sees participating facilities, availability state, and last-updated time.
- [ ] A verified pharmacy staff user can manage medicine batches with quantity, reorder level, expiry date, and supplier.
- [ ] The system creates low-stock and near-expiry alerts without exposing patient data.
- [ ] A pharmacy staff user can submit a replenishment request and a distributor can update it through submitted, accepted, fulfilled, or cancelled states.
- [ ] An administrator can verify facilities, manage catalog data, inspect audit history, and view aggregated indicators.
- [ ] The interface is responsive and usable on low-cost Android-sized screens.

## Safety and access
- [ ] Roles are enforced for admin, pharmacy staff, distributor, and patient/read-only access.
- [ ] Passwords are hashed, JWTs are validated, and protected routes reject missing or insufficient roles.
- [ ] The MVP stores only operational supply-chain data and includes privacy and last-synced labels.

## Advanced feature
- [ ] Implement the advanced feature: visual weekly calendar view for space bookings is replaced by a supply-chain-specific advanced feature: expiry-risk forecasting that groups batches into safe, watch, and urgent windows.

## Quality and delivery
- [ ] Unit tests cover stock movement, expiry-risk calculation, and role-sensitive service logic.
- [ ] E2E tests cover login, public availability search, protected inventory changes, and replenishment state transitions.
- [ ] README contains features, stack, setup, screenshots placeholders, and live URL placeholders.
- [ ] DEPLOYMENT.md documents local, Render API, and Vercel client deployment.
- [ ] CONTRIBUTIONS.md contains a contribution-log template for every team member.
- [ ] Main remains deployable; features use short-lived branches and pull requests.
