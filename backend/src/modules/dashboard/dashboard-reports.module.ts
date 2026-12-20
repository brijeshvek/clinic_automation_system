import { Body, Controller, Get, Module, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { PrismaService } from '../../database/prisma.service';

@ApiTags('Dashboard, Reports, Settings & Website')
@ApiBearerAuth()
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('overview')
  async overview(@CurrentUser() user: AuthUser) {
    const [patients, doctors, appointments, invoices, labOrders, medicines] =
      await Promise.all([
        this.prisma.patientProfile.count({ where: { clinicId: user.clinicId, deletedAt: null } }),
        this.prisma.doctorProfile.count({ where: { clinicId: user.clinicId } }),
        this.prisma.appointment.count({ where: { clinicId: user.clinicId } }),
        this.prisma.invoice.aggregate({
          where: { clinicId: user.clinicId },
          _sum: { paidAmount: true, totalAmount: true },
        }),
        this.prisma.labOrder.count({ where: { clinicId: user.clinicId } }),
        this.prisma.medicine.count({ where: { clinicId: user.clinicId } }),
      ]);

    return {
      role: user.roles?.[0] || 'Clinic Admin',
      kpis: {
        totalPatients: patients,
        totalDoctors: doctors,
        totalAppointments: appointments,
        totalCollections: Number(invoices._sum.paidAmount || 0),
        totalBilled: Number(invoices._sum.totalAmount || 0),
        labOrders,
        medicines,
      },
    };
  }
}

@ApiTags('Dashboard, Reports, Settings & Website')
@ApiBearerAuth()
@Controller('reports')
export class ReportsController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('reports.read')
  @Get('summary')
  async summary(@CurrentUser() user: AuthUser) {
    const [appointmentsByStatus, totalExpenses] = await Promise.all([
      this.prisma.appointment.groupBy({
        by: ['status'],
        where: { clinicId: user.clinicId },
        _count: { _all: true },
      }),
      this.prisma.expense.aggregate({
        where: { clinicId: user.clinicId },
        _sum: { amount: true },
      }),
    ]);
    return {
      appointmentsByStatus,
      totalExpenses: Number(totalExpenses._sum.amount || 0),
    };
  }
}

@ApiTags('Dashboard, Reports, Settings & Website')
@ApiBearerAuth()
@Controller('settings')
export class SettingsController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('settings.read')
  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.prisma.clinicSetting.findMany({ where: { clinicId: user.clinicId } });
  }

  @Permissions('settings.manage')
  @Patch()
  upsert(
    @CurrentUser() user: AuthUser,
    @Body() body: { category: string; key: string; value: unknown },
  ) {
    return this.prisma.clinicSetting.upsert({
      where: { clinicId_key: { clinicId: user.clinicId, key: body.key } },
      update: { value: body.value as object, updatedBy: user.sub },
      create: {
        clinicId: user.clinicId,
        category: body.category,
        key: body.key,
        value: body.value as object,
        updatedBy: user.sub,
      },
    });
  }
}

@ApiTags('Dashboard, Reports, Settings & Website')
@Controller('website')
export class WebsiteController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Get('pages')
  listPages() {
    return this.prisma.websitePage.findMany({ where: { status: 'Published' } });
  }

  @Public()
  @Post('inquiries')
  async submitInquiry(
    @Body() body: { fullName: string; phone: string; email?: string; subject: string; message: string },
  ) {
    const clinic = await this.prisma.clinic.findFirst();
    if (!clinic) return { received: true, ...body };
    return this.prisma.websiteInquiry.create({
      data: { clinicId: clinic.id, ...body },
    });
  }

  @ApiBearerAuth()
  @Permissions('website.read')
  @Get('inquiries')
  listInquiries(@CurrentUser() user: AuthUser) {
    return this.prisma.websiteInquiry.findMany({
      where: { clinicId: user.clinicId },
      orderBy: { createdAt: 'desc' },
    });
  }

  @ApiBearerAuth()
  @Permissions('website.update')
  @Patch('pages/:slug')
  updatePage(
    @CurrentUser() user: AuthUser,
    @Param('slug') slug: string,
    @Body() body: { title: string; content: unknown; status?: string },
  ) {
    return this.prisma.websitePage.upsert({
      where: { clinicId_slug: { clinicId: user.clinicId, slug } },
      update: { title: body.title, content: body.content as object, status: body.status || 'Published', updatedBy: user.sub },
      create: { clinicId: user.clinicId, slug, title: body.title, content: body.content as object, status: body.status || 'Published', updatedBy: user.sub },
    });
  }
}

@Module({
  controllers: [DashboardController, ReportsController, SettingsController, WebsiteController],
})
export class DashboardReportsModule {}
