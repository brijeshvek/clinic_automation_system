import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const ROLES = [
  'Super Admin',
  'Clinic Admin',
  'Doctor',
  'Receptionist',
  'Nurse',
  'Patient',
  'Lab Technician',
  'Pharmacist',
  'Accountant',
  'Clinic Staff',
];

const MODULES = [
  'users',
  'roles',
  'patients',
  'doctors',
  'staff',
  'appointments',
  'queue',
  'consultations',
  'medical-records',
  'prescriptions',
  'pharmacy',
  'laboratory',
  'suppliers',
  'billing',
  'payments',
  'expenses',
  'notifications',
  'documents',
  'reports',
  'support',
  'settings',
  'website',
  'audit-logs',
];

const ACTIONS = [
  'create',
  'read',
  'update',
  'delete',
  'approve',
  'reject',
  'cancel',
  'export',
  'print',
  'manage',
];

async function main() {
  console.log('Seeding NEXVORA Clinic Automation Database...');

  // 1. Clinic
  const clinic = await prisma.clinic.upsert({
    where: { code: 'NXV-MAIN' },
    update: {},
    create: {
      code: 'NXV-MAIN',
      name: 'Sunrise Multispeciality Clinic',
      registrationNumber: 'REG-MH-MUM-2021-9842',
      email: 'care@nexvora-clinic.org',
      phone: '+91 22 2684 0000',
      address: 'Plot 14-B, SV Road, Andheri West',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
    },
  });

  // 2. Permissions
  const allPerms: { id: string; code: string; module: string }[] = [];
  for (const mod of MODULES) {
    for (const action of ACTIONS) {
      const code = `${mod}.${action}`;
      const p = await prisma.permission.upsert({
        where: { code },
        update: {},
        create: { code, module: mod, action, description: `${action} on ${mod}` },
      });
      allPerms.push({ id: p.id, code: p.code, module: p.module });
    }
  }

  // 3. Roles & RolePermissions
  const roleMap: Record<string, string> = {};
  for (const rName of ROLES) {
    const role = await prisma.role.upsert({
      where: { name: rName },
      update: {},
      create: { name: rName, description: `${rName} system role`, isSystem: true },
    });
    roleMap[rName] = role.id;

    // Assign full permissions to Super Admin & Clinic Admin
    if (rName === 'Super Admin' || rName === 'Clinic Admin') {
      await prisma.rolePermission.createMany({
        data: allPerms.map((p) => ({ roleId: role.id, permissionId: p.id })),
        skipDuplicates: true,
      });
    }
  }

  // 4. Default Super Admin User
  const passwordHash = await bcrypt.hash('Nexvora@2026', 10);
  const adminUser = await prisma.user.upsert({
    where: { email: 'dr.arjun@nexvora.clinic' },
    update: {},
    create: {
      clinicId: clinic.id,
      email: 'dr.arjun@nexvora.clinic',
      username: 'dr.arjun',
      phone: '+919876543210',
      passwordHash,
      fullName: 'Dr. Arjun Mehta',
      isActive: true,
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: roleMap['Super Admin'] } },
    update: {},
    create: { userId: adminUser.id, roleId: roleMap['Super Admin'] },
  });

  // 5. Departments
  const genMed = await prisma.department.upsert({
    where: { clinicId_code: { clinicId: clinic.id, code: 'GEN-MED' } },
    update: {},
    create: { clinicId: clinic.id, code: 'GEN-MED', name: 'General Medicine' },
  });

  // 6. Doctor Profile
  await prisma.doctorProfile.upsert({
    where: { clinicId_doctorCode: { clinicId: clinic.id, doctorCode: 'DOC-1001' } },
    update: {},
    create: {
      clinicId: clinic.id,
      userId: adminUser.id,
      departmentId: genMed.id,
      doctorCode: 'DOC-1001',
      fullName: 'Dr. Arjun Mehta',
      qualification: 'MBBS, MD (General Medicine)',
      specialization: 'Senior Consultant Physician',
      experienceYears: 14,
      registrationNo: 'MMC-49281',
      phone: '+919876543210',
      email: 'dr.arjun@nexvora.clinic',
      consultationFee: 600,
      followUpFee: 350,
      roomNumber: 'Room 101',
      status: 'Available',
    },
  });

  // 7. Sample Patient
  await prisma.patientProfile.upsert({
    where: { clinicId_patientCode: { clinicId: clinic.id, patientCode: 'PAT-1003' } },
    update: {},
    create: {
      clinicId: clinic.id,
      patientCode: 'PAT-1003',
      uhid: 'NX-90220',
      fullName: 'Amit Desai',
      gender: 'Male',
      bloodGroup: 'A+',
      mobile: '+919820144521',
      email: 'amit.desai@example.com',
      city: 'Mumbai',
      state: 'Maharashtra',
      status: 'Active',
    },
  });

  // 8. Sample Lab Tests
  await prisma.laboratoryTest.upsert({
    where: { code: 'CBC-01' },
    update: {},
    create: {
      code: 'CBC-01',
      name: 'Complete Blood Count (CBC)',
      category: 'Hematology',
      price: 450,
      referenceRange: '4.5 - 11.0 x10^9/L',
      unit: 'x10^9/L',
    },
  });

  await prisma.laboratoryTest.upsert({
    where: { code: 'LIPID-01' },
    update: {},
    create: {
      code: 'LIPID-01',
      name: 'Complete Lipid Profile',
      category: 'Biochemistry',
      price: 1200,
      referenceRange: '< 200 mg/dL',
      unit: 'mg/dL',
    },
  });

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
