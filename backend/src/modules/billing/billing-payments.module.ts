import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  Module,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import * as crypto from 'crypto';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { PrismaService } from '../../database/prisma.service';
import { AuditLogsService } from '../audit-logs/audit-logs.module';

@ApiTags('Billing, Payments & Expenses')
@ApiBearerAuth()
@Controller('billing')
export class BillingController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditLogsService,
  ) {}

  @Permissions('billing.read')
  @Get('invoices')
  listInvoices(@CurrentUser() user: AuthUser) {
    return this.prisma.invoice.findMany({
      where: { clinicId: user.clinicId },
      include: { patient: true, items: true, payments: true, refunds: true },
      orderBy: { issuedAt: 'desc' },
    });
  }

  @Permissions('billing.create')
  @Post('invoices')
  async createInvoice(
    @CurrentUser() user: AuthUser,
    @Body()
    body: {
      patientId: string;
      discount?: number;
      items: { itemType: string; description: string; quantity: number; unitPrice: number; taxRate?: number }[];
    },
  ) {
    let subtotal = 0;
    let taxAmount = 0;
    const computedItems = body.items.map((it) => {
      const base = it.quantity * it.unitPrice;
      const tax = (base * (it.taxRate || 0)) / 100;
      subtotal += base;
      taxAmount += tax;
      return {
        itemType: it.itemType,
        description: it.description,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        taxRate: it.taxRate || 0,
        lineTotal: base + tax,
      };
    });

    const discount = body.discount || 0;
    const totalAmount = Math.max(0, subtotal + taxAmount - discount);
    const count = await this.prisma.invoice.count({ where: { clinicId: user.clinicId } });

    const inv = await this.prisma.invoice.create({
      data: {
        clinicId: user.clinicId,
        invoiceNumber: `INV-2026-${1049 + count}`,
        patientId: body.patientId,
        subtotal,
        discount,
        taxAmount,
        totalAmount,
        items: { create: computedItems },
      },
      include: { items: true },
    });

    await this.audit.log({
      clinicId: user.clinicId,
      userId: user.sub,
      action: 'INVOICE_CREATED',
      resourceType: 'Invoice',
      resourceId: inv.id,
    });
    return inv;
  }

  @Permissions('payments.create')
  @Post('payments')
  async recordPayment(
    @CurrentUser() user: AuthUser,
    @Body() body: { invoiceId: string; amount: number; method: string },
  ) {
    const invoice = await this.prisma.invoice.findFirst({
      where: { id: body.invoiceId, clinicId: user.clinicId },
    });
    if (!invoice) throw new NotFoundException('Invoice not found');
    if (body.amount <= 0) throw new BadRequestException('Payment amount must be positive');

    return this.prisma.$transaction(async (tx) => {
      const payment = await tx.payment.create({
        data: {
          invoiceId: invoice.id,
          amount: body.amount,
          method: body.method,
          transactionRef: `TXN-${Date.now()}`,
          collectedBy: user.sub,
        },
      });

      const newPaid = Number(invoice.paidAmount) + body.amount;
      const newStatus = newPaid >= Number(invoice.totalAmount) ? 'Paid' : 'Partially Paid';

      await tx.invoice.update({
        where: { id: invoice.id },
        data: { paidAmount: newPaid, status: newStatus },
      });

      await this.audit.log({
        clinicId: user.clinicId,
        userId: user.sub,
        action: 'PAYMENT_RECORDED',
        resourceType: 'Payment',
        resourceId: payment.id,
      });

      return payment;
    });
  }

  @Public()
  @Post('webhooks/razorpay')
  verifyRazorpayWebhook(
    @Body() payload: Record<string, unknown>,
    @Headers('x-razorpay-signature') signature?: string,
  ) {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || 'dev_webhook_secret';
    const expected = crypto
      .createHmac('sha256', secret)
      .update(JSON.stringify(payload))
      .digest('hex');
    const valid = signature === expected;
    return { received: true, signatureVerified: valid };
  }

  @Permissions('payments.approve')
  @Post('refunds')
  createRefund(
    @CurrentUser() user: AuthUser,
    @Body() body: { invoiceId: string; amount: number; reason: string },
  ) {
    return this.prisma.refund.create({
      data: {
        invoiceId: body.invoiceId,
        amount: body.amount,
        reason: body.reason,
        approvedBy: user.sub,
      },
    });
  }
}

@ApiTags('Billing, Payments & Expenses')
@ApiBearerAuth()
@Controller('expenses')
export class ExpensesController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('expenses.read')
  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.prisma.expense.findMany({
      where: { clinicId: user.clinicId },
      orderBy: { expenseDate: 'desc' },
    });
  }

  @Permissions('expenses.create')
  @Post()
  async create(
    @CurrentUser() user: AuthUser,
    @Body() body: { title: string; category: string; vendorName: string; amount: number },
  ) {
    const count = await this.prisma.expense.count({ where: { clinicId: user.clinicId } });
    return this.prisma.expense.create({
      data: {
        clinicId: user.clinicId,
        expenseCode: `EXP-2026-${420 + count}`,
        title: body.title,
        category: body.category,
        vendorName: body.vendorName,
        amount: body.amount,
      },
    });
  }

  @Permissions('expenses.approve')
  @Patch(':id/approve')
  approve(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.prisma.expense.update({
      where: { id },
      data: { status: 'Approved', approvedBy: user.sub },
    });
  }
}

@Module({
  controllers: [BillingController, ExpensesController],
})
export class BillingPaymentsModule {}
