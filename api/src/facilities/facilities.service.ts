import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FacilityStatus } from '../prisma/enums';
import { CreateFacilityDto } from './dto/create-facility.dto';

@Injectable()
export class FacilitiesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateFacilityDto) {
    return this.prisma.db.orm.public.Facility.create(dto);
  }

  findAll() {
    return this.prisma.db.orm.public.Facility.orderBy((facility) => facility.name.asc()).all();
  }

  async verify(id: number, status: FacilityStatus) {
    if (!(await this.prisma.db.orm.public.Facility.whereUnique({ id }).first())) {
      throw new NotFoundException('Facility not found');
    }
    return this.prisma.db.orm.public.Facility.whereUnique({ id }).update({ status });
  }
}
