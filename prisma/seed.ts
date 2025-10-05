import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seeding...');

  const hashedPassword = await bcrypt.hash('admin123', 10);

  const superAdmin = await prisma.user.upsert({
    where: { email: 'super@test.com' },
    update: {},
    create: {
      email: 'super@test.com',
      password: hashedPassword,
      role: 'SUPER_ADMIN'
    }
  });

  console.log('✅ Super Admin créé:', superAdmin.email);

  const company = await prisma.company.create({
    data: {
      name: 'Entreprise Test',
      address: '123 Rue de Test, Dakar',
      phone: '+221 77 123 45 67',
      email: 'contact@test.com'
    }
  });

  console.log('✅ Entreprise créée:', company.name);

  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: {
      email: 'admin@test.com',
      password: adminPassword,
      role: 'ADMIN',
      companyId: company.id
    }
  });

  console.log('✅ Admin créé:', admin.email);

  const caissierPassword = await bcrypt.hash('admin123', 10);
  const caissier = await prisma.user.upsert({
    where: { email: 'caissier@test.com' },
    update: {},
    create: {
      email: 'caissier@test.com',
      password: caissierPassword,
      role: 'CAISSIER',
      companyId: company.id
    }
  });

  console.log('✅ Caissier créé:', caissier.email);

  const employees = await Promise.all([
    prisma.employee.create({
      data: {
        firstName: 'Jean',
        lastName: 'Dupont',
        position: 'Développeur',
        contractType: 'FIXE',
        rate: 500000,
        bankDetails: 'IBAN: FR1234567890123456789012345',
        isActive: true,
        companyId: company.id
      }
    }),
    prisma.employee.create({
      data: {
        firstName: 'Marie',
        lastName: 'Martin',
        position: 'Designer',
        contractType: 'FIXE',
        rate: 400000,
        bankDetails: 'IBAN: FR1234567890123456789012346',
        isActive: true,
        companyId: company.id
      }
    }),
    prisma.employee.create({
      data: {
        firstName: 'Pierre',
        lastName: 'Durand',
        position: 'Manager',
        contractType: 'FIXE',
        rate: 600000,
        bankDetails: 'IBAN: FR1234567890123456789012347',
        isActive: true,
        companyId: company.id
      }
    })
  ]);

  console.log('✅ Employés créés:', employees.length);

  // Créer un cycle de paie
  const payRun = await prisma.payRun.create({
    data: {
      period: '2024-10',
      status: 'APPROUVE',
      companyId: company.id
    }
  });

  console.log('✅ Cycle de paie créé:', payRun.period);

  // Créer des bulletins de salaire
  const payslips = await Promise.all(
    employees.map(employee =>
      prisma.payslip.create({
        data: {
          employeeId: employee.id,
          payRunId: payRun.id,
          gross: employee.rate,
          deductions: 0,
          net: employee.rate,
          status: 'EN_ATTENTE'
        }
      })
    )
  );

  console.log('✅ Bulletins de salaire créés:', payslips.length);

  // Créer quelques paiements pour les statistiques
  if (payslips && payslips.length >= 3) {
    const payments = await Promise.all([
      prisma.payment.create({
        data: {
          payslipId: payslips[0]!.id,
          amount: 250000,
          method: 'VIREMENT'
        }
      }),
      prisma.payment.create({
        data: {
          payslipId: payslips[1]!.id,
          amount: 200000,
          method: 'ESPECES'
        }
      }),
      prisma.payment.create({
        data: {
          payslipId: payslips[2]!.id,
          amount: 300000,
          method: 'ORANGE_MONEY'
        }
      })
    ]);

    console.log('✅ Paiements créés:', payments.length);

    // Mettre à jour le statut des bulletins payés
    await Promise.all([
      prisma.payslip.update({
        where: { id: payslips[0]!.id },
        data: { status: 'PARTIEL' }
      }),
      prisma.payslip.update({
        where: { id: payslips[1]!.id },
        data: { status: 'PARTIEL' }
      }),
      prisma.payslip.update({
        where: { id: payslips[2]!.id },
        data: { status: 'PARTIEL' }
      })
    ]);
  }

  console.log('\n🎯 Comptes de test disponibles:');
  console.log('Super Admin: super@test.com / admin123');
  console.log('Admin: admin@test.com / admin123');
  console.log('Caissier: caissier@test.com / admin123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });