import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { and } from '@prisma/orm-postgres/orm-client';

@Injectable()
export class MedicinesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateMedicineDto) {
    return this.prisma.db.orm.public.Medicine.create(dto);
  }

  findAll(search?: string) {
    const query = search
      ? this.prisma.db.orm.public.Medicine.where((medicine) => medicine.genericName.ilike(`%${search}%`))
      : this.prisma.db.orm.public.Medicine;
    return query
      .include('batches', (batches) => batches.include('facility').orderBy((batch) => batch.expiryDate.asc()))
      .orderBy((item) => item.genericName.asc())
      .all();
  }

  findOne(id: number) {
    return this.prisma.db.orm.public.Medicine.whereUnique({ id })
      .include('batches', (batches) => batches.include('facility'))
      .first();
  }

  availability(search?: string, district?: string) {
    const facility = district ? { district, status: 'VERIFIED' } : { status: 'VERIFIED' };
    const query = this.prisma.db.orm.public.Medicine.where((medicine) =>
      medicine.batches.some((batch) => and(batch.quantity.gt(0), batch.facility.some(facility))),
    );
    const filtered = search ? query.where((medicine) => medicine.genericName.ilike(`%${search}%`)) : query;
    return filtered
      .include('batches', (batches) =>
        batches.where((batch) => and(batch.quantity.gt(0), batch.facility.some(facility))).include('facility').orderBy((batch) => batch.lastUpdatedAt.desc()),
      )
      .orderBy((item) => item.genericName.asc())
      .all();
  }
}
