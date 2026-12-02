import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Role } from '../prisma/enums';
import { ExtractJwt, Strategy } from 'passport-jwt';
export interface JwtPayload { sub: number; email: string; role: Role; name: string; facilityId?: number; }
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) { super({ jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), ignoreExpiration: false, secretOrKey: config.get<string>('JWT_SECRET') ?? 'development-only-secret' }); }
  validate(payload: JwtPayload) { return { id: payload.sub, email: payload.email, role: payload.role, name: payload.name, facilityId: payload.facilityId }; }
}
