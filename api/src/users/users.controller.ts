import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { Role } from '../prisma/enums';
import { PrismaService } from '../prisma/prisma.service';

interface AuthenticatedRequest {
  user: { id: number; name: string; email: string; role: string };
}

@Controller('users')
export class UsersController {
  constructor(private readonly prisma: PrismaService) {}
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() request: AuthenticatedRequest) {
    return request.user;
  }

  @Get('audit')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  getAudit() {
    return this.prisma.db.orm.public.AuditLog.include('user', (user) => user.select('name', 'email')).orderBy((event) => event.createdAt.desc()).all();
  }
}
