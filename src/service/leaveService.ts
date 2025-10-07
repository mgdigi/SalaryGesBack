import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

enum LeaveType {
  ANNUEL = 'ANNUEL',
  MALADIE = 'MALADIE',
  EXCEPTIONNEL = 'EXCEPTIONNEL',
  MATERNITE = 'MATERNITE',
  PATERNITE = 'PATERNITE',
  SANS_SOLDE = 'SANS_SOLDE'
}

enum LeaveStatus {
  EN_ATTENTE = 'EN_ATTENTE',
  APPROUVEE = 'APPROUVEE',
  REFUSEE = 'REFUSEE',
  ANNULEE = 'ANNULEE'
}

export class LeaveService {
  /**
   * Crée une demande de congé
   */
  static async createLeaveRequest(data: {
    employeeId: string;
    type: LeaveType;
    startDate: Date;
    endDate: Date;
    reason?: string;
  }) {
    // Vérifier que les dates sont valides
    if (data.startDate > data.endDate) {
      throw new Error('La date de fin doit être après la date de début');
    }

    // Vérifier qu'il n'y a pas de conflit avec d'autres congés approuvés
    const conflictingLeave = await prisma.leave.findFirst({
      where: {
        employeeId: data.employeeId,
        status: LeaveStatus.APPROUVEE,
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

    if (conflictingLeave) {
      throw new Error('Il y a déjà un congé approuvé qui chevauche ces dates');
    }

    const leave = await prisma.leave.create({
      data: {
        employeeId: data.employeeId,
        type: data.type,
        startDate: data.startDate,
        endDate: data.endDate,
        reason: data.reason,
        status: LeaveStatus.EN_ATTENTE
      },
      include: {
        employee: {
          select: {
            firstName: true,
            lastName: true,
            position: true
          }
        }
      }
    });

    return leave;
  }

  /**
   * Approuve ou refuse une demande de congé
   */
  static async approveOrRejectLeave(leaveId: string, approved: boolean, approvedBy: string, notes?: string) {
    const leave = await prisma.leave.findUnique({
      where: { id: leaveId },
      include: {
        employee: true
      }
    });

    if (!leave) {
      throw new Error('Demande de congé non trouvée');
    }

    if (leave.status !== LeaveStatus.EN_ATTENTE) {
      throw new Error('Cette demande a déjà été traitée');
    }

    const newStatus = approved ? LeaveStatus.APPROUVEE : LeaveStatus.REFUSEE;

    const updatedLeave = await prisma.leave.update({
      where: { id: leaveId },
      data: {
        status: newStatus,
        approvedBy,
        approvedAt: new Date(),
        notes
      },
      include: {
        employee: {
          select: {
            firstName: true,
            lastName: true,
            position: true
          }
        }
      }
    });

    // Si approuvé, créer les pointages de congé
    if (approved) {
      await this.createLeaveAttendances(leaveId);
    }

    return updatedLeave;
  }

  /**
   * Crée les pointages de congé pour les dates approuvées
   */
  private static async createLeaveAttendances(leaveId: string) {
    const leave = await prisma.leave.findUnique({
      where: { id: leaveId },
      include: {
        employee: {
          include: {
            company: {
              include: {
                payRuns: {
                  where: { status: 'APPROUVE' },
                  orderBy: { createdAt: 'desc' },
                  take: 1
                }
              }
            }
          }
        }
      }
    });

    if (!leave || !leave.employee.company.payRuns.length) {
      return;
    }

    const payRun = leave.employee.company.payRuns[0];
    if (!payRun) {
      return;
    }

    const attendances = [];

    const currentDate = new Date(leave.startDate);
    const endDate = new Date(leave.endDate);

    while (currentDate <= endDate) {
      // Vérifier si c'est un jour ouvré
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek >= 1 && dayOfWeek <= 5) { // Lundi à vendredi
        attendances.push({
          employeeId: leave.employeeId,
          payRunId: payRun.id,
          date: new Date(currentDate),
          type: 'CONGE' as const,
          isPresent: true
        });
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    if (attendances.length > 0) {
      await prisma.attendance.createMany({
        data: attendances,
        skipDuplicates: true
      });
    }
  }

  /**
   * Annule une demande de congé
   */
  static async cancelLeave(leaveId: string, employeeId: string) {
    const leave = await prisma.leave.findUnique({
      where: { id: leaveId }
    });

    if (!leave) {
      throw new Error('Demande de congé non trouvée');
    }

    if (leave.employeeId !== employeeId) {
      throw new Error('Vous ne pouvez annuler que vos propres demandes');
    }

    if (leave.status !== LeaveStatus.EN_ATTENTE) {
      throw new Error('Seules les demandes en attente peuvent être annulées');
    }

    return await prisma.leave.update({
      where: { id: leaveId },
      data: { status: LeaveStatus.ANNULEE }
    });
  }

  /**
   * Récupère les congés d'un employé
   */
  static async getEmployeeLeaves(employeeId: string) {
    return await prisma.leave.findMany({
      where: { employeeId },
      orderBy: { createdAt: 'desc' },
      include: {
        employee: {
          select: {
            firstName: true,
            lastName: true,
            position: true
          }
        }
      }
    });
  }

  /**
   * Récupère toutes les demandes de congé pour une entreprise
   */
  static async getCompanyLeaveRequests(companyId: string, status?: LeaveStatus) {
    const where: any = {
      employee: {
        companyId
      }
    };

    if (status) {
      where.status = status;
    }

    return await prisma.leave.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        employee: {
          select: {
            firstName: true,
            lastName: true,
            position: true
          }
        }
      }
    });
  }

  /**
   * Calcule le solde de congés d'un employé
   */
  static async getLeaveBalance(employeeId: string) {
    // Pour simplifier, on considère 25 jours de congé annuel par an
    const annualLeaveDays = 25;

    const currentYear = new Date().getFullYear();
    const yearStart = new Date(currentYear, 0, 1);
    const yearEnd = new Date(currentYear, 11, 31);

    const approvedLeaves = await prisma.leave.findMany({
      where: {
        employeeId,
        status: LeaveStatus.APPROUVEE,
        startDate: {
          gte: yearStart,
          lte: yearEnd
        }
      }
    });

    let usedDays = 0;
    approvedLeaves.forEach(leave => {
      const start = new Date(leave.startDate);
      const end = new Date(leave.endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

      // Compter seulement les jours ouvrés
      let workingDays = 0;
      const currentDate = new Date(start);
      for (let i = 0; i < diffDays; i++) {
        const dayOfWeek = currentDate.getDay();
        if (dayOfWeek >= 1 && dayOfWeek <= 5) {
          workingDays++;
        }
        currentDate.setDate(currentDate.getDate() + 1);
      }

      usedDays += workingDays;
    });

    return {
      total: annualLeaveDays,
      used: usedDays,
      remaining: Math.max(0, annualLeaveDays - usedDays)
    };
  }

  /**
   * Vérifie si un employé a un congé approuvé à une date donnée
   */
  static async hasApprovedLeaveOnDate(employeeId: string, date: Date): Promise<boolean> {
    const leave = await prisma.leave.findFirst({
      where: {
        employeeId,
        status: LeaveStatus.APPROUVEE,
        startDate: { lte: date },
        endDate: { gte: date }
      }
    });

    return !!leave;
  }
}