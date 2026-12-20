import { ConflictException } from '@nestjs/common';
import { AppointmentsService } from '../src/modules/appointments/appointments-queue.module';
import { PatientsService } from '../src/modules/patients/patients.module';

describe('Patients & Appointments Business Rules', () => {
  it('prevents duplicate patient registration with same name and mobile', async () => {
    const mockPrisma = {
      patientProfile: {
        findFirst: jest.fn().mockResolvedValue({ id: 'pat-1', fullName: 'Amit Desai' }),
      },
    } as never;
    const mockAudit = { log: jest.fn() } as never;
    const service = new PatientsService(mockPrisma, mockAudit);

    await expect(
      service.create('clinic-1', 'user-1', {
        fullName: 'Amit Desai',
        mobile: '+919820144521',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('prevents double booking overlapping doctor slots', async () => {
    const mockTx = {
      appointment: {
        findFirst: jest.fn().mockResolvedValue({ id: 'apt-existing' }),
      },
    };
    const mockPrisma = {
      $transaction: jest.fn((cb) => cb(mockTx)),
    } as never;

    const service = new AppointmentsService(mockPrisma);

    await expect(
      service.create('clinic-1', 'user-1', {
        patientId: 'pat-1',
        doctorId: 'doc-1',
        scheduledStart: '2026-12-21T10:00:00.000Z',
        scheduledEnd: '2026-12-21T10:15:00.000Z',
      }),
    ).rejects.toThrow(ConflictException);
  });
});
