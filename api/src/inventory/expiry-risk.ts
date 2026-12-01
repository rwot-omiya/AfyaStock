export type ExpiryRisk = 'SAFE' | 'WATCH' | 'URGENT';
export function expiryRisk(expiryDate: Date, now = new Date()): ExpiryRisk {
  const days = (expiryDate.getTime() - now.getTime()) / (24 * 60 * 60 * 1000);
  if (days < 30) return 'URGENT';
  if (days < 90) return 'WATCH';
  return 'SAFE';
}
