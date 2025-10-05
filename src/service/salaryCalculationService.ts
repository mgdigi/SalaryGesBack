import { PrismaClient, ContractType } from '@prisma/client';
import { AttendanceService } from './attendanceService';

const prisma = new PrismaClient();

export class SalaryCalculationService {
  static async calculateEmployeeSalary(employeeId: string, payRunId: string) {
    // Récupérer l'employé et le cycle de paie
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: {
        company: true
      }
    });

    const payRun = await prisma.payRun.findUnique({
      where: { id: payRunId },
      include: {
        company: true
      }
    });

    if (!employee || !payRun) {
      throw new Error('Employé ou cycle de paie non trouvé');
    }

    // Récupérer les statistiques d'assiduité
    const attendanceStats = await AttendanceService.getAttendanceStats(employeeId, payRunId);

    let grossSalary = 0;
    let details: Array<{
      description: string;
      quantity?: number;
      unitPrice?: number;
      amount: number;
      type: string;
    }> = [];

    switch (employee.contractType) {
      case ContractType.FIXE:
        grossSalary = await this.calculateFixedContractSalary(employee, payRun, attendanceStats, details);
        break;

      case ContractType.JOURNALIER:
        grossSalary = await this.calculateDailyContractSalary(employee, payRun, attendanceStats, details);
        break;

      case ContractType.HONORAIRE:
        grossSalary = await this.calculateHourlyContractSalary(employee, payRun, attendanceStats, details);
        break;

      default:
        throw new Error(`Type de contrat non supporté: ${employee.contractType}`);
    }

    // Calculer les déductions (pour l'instant, on garde simple)
    const deductions = 0;

    return {
      gross: grossSalary,
      deductions,
      net: grossSalary - deductions,
      details
    };
  }

  private static async calculateFixedContractSalary(
    employee: any,
    payRun: any,
    attendanceStats: any,
    details: any[]
  ) {
    const monthlyRate = employee.rate;
    const totalDays = attendanceStats.totalDays;
    const absentDays = attendanceStats.absentJustified + attendanceStats.absentUnjustified;

    // Pour contrat fixe, on déduit les absences injustifiées
    const dailyRate = monthlyRate / 30; // Approximation à 30 jours par mois
    const deductions = attendanceStats.absentUnjustified * dailyRate;
    const netSalary = monthlyRate - deductions;

    details.push({
      description: 'Salaire mensuel de base',
      quantity: 1,
      unitPrice: monthlyRate,
      amount: monthlyRate,
      type: 'base_salary'
    });

    if (attendanceStats.absentUnjustified > 0) {
      details.push({
        description: `Déduction absences injustifiées (${attendanceStats.absentUnjustified} jours)`,
        quantity: attendanceStats.absentUnjustified,
        unitPrice: -dailyRate,
        amount: -deductions,
        type: 'deduction'
      });
    }

    return netSalary;
  }

  private static async calculateDailyContractSalary(
    employee: any,
    payRun: any,
    attendanceStats: any,
    details: any[]
  ) {
    const dailyRate = employee.rate;
    const presentDays = attendanceStats.presentDays;

    const totalSalary = presentDays * dailyRate;

    details.push({
      description: 'Salaire journalier',
      quantity: presentDays,
      unitPrice: dailyRate,
      amount: totalSalary,
      type: 'worked_days'
    });

    if (attendanceStats.absentJustified > 0) {
      details.push({
        description: `Absences justifiées (${attendanceStats.absentJustified} jours)`,
        quantity: attendanceStats.absentJustified,
        unitPrice: 0,
        amount: 0,
        type: 'absence_justified'
      });
    }

    if (attendanceStats.absentUnjustified > 0) {
      details.push({
        description: `Absences injustifiées (${attendanceStats.absentUnjustified} jours)`,
        quantity: attendanceStats.absentUnjustified,
        unitPrice: 0,
        amount: 0,
        type: 'absence_unjustified'
      });
    }

    return totalSalary;
  }

  private static async calculateHourlyContractSalary(
    employee: any,
    payRun: any,
    attendanceStats: any,
    details: any[]
  ) {
    const hourlyRate = employee.rate;
    const totalHours = attendanceStats.totalHours;

    const totalSalary = totalHours * hourlyRate;

    details.push({
      description: 'Salaire horaire',
      quantity: totalHours,
      unitPrice: hourlyRate,
      amount: totalSalary,
      type: 'worked_hours'
    });

    return totalSalary;
  }

  static async generatePayslip(employeeId: string, payRunId: string) {
    // Calculer le salaire
    const calculation = await this.calculateEmployeeSalary(employeeId, payRunId);

    // Récupérer l'employé et le cycle de paie
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId }
    });

    const payRun = await prisma.payRun.findUnique({
      where: { id: payRunId }
    });

    if (!employee || !payRun) {
      throw new Error('Employé ou cycle de paie non trouvé');
    }

    // Vérifier si un bulletin existe déjà
    const existingPayslip = await prisma.payslip.findFirst({
      where: {
        employeeId,
        payRunId
      }
    });

    let payslip;
    if (existingPayslip) {
      payslip = await prisma.payslip.update({
        where: { id: existingPayslip.id },
        data: {
          gross: calculation.gross,
          deductions: calculation.deductions,
          net: calculation.net,
          updatedAt: new Date()
        }
      });
    } else {
      payslip = await prisma.payslip.create({
        data: {
          employeeId,
          payRunId,
          gross: calculation.gross,
          deductions: calculation.deductions,
          net: calculation.net
        }
      });
    }

    // Créer les détails du bulletin
    await prisma.payslipDetail.deleteMany({
      where: { payslipId: payslip.id }
    });

    for (const detail of calculation.details) {
      await prisma.payslipDetail.create({
        data: {
          payslipId: payslip.id,
          description: detail.description,
          quantity: detail.quantity,
          unitPrice: detail.unitPrice,
          amount: detail.amount,
          type: detail.type
        }
      });
    }

    return payslip;
  }

  static async generateAllPayslipsForPayRun(payRunId: string) {
    // Récupérer tous les employés actifs de l'entreprise
    const payRun = await prisma.payRun.findUnique({
      where: { id: payRunId },
      include: {
        company: {
          include: {
            employees: {
              where: { isActive: true }
            }
          }
        }
      }
    });

    if (!payRun) {
      throw new Error('Cycle de paie non trouvé');
    }

    const results = [];

    for (const employee of payRun.company.employees) {
      try {
        const payslip = await this.generatePayslip(employee.id, payRunId);
        results.push({ employeeId: employee.id, payslip, success: true });
      } catch (error) {
        console.error(`Erreur lors de la génération du bulletin pour ${employee.firstName} ${employee.lastName}:`, error);
        results.push({
          employeeId: employee.id,
          error: error instanceof Error ? error.message : 'Erreur inconnue',
          success: false
        });
      }
    }

    return results;
  }

  static async getPayslipDetails(payslipId: string) {
    const payslip = await prisma.payslip.findUnique({
      where: { id: payslipId },
      include: {
        employee: {
          select: {
            firstName: true,
            lastName: true,
            position: true,
            contractType: true,
            rate: true
          }
        },
        payRun: {
          select: {
            name: true,
            startDate: true,
            endDate: true,
            period: true
          }
        },
        details: {
          orderBy: { createdAt: 'asc' }
        }
      }
    });

    if (!payslip) {
      throw new Error('Bulletin de salaire non trouvé');
    }

    return payslip;
  }
}