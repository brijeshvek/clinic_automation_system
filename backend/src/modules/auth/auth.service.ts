import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import { PrismaService } from '../../database/prisma.service';
import { AuditLogsService } from '../audit-logs/audit-logs.module';
import {
  ChangePasswordDto,
  ForgotPasswordDto,
  LoginDto,
  RegisterDto,
  ResetPasswordDto,
  VerifyOtpDto,
} from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly audit: AuditLogsService,
  ) {}

  private hashValue(val: string) {
    return crypto.createHash('sha256').update(val).digest('hex');
  }

  private async getUserRolesAndPerms(userId: string) {
    const userRoles = await this.prisma.userRole.findMany({
      where: { userId },
      include: {
        role: {
          include: { permissions: { include: { permission: true } } },
        },
      },
    });
    const roles = userRoles.map((ur) => ur.role.name);
    const permSet = new Set<string>();
    for (const ur of userRoles) {
      for (const rp of ur.role.permissions) {
        permSet.add(rp.permission.code);
      }
    }
    return { roles, permissions: Array.from(permSet) };
  }

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ email: dto.email }, ...(dto.phone ? [{ phone: dto.phone }] : [])] },
    });
    if (existing) {
      throw new ConflictException('Email or phone already registered');
    }

    const clinic =
      dto.clinicId
        ? await this.prisma.clinic.findUnique({ where: { id: dto.clinicId } })
        : await this.prisma.clinic.findFirst();

    if (!clinic) {
      throw new BadRequestException('No active clinic found');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const patientRole = await this.prisma.role.findUnique({ where: { name: 'Patient' } });

    const user = await this.prisma.user.create({
      data: {
        clinicId: clinic.id,
        email: dto.email,
        phone: dto.phone,
        fullName: dto.fullName,
        passwordHash,
      },
    });

    if (patientRole) {
      await this.prisma.userRole.create({
        data: { userId: user.id, roleId: patientRole.id },
      });
    }

    await this.audit.log({
      clinicId: clinic.id,
      userId: user.id,
      action: 'USER_REGISTERED',
      resourceType: 'User',
      resourceId: user.id,
    });

    return { id: user.id, email: user.email, fullName: user.fullName };
  }

  async login(dto: LoginDto, ipAddress?: string, userAgent?: string) {
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [{ email: dto.identifier }, { username: dto.identifier }],
        deletedAt: null,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated');
    }

    if (user.lockedUntil && user.lockedUntil > new Date()) {
      throw new UnauthorizedException('Account temporarily locked due to failed logins');
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      const nextFails = user.failedLogins + 1;
      await this.prisma.user.update({
        where: { id: user.id },
        data: {
          failedLogins: nextFails,
          lockedUntil: nextFails >= 5 ? new Date(Date.now() + 15 * 60 * 1000) : null,
        },
      });
      await this.audit.log({
        clinicId: user.clinicId,
        userId: user.id,
        action: 'LOGIN_FAILED',
        resourceType: 'Auth',
        ipAddress,
      });
      throw new UnauthorizedException('Invalid credentials');
    }

    const { roles, permissions } = await this.getUserRolesAndPerms(user.id);
    const payload = {
      sub: user.id,
      email: user.email,
      clinicId: user.clinicId,
      roles,
      permissions,
    };

    const accessToken = await this.jwt.signAsync(payload, {
      secret: this.config.get('JWT_ACCESS_SECRET') || 'nexvora-dev-access-secret',
      expiresIn: '15m',
    });
    const rawRefresh = crypto.randomBytes(40).toString('hex');

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: user.id },
        data: { failedLogins: 0, lockedUntil: null, lastLoginAt: new Date() },
      }),
      this.prisma.refreshToken.create({
        data: {
          userId: user.id,
          tokenHash: this.hashValue(rawRefresh),
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      }),
      this.prisma.loginSession.create({
        data: {
          userId: user.id,
          ipAddress,
          userAgent,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      }),
    ]);

    await this.audit.log({
      clinicId: user.clinicId,
      userId: user.id,
      action: 'LOGIN_SUCCESS',
      resourceType: 'Auth',
      ipAddress,
    });

    return {
      accessToken,
      refreshToken: rawRefresh,
      user: { id: user.id, email: user.email, fullName: user.fullName, roles, permissions },
    };
  }

  async refresh(refreshToken: string) {
    const tokenHash = this.hashValue(refreshToken);
    const existing = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });
    if (!existing || existing.revokedAt || existing.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const { roles, permissions } = await this.getUserRolesAndPerms(existing.userId);
    const payload = {
      sub: existing.userId,
      email: existing.user.email,
      clinicId: existing.user.clinicId,
      roles,
      permissions,
    };

    const accessToken = await this.jwt.signAsync(payload, {
      secret: this.config.get('JWT_ACCESS_SECRET') || 'nexvora-dev-access-secret',
      expiresIn: '15m',
    });
    const newRawRefresh = crypto.randomBytes(40).toString('hex');

    await this.prisma.$transaction([
      this.prisma.refreshToken.update({
        where: { id: existing.id },
        data: { revokedAt: new Date() },
      }),
      this.prisma.refreshToken.create({
        data: {
          userId: existing.userId,
          tokenHash: this.hashValue(newRawRefresh),
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      }),
    ]);

    return { accessToken, refreshToken: newRawRefresh };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findFirst({
      where: { OR: [{ email: dto.identifier }, { username: dto.identifier }] },
    });
    if (!user) {
      return { sent: true, message: 'If an account exists, an OTP has been dispatched' };
    }
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    await this.prisma.otpCode.create({
      data: {
        userId: user.id,
        purpose: 'PASSWORD_RESET',
        codeHash: this.hashValue(otp),
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });
    return { sent: true, userId: user.id };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const record = await this.prisma.otpCode.findFirst({
      where: {
        userId: dto.userId,
        purpose: dto.purpose,
        codeHash: this.hashValue(dto.code),
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
    });
    if (!record) {
      throw new BadRequestException('Invalid or expired OTP');
    }
    return { verified: true };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const record = await this.prisma.otpCode.findFirst({
      where: {
        userId: dto.userId,
        purpose: 'PASSWORD_RESET',
        codeHash: this.hashValue(dto.code),
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
    });
    if (!record) {
      throw new BadRequestException('Invalid or expired OTP');
    }
    const passwordHash = await bcrypt.hash(dto.newPassword, 10);
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: dto.userId },
        data: { passwordHash },
      }),
      this.prisma.otpCode.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
    ]);
    return { reset: true };
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || !(await bcrypt.compare(dto.currentPassword, user.passwordHash))) {
      throw new BadRequestException('Current password is incorrect');
    }
    const passwordHash = await bcrypt.hash(dto.newPassword, 10);
    await this.prisma.user.update({ where: { id: userId }, data: { passwordHash } });
    return { changed: true };
  }

  async listSessions(userId: string) {
    return this.prisma.loginSession.findMany({
      where: { userId, isRevoked: false },
      orderBy: { createdAt: 'desc' },
    });
  }

  async revokeSession(userId: string, sessionId: string) {
    await this.prisma.loginSession.updateMany({
      where: { id: sessionId, userId },
      data: { isRevoked: true },
    });
    return { revoked: true };
  }
}
