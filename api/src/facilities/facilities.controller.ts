import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { Role } from '../prisma/enums';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; import { Roles } from '../auth/roles.decorator'; import { RolesGuard } from '../auth/roles.guard'; import { CreateFacilityDto } from './dto/create-facility.dto'; import { FacilitiesService } from './facilities.service';
import { UpdateFacilityStatusDto } from './dto/update-facility-status.dto';
@Controller('facilities') export class FacilitiesController { constructor(private service:FacilitiesService){} @Get() findAll(){return this.service.findAll();} @Post() @UseGuards(JwtAuthGuard) create(@Body()dto:CreateFacilityDto){return this.service.create(dto);} @Patch(':id/status') @UseGuards(JwtAuthGuard,RolesGuard) @Roles(Role.ADMIN) verify(@Param('id',ParseIntPipe)id:number,@Body()dto:UpdateFacilityStatusDto){return this.service.verify(id,dto.status);} }
