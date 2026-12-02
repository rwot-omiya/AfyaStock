import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ReorderStatus } from '../prisma/enums';

@Injectable()
export class ReordersService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: number, dto: any) {
    return this.prisma.db.orm.public.ReorderRequest.create({
      facilityId: dto.facilityId,
      medicineId: dto.medicineId,
      quantity: dto.quantity,
      supplierId: dto.supplierId,
      note: dto.note,
      requestedBy: userId,
      status: ReorderStatus.SUBMITTED,
    });
  }

  findAll() {
    return this.prisma.db.orm.public.ReorderRequest
      .include('medicine')
      .include('facility')
      .include('supplier')
      .include('requester', (requester) => requester.select('name', 'email'))
      .orderBy((request) => request.createdAt.desc())
      .all();
  }

  async update(id: number, status: ReorderStatus) {
    if (!(await this.prisma.db.orm.public.ReorderRequest.whereUnique({ id }).first())) {
      throw new ConflictException('Replenishment request not found');
    }
    return this.prisma.db.orm.public.ReorderRequest.whereUnique({ id })
      .include('medicine')
      .include('facility')
      .include('supplier')
      .update({ status });
  }
}
