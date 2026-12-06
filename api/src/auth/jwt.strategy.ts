import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Role } from '../prisma/enums';
import { PrismaService } from '../prisma/prisma.service';
import { ExtractJwt, Strategy } from 'passport-jwt';
export interface JwtPayload { sub: number; email: string; role: Role; name: string; facilityId?: number; }
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService, private readonly prisma: PrismaService) { super({ jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), ignoreExpiration: false, secretOrKey: config.get<string>('JWT_SECRET') || 'development-only-secret' }); }
  async validate(payload: JwtPayload) {
    const user = await this.prisma.db.orm.public.User.whereUnique({ id: payload.sub }).first();
    if (!user) throw new UnauthorizedException('Account no longer exists');
    return { id: user.id, email: user.email, role: user.role, name: user.name, facilityId: user.facilityId };
  }
}
