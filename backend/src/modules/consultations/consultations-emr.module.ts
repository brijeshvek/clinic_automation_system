import { Body, Controller, Get, Module, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { PrismaService } from '../../database/prisma.service';

@ApiTags('Consultations, Vitals & Prescriptions')
@ApiBearerAuth()
@Controller('consultations')
export class ConsultationsController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('consultations.read')
  @Get()
  findAll(@CurrentUser() user: AuthUser) {
    return this.prisma.consultation.findMany({
      where: { clinicId: user.clinicId },
      include: { patient: true, doctor: true, diagnoses: true, vitalSigns: true, prescriptions: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Permissions('consultations.create')
  @Post()
  async create(
    @CurrentUser() user: AuthUser,
    @Body()
    body: {
      patientId: string;
      doctorId: string;
      appointmentId?: string;
      chiefComplaint?: string;
      treatmentPlan?: string;
      diagnoses?: { icd10Code?: string; description: string; isPrimary?: boolean }[];
    },
  ) {
    const count = await this.prisma.consultation.count({ where: { clinicId: user.clinicId } });
    return this.prisma.consultation.create({
      data: {
        clinicId: user.clinicId,
        consultationCode: `CON-${1001 + count}`,
        patientId: body.patientId,
        doctorId: body.doctorId,
        appointmentId: body.appointmentId,
        chiefComplaint: body.chiefComplaint,
        treatmentPlan: body.treatmentPlan,
        diagnoses: body.diagnoses ? { create: body.diagnoses } : undefined,
      },
      include: { diagnoses: true },
    });
  }

  @Permissions('consultations.approve')
  @Patch(':id/sign')
  sign(@Param('id') id: string) {
    return this.prisma.consultation.update({
      where: { id },
      data: { status: 'Signed', signedAt: new Date() },
    });
  }

  @Permissions('consultations.update')
  @Post(':id/vitals')
  recordVitals(
    @CurrentUser() user: AuthUser,
    @Param('id') consultationId: string,
    @Body()
    body: {
      patientId: string;
      bpSystolic?: number;
      bpDiastolic?: number;
      pulseRate?: number;
      temperature?: number;
      spo2?: number;
      weightKg?: number;
    },
  ) {
    return this.prisma.vitalSign.create({
      data: {
        consultationId,
        patientId: body.patientId,
        bpSystolic: body.bpSystolic,
        bpDiastolic: body.bpDiastolic,
        pulseRate: body.pulseRate,
        temperature: body.temperature,
        spo2: body.spo2,
        weightKg: body.weightKg,
        recordedBy: user.sub,
      },
    });
  }
}

@ApiTags('Consultations, Vitals & Prescriptions')
@ApiBearerAuth()
@Controller('prescriptions')
export class PrescriptionsController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('prescriptions.read')
  @Get()
  findAll(@CurrentUser() user: AuthUser) {
    return this.prisma.prescription.findMany({
      where: { clinicId: user.clinicId },
      include: { patient: true, doctor: true, items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Permissions('prescriptions.create')
  @Post()
  async create(
    @CurrentUser() user: AuthUser,
    @Body()
    body: {
      patientId: string;
      doctorId: string;
      consultationId?: string;
      notes?: string;
      items: {
        medicineName: string;
        genericName?: string;
        strength?: string;
        frequency: string;
        durationDays: number;
        quantity: number;
      }[];
    },
  ) {
    const count = await this.prisma.prescription.count({ where: { clinicId: user.clinicId } });
    return this.prisma.prescription.create({
      data: {
        clinicId: user.clinicId,
        prescriptionCode: `RX-2026-${String(840 + count).padStart(4, '0')}`,
        patientId: body.patientId,
        doctorId: body.doctorId,
        consultationId: body.consultationId,
        notes: body.notes,
        signedAt: new Date(),
        items: { create: body.items },
      },
      include: { items: true },
    });
  }
}

@Module({
  controllers: [ConsultationsController, PrescriptionsController],
})
export class ConsultationsEmrModule {}
