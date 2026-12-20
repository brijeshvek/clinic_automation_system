import { BadRequestException, Body, Controller, Get, Module, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { PrismaService } from '../../database/prisma.service';

@ApiTags('Pharmacy & Suppliers')
@ApiBearerAuth()
@Controller('pharmacy')
export class PharmacyController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('pharmacy.read')
  @Get('medicines')
  listMedicines(@CurrentUser() user: AuthUser) {
    return this.prisma.medicine.findMany({
      where: { clinicId: user.clinicId, isActive: true },
      include: { batches: { orderBy: { expiryDate: 'asc' } }, category: true },
    });
  }

  @Permissions('pharmacy.create')
  @Post('medicines')
  createMedicine(
    @CurrentUser() user: AuthUser,
    @Body() body: { sku: string; name: string; genericName?: string; brandName?: string; unitPrice: number; reorderLevel?: number },
  ) {
    return this.prisma.medicine.create({
      data: {
        clinicId: user.clinicId,
        sku: body.sku,
        name: body.name,
        genericName: body.genericName,
        brandName: body.brandName,
        unitPrice: body.unitPrice,
        reorderLevel: body.reorderLevel || 50,
      },
    });
  }

  @Permissions('pharmacy.update')
  @Post('dispense')
  async dispense(
    @CurrentUser() user: AuthUser,
    @Body() body: { batchId: string; quantity: number; prescriptionId?: string },
  ) {
    const batch = await this.prisma.inventoryBatch.findUnique({ where: { id: body.batchId } });
    if (!batch || batch.expiryDate < new Date()) {
      throw new BadRequestException('Cannot dispense from missing or expired batch');
    }
    if (batch.quantity < body.quantity) {
      throw new BadRequestException('Insufficient batch stock');
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.inventoryBatch.update({
        where: { id: batch.id },
        data: { quantity: { decrement: body.quantity } },
      });
      await tx.inventoryTransaction.create({
        data: {
          batchId: batch.id,
          transactionType: 'DISPENSE',
          quantityDelta: -body.quantity,
          referenceId: body.prescriptionId,
          performedBy: user.sub,
        },
      });
      return updated;
    });
  }
}

@ApiTags('Pharmacy & Suppliers')
@ApiBearerAuth()
@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('suppliers.read')
  @Get()
  listSuppliers(@CurrentUser() user: AuthUser) {
    return this.prisma.supplier.findMany({
      where: { clinicId: user.clinicId },
      include: { purchaseOrders: true },
    });
  }

  @Permissions('suppliers.read')
  @Get('purchase-orders')
  listPOs(@CurrentUser() user: AuthUser) {
    return this.prisma.purchaseOrder.findMany({
      where: { clinicId: user.clinicId },
      include: { supplier: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Permissions('suppliers.approve')
  @Post('purchase-orders/:id/receive')
  receiveGrn(@Param('id') id: string) {
    return this.prisma.purchaseOrder.update({
      where: { id },
      data: { status: 'Received', receivedAt: new Date() },
    });
  }
}

@Module({
  controllers: [PharmacyController, SuppliersController],
})
export class PharmacyModule {}
