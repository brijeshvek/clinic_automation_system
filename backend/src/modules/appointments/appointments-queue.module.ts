import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Get,
  Injectable,
  Module,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString } from 'class-validator';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { PrismaService } from '../../database/prisma.service';

export class CreateAppointmentDto {
  @IsString() patientId: string;
  @IsString() doctorId: string;
  @IsDateString() scheduledStart: string;
  @IsDateString() scheduledEnd: string;
  @IsOptional() @IsString() visitType?: string;
  @IsOptional() @IsString() reason?: string;
}

@Injectable()
export class AppointmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(clinicId: string, userId: string, dto: CreateAppointmentDto) {
    const start = new Date(dto.scheduledStart);
    const end = new Date(dto.scheduledEnd);
    if (end <= start) {
      throw new BadRequestException('End time must be after start time');
    }

    return this.prisma.$transaction(async (tx) => {
      // Prevent double booking / overlapping appointments for the same doctor
      const overlap = await tx.appointment.findFirst({
        where: {
          clinicId,
          doctorId: dto.doctorId,
          status: { notIn: ['Cancelled', 'Rejected', 'No Show'] },
          AND: [{ scheduledStart: { lt: end } }, { scheduledEnd: { gt: start } }],
        },
      });
      if (overlap) {
        throw new ConflictException('Doctor already has an overlapping appointment in this slot');
      }

      const count = await tx.appointment.count({ where: { clinicId } });
      const appointmentCode = `APT-${1024 + count}`;

      const appt = await tx.appointment.create({
        data: {
          clinicId,
          appointmentCode,
          patientId: dto.patientId,
          doctorId: dto.doctorId,
          scheduledStart: start,
          scheduledEnd: end,
          visitType: dto.visitType || 'New Visit',
          status: 'Confirmed',
          reason: dto.reason,
        },
        include: { patient: true, doctor: true },
      });

      await tx.appointmentStatusHistory.create({
        data: {
          appointmentId: appt.id,
          toStatus: 'Confirmed',
          changedBy: userId,
          remarks: 'Appointment booked',
        },
      });

      return appt;
    });
  }

  async findAll(clinicId: string, status?: string) {
    return this.prisma.appointment.findMany({
      where: { clinicId, ...(status && status !== 'All' ? { status } : {}) },
      include: { patient: true, doctor: true, queueToken: true },
      orderBy: { scheduledStart: 'asc' },
    });
  }

  async updateStatus(clinicId: string, userId: string, id: string, status: string, remarks?: string) {
    const existing = await this.prisma.appointment.findFirst({ where: { id, clinicId } });
    if (!existing) throw new NotFoundException('Appointment not found');

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.appointment.update({
        where: { id },
        data: { status },
      });
      await tx.appointmentStatusHistory.create({
        data: {
          appointmentId: id,
          fromStatus: existing.status,
          toStatus: status,
          changedBy: userId,
          remarks,
        },
      });
      return updated;
    });
  }
}

@ApiTags('Appointments & Queue')
@ApiBearerAuth()
@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly service: AppointmentsService) {}

  @Permissions('appointments.create')
  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateAppointmentDto) {
    return this.service.create(user.clinicId, user.sub, dto);
  }

  @Public()
  @Post('public-request')
  async publicRequest(@Body() body: { fullName: string; phone: string; doctorId: string; preferredDate: string; reason?: string }) {
    return {
      referenceCode: `NX-${Math.floor(10000 + Math.random() * 90000)}-APT`,
      status: 'Pending Confirmation',
      receivedAt: new Date().toISOString(),
      ...body,
    };
  }

  @Permissions('appointments.read')
  @Get()
  findAll(@CurrentUser() user: AuthUser, @Query('status') status?: string) {
    return this.service.findAll(user.clinicId, status);
  }

  @Permissions('appointments.update')
  @Patch(':id/status')
  updateStatus(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() body: { status: string; remarks?: string },
  ) {
    return this.service.updateStatus(user.clinicId, user.sub, id, body.status, body.remarks);
  }
}

@ApiTags('Appointments & Queue')
@ApiBearerAuth()
@Controller('queue')
export class QueueController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('queue.read')
  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.prisma.queueToken.findMany({
      where: { clinicId: user.clinicId },
      include: { patient: true, doctor: true },
      orderBy: { checkedInAt: 'asc' },
    });
  }

  @Permissions('queue.create')
  @Post('tokens')
  async generateToken(
    @CurrentUser() user: AuthUser,
    @Body() body: { patientId: string; doctorId: string; priority?: string; roomNumber?: string; appointmentId?: string },
  ) {
    const count = await this.prisma.queueToken.count({ where: { clinicId: user.clinicId } });
    const tokenNumber = `T-${String(count + 1).padStart(3, '0')}`;
    return this.prisma.queueToken.create({
      data: {
        clinicId: user.clinicId,
        tokenNumber,
        patientId: body.patientId,
        doctorId: body.doctorId,
        appointmentId: body.appointmentId,
        priority: body.priority || 'Normal',
        roomNumber: body.roomNumber || 'Room 101',
      },
    });
  }

  @Permissions('queue.update')
  @Patch('tokens/:id/status')
  updateTokenStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.prisma.queueToken.update({
      where: { id },
      data: {
        status,
        ...(status === 'Called' ? { calledAt: new Date() } : {}),
        ...(status === 'Completed' ? { completedAt: new Date() } : {}),
      },
    });
  }
}

@Module({
  controllers: [AppointmentsController, QueueController],
  providers: [AppointmentsService],
  exports: [AppointmentsService],
})
export class AppointmentsQueueModule {}
