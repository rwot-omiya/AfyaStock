import * as bcrypt from 'bcrypt';
import { db } from '../src/prisma/db';
import { FacilityStatus, Role, StockMovementType } from '../src/prisma/enums';

async function main() {
  await db.orm.public.AuditLog.where({}).deleteAll();
  await db.orm.public.StockMovement.where({}).deleteAll();
  await db.orm.public.MedicineBatch.where({}).deleteAll();
  await db.orm.public.ReorderRequest.where({}).deleteAll();
  await db.orm.public.Medicine.where({}).deleteAll();
  await db.orm.public.Supplier.where({}).deleteAll();
  await db.orm.public.User.where({}).deleteAll();
  await db.orm.public.Facility.where({}).deleteAll();

  const facility = await db.orm.public.Facility.create({
    name: 'Kampala Community Pharmacy',
    district: 'Kampala',
    address: 'Kampala Road',
    phone: '+256700000000',
    status: FacilityStatus.VERIFIED,
  });
  const supplier = await db.orm.public.Supplier.create({
    name: 'EastCare Distributors',
    phone: '+256711111111',
    email: 'orders@eastcare.example',
  });
  const medicineData = [
    { genericName: 'Artemether/Lumefantrine', strength: '20/120 mg', form: 'Tablet', packSize: '24 tablets' },
    { genericName: 'Amoxicillin', strength: '500 mg', form: 'Capsule', packSize: '100 capsules' },
    { genericName: 'Paracetamol', strength: '500 mg', form: 'Tablet', packSize: '100 tablets' },
    { genericName: 'Oral Rehydration Salts', strength: '20.5 g', form: 'Sachet', packSize: '100 sachets' },
    { genericName: 'Amlodipine', strength: '5 mg', form: 'Tablet', packSize: '100 tablets' },
  ];
  const medicines = await Promise.all(medicineData.map((data) => db.orm.public.Medicine.create(data)));
  const hash = await bcrypt.hash('Password123!', 12);
  const staff = await db.orm.public.User.create({ name: 'Pharmacy Manager', email: 'staff@afyastock.example', passwordHash: hash, role: Role.PHARMACY_STAFF, facilityId: facility.id });
  await db.orm.public.User.create({ name: 'AfyaStock Admin', email: 'admin@afyastock.example', passwordHash: hash, role: Role.ADMIN });
  await db.orm.public.User.create({ name: 'EastCare Distributor', email: 'distributor@afyastock.example', passwordHash: hash, role: Role.DISTRIBUTOR });

  for (const [i, medicine] of medicines.entries()) {
    const batch = await db.orm.public.MedicineBatch.create({
      medicineId: medicine.id,
      facilityId: facility.id,
      batchNumber: `AFY-${100 + i}`,
      quantity: i === 1 ? 6 : 40,
      reorderLevel: 10,
      expiryDate: new Date(Date.now() + (i === 2 ? 20 : 180) * 86400000),
    });
    await db.orm.public.StockMovement.create({ batchId: batch.id, userId: staff.id, type: StockMovementType.RECEIPT, quantity: batch.quantity, note: 'Opening stock' });
  }
  await db.orm.public.ReorderRequest.create({ facilityId: facility.id, supplierId: supplier.id, medicineId: medicines[1].id, quantity: 100, status: 'SUBMITTED', requestedBy: staff.id });
  console.log('AfyaStock seed complete');
}

main().catch(console.error).finally(() => db.close());
