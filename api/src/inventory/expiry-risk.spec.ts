import { expiryRisk } from './expiry-risk';
describe('expiryRisk', () => {
  const now = new Date('2026-01-01T00:00:00.000Z');
  it('marks batches under 30 days as urgent', () => expect(expiryRisk(new Date('2026-01-20T00:00:00.000Z'), now)).toBe('URGENT'));
  it('marks batches 90 days or more out as safe', () => expect(expiryRisk(new Date('2026-05-01T00:00:00.000Z'), now)).toBe('SAFE'));
});
