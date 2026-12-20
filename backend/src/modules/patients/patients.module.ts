import {
  Body,
  ConflictException,
  Controller,
  Delete,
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
import { IsOptional, IsString } from 'class-validator';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { PrismaService } from '../../database/prisma.service';
import { AuditLogsService } from '../audit-logs/audit-logs.module';

export class CreatePatientDto {
  @IsString() fullName: string;
  @IsString() mobile: string;
  @IsOptional() @IsString() profileImageUrl?: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() gender?: string;
  @IsOptional() @IsString() bloodGroup?: string;
  @IsOptional() @IsString() dateOfBirth?: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() city?: string;
  @IsOptional() @IsString() state?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() emergencyContact?: string;
  @IsOptional() @IsString() medicalHistory?: string;
  @IsOptional() @IsString() existingConditions?: string;
  @IsOptional() @IsString() currentMedications?: string;
  @IsOptional() @IsString() previousSurgeries?: string;
  @IsOptional() @IsString() familyHistory?: string;
}

@Injectable()
export class PatientsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditLogsService,
  ) {}

  async create(clinicId: string, userId: string, dto: CreatePatientDto) {
    const duplicate = await this.prisma.patientProfile.findFirst({
      where: {
        clinicId,
        mobile: dto.mobile,
        fullName: { equals: dto.fullName, mode: 'insensitive' },
        deletedAt: null,
      },
    });
    if (duplicate) {
      throw new ConflictException('Patient with same name and mobile already exists');
    }

    const count = await this.prisma.patientProfile.count({ where: { clinicId } });
    const patientCode = `PAT-${1001 + count}`;
    const uhid = `NX-${90220 + count}`;

    const patient = await this.prisma.patientProfile.create({
      data: {
        clinicId,
        patientCode,
        uhid,
        fullName: dto.fullName,
        profileImageUrl: dto.profileImageUrl,
        mobile: dto.mobile,
        email: dto.email,
        gender: dto.gender,
        bloodGroup: dto.bloodGroup,
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
        address: dto.address,
        city: dto.city,
        state: dto.state,
        country: dto.country || 'India',
        emergencyContact: dto.emergencyContact,
        medicalHistory: dto.medicalHistory,
        existingConditions: dto.existingConditions,
        currentMedications: dto.currentMedications,
        previousSurgeries: dto.previousSurgeries,
        familyHistory: dto.familyHistory,
      },
    });

    await this.audit.log({
      clinicId,
      userId,
      action: 'PATIENT_CREATED',
      resourceType: 'PatientProfile',
      resourceId: patient.id,
    });

    return patient;
  }

  async findAll(clinicId: string, search?: string, status?: string, page = 1, limit = 20) {
    const where: Record<string, unknown> = { clinicId, deletedAt: null };
    if (status && status !== 'All') where.status = status;
    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: 'insensitive' } },
        { patientCode: { contains: search, mode: 'insensitive' } },
        { mobile: { contains: search } },
        { uhid: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.prisma.patientProfile.findMany({
        where,
        skip,
        take: limit,
        orderBy: { registeredAt: 'desc' },
      }),
      this.prisma.patientProfile.count({ where }),
    ]);
    return { data: items, meta: { total, page, limit } };
  }

  async findOne(clinicId: string, id: string) {
    const patient = await this.prisma.patientProfile.findFirst({
      where: { id, clinicId, deletedAt: null },
      include: {
        allergies: true,
        appointments: { take: 10, orderBy: { scheduledStart: 'desc' } },
        prescriptions: { take: 10, orderBy: { createdAt: 'desc' }, include: { items: true } },
        labOrders: { take: 10, orderBy: { requestedAt: 'desc' }, include: { report: true } },
        invoices: { take: 10, orderBy: { issuedAt: 'desc' } },
      },
    });
    if (!patient) throw new NotFoundException('Patient not found');
    return patient;
  }

  async update(clinicId: string, userId: string, id: string, dto: Partial<CreatePatientDto> & { status?: string }) {
    await this.findOne(clinicId, id);
    const updated = await this.prisma.patientProfile.update({
      where: { id },
      data: {
        fullName: dto.fullName,
        profileImageUrl: dto.profileImageUrl,
        mobile: dto.mobile,
        email: dto.email,
        gender: dto.gender,
        bloodGroup: dto.bloodGroup,
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
        address: dto.address,
        city: dto.city,
        state: dto.state,
        country: dto.country,
        emergencyContact: dto.emergencyContact,
        medicalHistory: dto.medicalHistory,
        existingConditions: dto.existingConditions,
        currentMedications: dto.currentMedications,
        previousSurgeries: dto.previousSurgeries,
        familyHistory: dto.familyHistory,
        status: dto.status,
      },
    });
    await this.audit.log({
      clinicId,
      userId,
      action: 'PATIENT_UPDATED',
      resourceType: 'PatientProfile',
      resourceId: id,
    });
    return updated;
  }

  async softDelete(clinicId: string, userId: string, id: string) {
    await this.findOne(clinicId, id);
    await this.prisma.patientProfile.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'Inactive' },
    });
    await this.audit.log({
      clinicId,
      userId,
      action: 'PATIENT_DELETED',
      resourceType: 'PatientProfile',
      resourceId: id,
    });
    return { deleted: true };
  }
}

@ApiTags('Patients')
@ApiBearerAuth()
@Controller('patients')
export class PatientsController {
  constructor(private readonly service: PatientsService) {}

  @Permissions('patients.create')
  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreatePatientDto) {
    return this.service.create(user.clinicId, user.sub, dto);
  }

  @Permissions('patients.read')
  @Get()
  findAll(
    @CurrentUser() user: AuthUser,
    @Query('search') search?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.service.findAll(user.clinicId, search, status, Number(page), Number(limit));
  }

  @Permissions('patients.read')
  @Get(':id')
  findOne(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.service.findOne(user.clinicId, id);
  }

  @Permissions('patients.update')
  @Patch(':id')
  update(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() dto: Partial<CreatePatientDto>) {
    return this.service.update(user.clinicId, user.sub, id, dto);
  }

  @Permissions('patients.delete')
  @Delete(':id')
  remove(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.service.softDelete(user.clinicId, user.sub, id);
  }
}

@Module({
  controllers: [PatientsController],
  providers: [PatientsService],
  exports: [PatientsService],
})
export class PatientsModule {}
