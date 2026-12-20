import { Body, Controller, Get, Module, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { PrismaService } from '../../database/prisma.service';

@ApiTags('Doctors & Staff')
@Controller('doctors')
export class DoctorsController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Get()
  findAll() {
    return this.prisma.doctorProfile.findMany({
      include: { department: true, schedules: true },
      orderBy: { fullName: 'asc' },
    });
  }

  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.doctorProfile.findUnique({
      where: { id },
      include: { department: true, schedules: true, leaves: true },
    });
  }

  @ApiBearerAuth()
  @Permissions('doctors.update')
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.prisma.doctorProfile.update({
      where: { id },
      data: { status },
    });
  }

  @ApiBearerAuth()
  @Permissions('doctors.update')
  @Post(':id/leaves')
  addLeave(
    @Param('id') doctorId: string,
    @Body() body: { startDate: string; endDate: string; reason?: string },
  ) {
    return this.prisma.doctorLeave.create({
      data: {
        doctorId,
        startDate: new Date(body.startDate),
        endDate: new Date(body.endDate),
        reason: body.reason,
      },
    });
  }
}

@ApiTags('Doctors & Staff')
@ApiBearerAuth()
@Controller('staff')
export class StaffController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('staff.read')
  @Get()
  findAll(@CurrentUser() user: AuthUser) {
    return this.prisma.staffProfile.findMany({
      where: { clinicId: user.clinicId },
      orderBy: { fullName: 'asc' },
    });
  }
}

@Module({
  controllers: [DoctorsController, StaffController],
})
export class DoctorsStaffModule {}
