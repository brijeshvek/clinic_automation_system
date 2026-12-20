import { Body, Controller, Get, Module, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, type AuthUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { PrismaService } from '../../database/prisma.service';

@ApiTags('Notifications, Support & Documents')
@ApiBearerAuth()
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('notifications.read')
  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.prisma.notification.findMany({
      where: { clinicId: user.clinicId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  @Permissions('notifications.create')
  @Post()
  send(
    @CurrentUser() user: AuthUser,
    @Body() body: { channel: string; recipient: string; title: string; message: string; eventType?: string },
  ) {
    return this.prisma.notification.create({
      data: {
        clinicId: user.clinicId,
        userId: user.sub,
        channel: body.channel,
        eventType: body.eventType || 'MANUAL_DISPATCH',
        recipient: body.recipient,
        title: body.title,
        message: body.message,
        status: 'Sent',
        sentAt: new Date(),
      },
    });
  }

  @Patch(':id/read')
  markRead(@Param('id') id: string) {
    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true, status: 'Read' },
    });
  }
}

@ApiTags('Notifications, Support & Documents')
@ApiBearerAuth()
@Controller('support')
export class SupportController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('support.read')
  @Get('tickets')
  listTickets(@CurrentUser() user: AuthUser) {
    return this.prisma.supportTicket.findMany({
      where: { clinicId: user.clinicId },
      include: { messages: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Permissions('support.create')
  @Post('tickets')
  async createTicket(
    @CurrentUser() user: AuthUser,
    @Body() body: { category: string; subject: string; priority?: string; message: string },
  ) {
    const count = await this.prisma.supportTicket.count({ where: { clinicId: user.clinicId } });
    return this.prisma.supportTicket.create({
      data: {
        clinicId: user.clinicId,
        userId: user.sub,
        ticketCode: `TKT-${100 + count}`,
        category: body.category,
        priority: body.priority || 'Normal',
        subject: body.subject,
        messages: { create: { senderId: user.sub, message: body.message } },
      },
      include: { messages: true },
    });
  }
}

@ApiTags('Notifications, Support & Documents')
@ApiBearerAuth()
@Controller('documents')
export class DocumentsController {
  constructor(private readonly prisma: PrismaService) {}

  @Permissions('documents.read')
  @Get()
  list() {
    return this.prisma.fileMetadata.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }
}

@Module({
  controllers: [NotificationsController, SupportController, DocumentsController],
})
export class NotificationsSupportModule {}
