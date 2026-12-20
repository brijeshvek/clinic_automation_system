import { Body, Controller, Get, Module, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { PrismaService } from '../../database/prisma.service';

@ApiTags('Laboratory')
@ApiBearerAuth()
@Controller('laboratory')
export class LaboratoryController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('laboratory.read')
  @Get('tests')
  listCatalog() {
    return this.prisma.laboratoryTest.findMany({ where: { isActive: true } });
  }

  @Permissions('laboratory.read')
  @Get('orders')
  listOrders(@CurrentUser() user: AuthUser) {
    return this.prisma.labOrder.findMany({
      where: { clinicId: user.clinicId },
      include: {
        patient: true,
        doctor: true,
        samples: true,
        items: { include: { test: true, result: true } },
        report: true,
      },
      orderBy: { requestedAt: 'desc' },
    });
  }

  @Permissions('laboratory.create')
  @Post('orders')
  async createOrder(
    @CurrentUser() user: AuthUser,
    @Body() body: { patientId: string; doctorId: string; testIds: string[]; priority?: string },
  ) {
    const count = await this.prisma.labOrder.count({ where: { clinicId: user.clinicId } });
    return this.prisma.labOrder.create({
      data: {
        clinicId: user.clinicId,
        orderCode: `LAB-${1040 + count}`,
        patientId: body.patientId,
        doctorId: body.doctorId,
        priority: body.priority || 'Normal',
        items: { create: body.testIds.map((testId) => ({ testId })) },
      },
      include: { items: true },
    });
  }

  @Permissions('laboratory.update')
  @Post('orders/:id/results')
  enterResult(
    @CurrentUser() user: AuthUser,
    @Body() body: { labOrderItemId: string; observedValue: string; unit?: string; referenceRange?: string; interpretation?: string },
  ) {
    return this.prisma.labResult.create({
      data: {
        labOrderItemId: body.labOrderItemId,
        observedValue: body.observedValue,
        unit: body.unit,
        referenceRange: body.referenceRange,
        interpretation: body.interpretation || 'NORMAL',
        enteredBy: user.sub,
      },
    });
  }

  @Permissions('laboratory.approve')
  @Patch('orders/:id/verify-release')
  async verifyAndRelease(@CurrentUser() user: AuthUser, @Param('id') labOrderId: string) {
    return this.prisma.$transaction(async (tx) => {
      await tx.labOrder.update({ where: { id: labOrderId }, data: { status: 'Verified' } });
      return tx.labReport.upsert({
        where: { labOrderId },
        update: { isReleased: true, releasedAt: new Date(), verifiedBy: user.sub },
        create: {
          labOrderId,
          reportCode: `RPT-${Date.now()}`,
          isReleased: true,
          releasedAt: new Date(),
          verifiedBy: user.sub,
        },
      });
    });
  }
}

@Module({
  controllers: [LaboratoryController],
})
export class LaboratoryModule {}
