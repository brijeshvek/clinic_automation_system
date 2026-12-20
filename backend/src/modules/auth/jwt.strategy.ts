import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthUser } from '../../common/decorators/current-user.decorator';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get<string>('JWT_ACCESS_SECRET') || 'nexvora-dev-access-secret',
    });
  }

  async validate(payload: AuthUser): Promise<AuthUser> {
    return {
      sub: payload.sub,
      email: payload.email,
      clinicId: payload.clinicId,
      roles: payload.roles || [],
      permissions: payload.permissions || [],
    };
  }
}
