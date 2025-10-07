import { PrismaClient, ContractType } from '@prisma/client';
import { AttendanceService } from './attendanceService';
import { LeaveService } from './leaveService';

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

    // Récupérer les congés approuvés pendant cette période
    const approvedLeaves = await this.getApprovedLeavesInPeriod(employeeId, payRun);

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
        grossSalary = await this.calculateFixedContractSalary(employee, payRun, attendanceStats, details, approvedLeaves);
        break;

      case ContractType.JOURNALIER:
        grossSalary = await this.calculateDailyContractSalary(employee, payRun, attendanceStats, details, approvedLeaves);
        break;

      case ContractType.HONORAIRE:
        grossSalary = await this.calculateHourlyContractSalary(employee, payRun, attendanceStats, details, approvedLeaves);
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
    details: any[],
    approvedLeaves: any[] = []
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
    details: any[],
    approvedLeaves: any[] = []
  ) {
    const dailyRate = employee.rate;
    let totalPaidDays = attendanceStats.presentDays;

    // Calculer les jours de congé payés
    let totalLeaveDays = 0;
    for (const leave of approvedLeaves) {
      const leaveDays = this.calculateLeaveDaysInPeriod(leave, payRun);
      totalLeaveDays += leaveDays;
      totalPaidDays += leaveDays;
    }

    const totalSalary = totalPaidDays * dailyRate;

    details.push({
      description: 'Jours travaillés',
      quantity: attendanceStats.presentDays,
      unitPrice: dailyRate,
      amount: attendanceStats.presentDays * dailyRate,
      type: 'worked_days'
    });

    if (totalLeaveDays > 0) {
      details.push({
        description: `Congés payés (${totalLeaveDays} jours)`,
        quantity: totalLeaveDays,
        unitPrice: dailyRate,
        amount: totalLeaveDays * dailyRate,
        type: 'paid_leave'
      });
    }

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
    details: any[],
    approvedLeaves: any[] = []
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

  /**
   * Récupère les congés approuvés pendant la période du cycle de paie
   */
  private static async getApprovedLeavesInPeriod(employeeId: string, payRun: any) {
    if (!payRun.startDate || !payRun.endDate) {
      return [];
    }

    const leaves = await prisma.leave.findMany({
      where: {
        employeeId,
        status: 'APPROUVEE',
        OR: [
          {
            AND: [
              { startDate: { lte: payRun.startDate } },
              { endDate: { gte: payRun.startDate } }
            ]
          },
          {
            AND: [
              { startDate: { lte: payRun.endDate } },
              { endDate: { gte: payRun.endDate } }
            ]
          },
          {
            AND: [
              { startDate: { gte: payRun.startDate } },
              { endDate: { lte: payRun.endDate } }
            ]
          }
        ]
      }
    });

    return leaves;
  }

  /**
   * Calcule le nombre de jours de congé dans la période
   */
  private static calculateLeaveDaysInPeriod(leave: any, payRun: any): number {
    const leaveStart = new Date(Math.max(new Date(leave.startDate).getTime(), new Date(payRun.startDate).getTime()));
    const leaveEnd = new Date(Math.min(new Date(leave.endDate).getTime(), new Date(payRun.endDate).getTime()));

    const diffTime = Math.abs(leaveEnd.getTime() - leaveStart.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    // Compter seulement les jours ouvrés
    let workingDays = 0;
    const currentDate = new Date(leaveStart);
    for (let i = 0; i < diffDays; i++) {
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek >= 1 && dayOfWeek <= 5) { // Lundi à vendredi
        workingDays++;
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return workingDays;
  }
}