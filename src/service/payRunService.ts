import { PrismaClient } from '@prisma/client';
import { SalaryCalculationService } from './salaryCalculationService';

const prisma = new PrismaClient();

export class PayRunService {
  static async createPayRun(data: {
    name?: string;
    startDate: Date;
    endDate: Date;
    companyId: string;
  }) {
    // Vérifier qu'il n'y a pas de chevauchement avec d'autres cycles
    const overlappingPayRun = await prisma.payRun.findFirst({
      where: {
        companyId: data.companyId,
        OR: [
          {
            AND: [
              { startDate: { lte: data.startDate } },
              { endDate: { gte: data.startDate } }
            ]
          },
          {
            AND: [
              { startDate: { lte: data.endDate } },
              { endDate: { gte: data.endDate } }
            ]
          },
          {
            AND: [
              { startDate: { gte: data.startDate } },
              { endDate: { lte: data.endDate } }
            ]
          }
        ]
      }
    });

    if (overlappingPayRun) {
      throw new Error('Un cycle de paie existe déjà pour cette période (chevauchement de dates)');
    }

    const payRun = await prisma.payRun.create({
      data: {
        name: data.name,
        startDate: data.startDate,
        endDate: data.endDate,
        companyId: data.companyId,
        status: 'BROUILLON'
      },
      include: {
        company: true
      }
    });

    return payRun;
  }

  static async getAllPayRuns(companyId?: string) {
    const where = companyId ? { companyId } : {};

    const payRuns = await prisma.payRun.findMany({
      where,
      include: {
        company: true,
        payslips: {
          include: {
            employee: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                position: true
              }
            },
            payments: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return payRuns;
  }

  static async getPayRunById(id: string) {
    const payRun = await prisma.payRun.findUnique({
      where: { id },
      include: {
        company: true,
        payslips: {
          include: {
            employee: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                position: true,
                contractType: true,
                rate: true
              }
            },
            payments: true
          }
        }
      }
    });

    if (!payRun) {
      throw new Error('Cycle de paie non trouvé');
    }

    return payRun;
  }

  static async updatePayRun(id: string, data: any) {
    const payRun = await prisma.payRun.update({
      where: { id },
      data,
      include: {
        company: true
      }
    });

    return payRun;
  }

  static async deletePayRun(id: string) {
    const approvedPayslips = await prisma.payslip.count({
      where: {
        payRunId: id,
        status: { in: ['PAYE', 'PARTIEL'] }
      }
    });

    if (approvedPayslips > 0) {
      throw new Error('Impossible de supprimer un cycle avec des bulletins payés');
    }

    await prisma.payslip.deleteMany({
      where: { payRunId: id }
    });

    await prisma.payRun.delete({
      where: { id }
    });

    return { message: 'Cycle de paie supprimé avec succès' };
  }

  static async generatePayslips(payRunId: string) {
    const payRun = await prisma.payRun.findUnique({
      where: { id: payRunId },
      include: {
        company: true,
        payslips: true
      }
    });

    if (!payRun) {
      throw new Error('Cycle de paie non trouvé');
    }

    if (payRun.status !== 'BROUILLON') {
      throw new Error('Impossible de générer des bulletins pour un cycle non en brouillon');
    }

    const employees = await prisma.employee.findMany({
      where: {
        companyId: payRun.companyId,
        isActive: true
      }
    });

    const payslips = [];

    for (const employee of employees) {
      try {
        // Utiliser le service de calcul des salaires existant
        const payslip = await SalaryCalculationService.generatePayslip(employee.id, payRunId);
        payslips.push(payslip);
      } catch (error) {
        console.error(`Erreur lors de la génération du bulletin pour ${employee.firstName} ${employee.lastName}:`, error);
        // Continuer avec les autres employés même en cas d'erreur
      }
    }

    return payslips;
  }

  static async approvePayRun(id: string) {
    const payRun = await prisma.payRun.findUnique({
      where: { id },
      include: {
        payslips: true
      }
    });

    if (!payRun) {
      throw new Error('Cycle de paie non trouvé');
    }

    if (payRun.status !== 'BROUILLON') {
      throw new Error('Le cycle doit être en brouillon pour être approuvé');
    }

    if (payRun.payslips.length === 0) {
      throw new Error('Aucun bulletin généré pour ce cycle');
    }

    const updatedPayRun = await prisma.payRun.update({
      where: { id },
      data: { status: 'APPROUVE' },
      include: {
        company: true,
        payslips: {
          include: {
            employee: true
          }
        }
      }
    });

    return updatedPayRun;
  }

  static async closePayRun(id: string) {
    const payRun = await prisma.payRun.findUnique({
      where: { id },
      include: {
        payslips: true
      }
    });

    if (!payRun) {
      throw new Error('Cycle de paie non trouvé');
    }

    if (payRun.status !== 'APPROUVE') {
      throw new Error('Le cycle doit être approuvé pour être clôturé');
    }

    const unpaidPayslips = payRun.payslips.filter((p: any) => p.status === 'EN_ATTENTE');
    if (unpaidPayslips.length > 0) {
      throw new Error('Tous les bulletins doivent être payés avant de clôturer le cycle');
    }

    const updatedPayRun = await prisma.payRun.update({
      where: { id },
      data: { status: 'CLOTURE' },
      include: {
        company: true
      }
    });

    return updatedPayRun;
  }

  static async getPayRunsByCompany(companyId: string) {
    const payRuns = await prisma.payRun.findMany({
      where: { companyId },
      include: {
        payslips: {
          include: {
            employee: true,
            payments: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return payRuns;
  }
}