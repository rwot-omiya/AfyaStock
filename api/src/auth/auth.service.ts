import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService) {}
  async register(dto: RegisterDto) { const email=dto.email.toLowerCase(); if(await this.prisma.user.findUnique({where:{email}})) throw new ConflictException('An account with this email already exists'); const user=await this.prisma.user.create({data:{name:dto.name,email,passwordHash:await bcrypt.hash(dto.password,12),role:Role.PATIENT}}); return this.issue(user); }
  async login(dto: LoginDto) { const user=await this.prisma.user.findUnique({where:{email:dto.email.toLowerCase()}}); if(!user || !(await bcrypt.compare(dto.password,user.passwordHash))) throw new UnauthorizedException('Invalid email or password'); return this.issue(user); }
  private issue(user: {id:number;email:string;name:string;role:Role;facilityId:number|null}) { return {access_token:this.jwt.sign({sub:user.id,email:user.email,name:user.name,role:user.role,facilityId:user.facilityId??undefined}),user:{id:user.id,name:user.name,email:user.email,role:user.role,facilityId:user.facilityId}}; }
}
