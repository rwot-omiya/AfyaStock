export const Role = {
  PATIENT: 'PATIENT',
  PHARMACY_STAFF: 'PHARMACY_STAFF',
  DISTRIBUTOR: 'DISTRIBUTOR',
  ADMIN: 'ADMIN',
} as const;
export type Role = (typeof Role)[keyof typeof Role];

export const FacilityStatus = { PENDING: 'PENDING', VERIFIED: 'VERIFIED', SUSPENDED: 'SUSPENDED' } as const;
export type FacilityStatus = (typeof FacilityStatus)[keyof typeof FacilityStatus];

export const ReorderStatus = { DRAFT: 'DRAFT', SUBMITTED: 'SUBMITTED', ACCEPTED: 'ACCEPTED', FULFILLED: 'FULFILLED', CANCELLED: 'CANCELLED' } as const;
export type ReorderStatus = (typeof ReorderStatus)[keyof typeof ReorderStatus];

export const StockMovementType = { RECEIPT: 'RECEIPT', SALE: 'SALE', WASTAGE: 'WASTAGE', ADJUSTMENT: 'ADJUSTMENT' } as const;
export type StockMovementType = (typeof StockMovementType)[keyof typeof StockMovementType];
