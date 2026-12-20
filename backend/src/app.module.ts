import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { PermissionsGuard } from './common/guards/permissions.guard';
import { PrismaModule } from './database/prisma.module';
import { HealthModule } from './health/health.module';
import { IntegrationsModule } from './integrations/integrations.module';
import { AppointmentsQueueModule } from './modules/appointments/appointments-queue.module';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module';
import { AuthModule } from './modules/auth/auth.module';
import { BillingPaymentsModule } from './modules/billing/billing-payments.module';
import { ConsultationsEmrModule } from './modules/consultations/consultations-emr.module';
import { DashboardReportsModule } from './modules/dashboard/dashboard-reports.module';
import { DoctorsStaffModule } from './modules/doctors/doctors-staff.module';
import { LaboratoryModule } from './modules/laboratory/laboratory.module';
import { NotificationsSupportModule } from './modules/notifications/notifications-support.module';
import { PatientsModule } from './modules/patients/patients.module';
import { PharmacyModule } from './modules/pharmacy/pharmacy.module';
import { UsersRolesModule } from './modules/users/users-roles.module';
import { RealtimeModule } from './realtime/realtime.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]),
    PrismaModule,
    HealthModule,
    AuditLogsModule,
    AuthModule,
    UsersRolesModule,
    PatientsModule,
    DoctorsStaffModule,
    AppointmentsQueueModule,
    ConsultationsEmrModule,
    PharmacyModule,
    LaboratoryModule,
    BillingPaymentsModule,
    NotificationsSupportModule,
    DashboardReportsModule,
    RealtimeModule,
    IntegrationsModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: PermissionsGuard },
  ],
})
export class AppModule {}
