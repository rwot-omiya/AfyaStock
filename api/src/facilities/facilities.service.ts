import { Injectable, NotFoundException } from '@nestjs/common';
import { FacilityStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFacilityDto } from './dto/create-facility.dto';
@Injectable() export class FacilitiesService { constructor(private prisma:PrismaService){} create(dto:CreateFacilityDto){return this.prisma.facility.create({data:dto});} findAll(){return this.prisma.facility.findMany({orderBy:{name:'asc'}});} async verify(id:number,status:FacilityStatus){if(!await this.prisma.facility.findUnique({where:{id}}))throw new NotFoundException('Facility not found');return this.prisma.facility.update({where:{id},data:{status}});} }
