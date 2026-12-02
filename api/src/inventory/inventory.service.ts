import { expiryRisk } from './expiry-risk';
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StockMovementDto } from './dto/stock-movement.dto';

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  async move(userId: number, dto: StockMovementDto) {
    const facility = await this.prisma.db.orm.public.Facility.whereUnique({ id: dto.facilityId }).first();
    if (!facility) throw new NotFoundException('Facility not found');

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
        userId,
        type: dto.type,
        quantity: dto.quantity,
        note: dto.note,
      });
      return updatedBatch;
    });
  }

  async dashboard(facilityId?: number) {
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
