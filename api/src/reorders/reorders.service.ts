import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ReorderStatus, Role } from '../prisma/enums';
import { CreateReorderDto } from './dto/create-reorder.dto';

@Injectable()
export class ReordersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(user: { id: number; role: Role; facilityId?: number | null }, dto: CreateReorderDto) {
    const facilityId = user.role === Role.ADMIN ? dto.facilityId : user.facilityId;
    if (!facilityId) throw new ForbiddenException('A facility is required for replenishment requests');
    if (user.role !== Role.ADMIN && dto.facilityId && dto.facilityId !== user.facilityId) throw new ForbiddenException('You can only request stock for your assigned facility');
    if (!(await this.prisma.db.orm.public.Facility.whereUnique({ id: facilityId }).first())) throw new NotFoundException('Facility not found');
    if (!(await this.prisma.db.orm.public.Medicine.whereUnique({ id: dto.medicineId }).first())) throw new NotFoundException('Medicine not found');
    const created = await this.prisma.db.orm.public.ReorderRequest.create({
      facilityId,
      medicineId: dto.medicineId,
      quantity: dto.quantity,
      supplierId: dto.supplierId,
      note: dto.note,
      requestedBy: user.id,
      status: ReorderStatus.SUBMITTED,
    });
    await this.prisma.db.orm.public.AuditLog.create({ userId: user.id, action: 'CREATE', entity: 'ReorderRequest', entityId: created.id, metadata: { facilityId, medicineId: dto.medicineId, quantity: dto.quantity } });
    return created;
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

  async update(id: number, status: ReorderStatus, userId: number) {
    const current = await this.prisma.db.orm.public.ReorderRequest.whereUnique({ id }).first();
    if (!current) throw new ConflictException('Replenishment request not found');
    const allowed: Record<ReorderStatus, ReorderStatus[]> = {
      [ReorderStatus.DRAFT]: [ReorderStatus.SUBMITTED, ReorderStatus.CANCELLED],
      [ReorderStatus.SUBMITTED]: [ReorderStatus.ACCEPTED, ReorderStatus.CANCELLED],
      [ReorderStatus.ACCEPTED]: [ReorderStatus.FULFILLED, ReorderStatus.CANCELLED],
      [ReorderStatus.FULFILLED]: [], [ReorderStatus.CANCELLED]: [],
    };
    if (!allowed[current.status].includes(status)) throw new ConflictException(`Cannot change ${current.status} request to ${status}`);
    const updated = await this.prisma.db.orm.public.ReorderRequest.whereUnique({ id })
      .include('medicine')
      .include('facility')
      .include('supplier')
      .update({ status });
    await this.prisma.db.orm.public.AuditLog.create({ userId, action: 'UPDATE_STATUS', entity: 'ReorderRequest', entityId: id, metadata: { from: current.status, to: status } });
    return updated;
  }
}
