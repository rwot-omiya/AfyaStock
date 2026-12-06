import { expiryRisk } from './expiry-risk';
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StockMovementDto } from './dto/stock-movement.dto';
import { Role } from '../prisma/enums';

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  async move(user: { id: number; role: Role; facilityId?: number | null }, dto: StockMovementDto) {
    if (user.role !== Role.ADMIN && user.facilityId !== dto.facilityId) throw new ForbiddenException('You can only manage your assigned facility');
    const facility = await this.prisma.db.orm.public.Facility.whereUnique({ id: dto.facilityId }).first();
    if (!facility) throw new NotFoundException('Facility not found');
    if (!(await this.prisma.db.orm.public.Medicine.whereUnique({ id: dto.medicineId }).first())) throw new NotFoundException('Medicine not found');

    let batch = await this.prisma.db.orm.public.MedicineBatch
      .where({ medicineId: dto.medicineId, facilityId: dto.facilityId, batchNumber: dto.batchNumber })
      .first();
    const delta = dto.type === 'RECEIPT' ? dto.quantity : dto.type === 'SALE' || dto.type === 'WASTAGE' ? -Math.abs(dto.quantity) : dto.quantity;
    const next = (batch?.quantity ?? 0) + delta;
    if (next < 0) throw new ConflictException('Stock cannot become negative');

    return this.prisma.db.transaction(async (tx) => {
      const updatedBatch = batch
        ? await tx.orm.public.MedicineBatch.whereUnique({ id: batch.id }).update({
            quantity: next,
            expiryDate: new Date(dto.expiryDate),
            reorderLevel: dto.reorderLevel,
          })
        : await tx.orm.public.MedicineBatch.create({
            medicineId: dto.medicineId,
            facilityId: dto.facilityId,
            batchNumber: dto.batchNumber,
            quantity: next,
            expiryDate: new Date(dto.expiryDate),
            reorderLevel: dto.reorderLevel,
          });
      if (!updatedBatch) throw new ConflictException('Unable to update stock batch');
      await tx.orm.public.StockMovement.create({
        batchId: updatedBatch.id,
        userId: user.id,
        type: dto.type,
        quantity: dto.quantity,
        note: dto.note,
      });
      await tx.orm.public.AuditLog.create({ userId: user.id, action: 'CREATE', entity: 'StockMovement', entityId: updatedBatch.id, metadata: { type: dto.type, quantity: dto.quantity, facilityId: dto.facilityId } });
      return updatedBatch;
    });
  }

  async dashboard(user: { id: number; role: Role; facilityId?: number | null }) {
    const facilityId = user.role === Role.ADMIN ? undefined : user.facilityId ?? undefined;
    if (!facilityId && user.role !== Role.ADMIN) throw new ForbiddenException('Your account is not assigned to a facility');
    const query = facilityId
      ? this.prisma.db.orm.public.MedicineBatch.where({ facilityId })
      : this.prisma.db.orm.public.MedicineBatch;
    const batches = await query
      .include('medicine')
      .include('facility')
      .orderBy((batch) => batch.expiryDate.asc())
      .all();
    const today = new Date();
    return {
      batches,
      alerts: batches
        .filter((batch) => batch.quantity <= batch.reorderLevel || expiryRisk(batch.expiryDate, today) !== 'SAFE')
        .map((batch) => ({ type: batch.quantity <= batch.reorderLevel ? 'LOW_STOCK' : expiryRisk(batch.expiryDate, today), batch })),
    };
  }
}
