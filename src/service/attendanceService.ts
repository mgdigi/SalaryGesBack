import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

enum AttendanceType {
  PRESENCE = 'PRESENCE',
  ABSENCE_JUSTIFIEE = 'ABSENCE_JUSTIFIEE',
  ABSENCE_INJUSTIFIEE = 'ABSENCE_INJUSTIFIEE',
  CONGE = 'CONGE',
  MALADIE = 'MALADIE'
}

export class AttendanceService {
  static async createAttendance(data: {
    employeeId: string;
    payRunId: string;
    date: Date;
    type: AttendanceType;
    hours?: number;
    isPresent?: boolean;
    notes?: string;
  }) {
    // Vérifier si un pointage existe déjà pour cet employé à cette date
    const existingAttendance = await prisma.attendance.findUnique({
      where: {
        employeeId_date: {
          employeeId: data.employeeId,
          date: data.date
        }
      }
    });

    if (existingAttendance) {
      // Mettre à jour le pointage existant
      return await prisma.attendance.update({
        where: { id: existingAttendance.id },
        data: {
          payRunId: data.payRunId,
          type: data.type,
          hours: data.hours,
          isPresent: data.isPresent,
          notes: data.notes
        },
        include: {
          employee: {
            select: {
              firstName: true,
              lastName: true,
              contractType: true,
              rate: true
            }
          }
        }
      });
    } else {
      // Créer un nouveau pointage
      return await prisma.attendance.create({
        data: {
          employeeId: data.employeeId,
          payRunId: data.payRunId,
          date: data.date,
          type: data.type,
          hours: data.hours,
          isPresent: data.isPresent,
          notes: data.notes
        },
        include: {
          employee: {
            select: {
              firstName: true,
              lastName: true,
              contractType: true,
              rate: true
            }
          }
        }
      });
    }
  }

  static async getAttendancesByPayRun(payRunId: string) {
    return await prisma.attendance.findMany({
      where: { payRunId },
      include: {
        employee: {
          select: {
            firstName: true,
            lastName: true,
            contractType: true,
            rate: true
          }
        }
      },
      orderBy: [
        { employee: { lastName: 'asc' } },
        { date: 'asc' }
      ]
    });
  }

  static async getAttendancesByEmployee(employeeId: string, payRunId?: string) {
    const where: any = { employeeId };
    if (payRunId) {
      where.payRunId = payRunId;
    }

    return await prisma.attendance.findMany({
      where,
      orderBy: { date: 'asc' }
    });
  }

  static async updateAttendance(id: string, data: {
    type?: AttendanceType;
    hours?: number;
    isPresent?: boolean;
    notes?: string;
  }) {
    return await prisma.attendance.update({
      where: { id },
      data,
      include: {
        employee: {
          select: {
            firstName: true,
            lastName: true,
            contractType: true,
            rate: true
          }
        }
      }
    });
  }

  static async deleteAttendance(id: string) {
    return await prisma.attendance.delete({
      where: { id }
    });
  }

  static async bulkCreateAttendances(attendances: Array<{
    employeeId: string;
    payRunId: string;
    date: Date;
    type: AttendanceType;
    hours?: number;
    isPresent?: boolean;
    notes?: string;
  }>) {
    const createdAttendances = [];

    for (const attendance of attendances) {
      try {
        const created = await this.createAttendance(attendance);
        createdAttendances.push(created);
      } catch (error) {
        // Skip duplicates (unique constraint on employeeId + date)
        console.log(`Skipping duplicate attendance for employee ${attendance.employeeId} on ${attendance.date}`);
      }
    }

    return createdAttendances;
  }

  static async getAttendanceStats(employeeId: string, payRunId: string) {
    const attendances = await this.getAttendancesByEmployee(employeeId, payRunId);

    const stats = {
      totalDays: 0,
      presentDays: 0,
      absentJustified: 0,
      absentUnjustified: 0,
      leaveDays: 0,
      sickDays: 0,
      totalHours: 0
    };

    attendances.forEach(attendance => {
      stats.totalDays++;

      switch (attendance.type) {
        case AttendanceType.PRESENCE:
          stats.presentDays++;
          if (attendance.hours) {
            stats.totalHours += attendance.hours;
          }
          break;
        case AttendanceType.ABSENCE_JUSTIFIEE:
          stats.absentJustified++;
          break;
        case AttendanceType.ABSENCE_INJUSTIFIEE:
          stats.absentUnjustified++;
          break;
        case AttendanceType.CONGE:
          stats.leaveDays++;
          break;
        case AttendanceType.MALADIE:
          stats.sickDays++;
          break;
      }
    });

    return stats;
  }

  static async generateDefaultAttendancesForPayRun(payRunId: string) {
    // Récupérer le cycle de paie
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

    if (!payRun || !payRun.startDate || !payRun.endDate) {
      throw new Error('Cycle de paie invalide ou dates manquantes');
    }

    const attendances = [];
    const employees = payRun.company.employees;

    // Générer les dates entre startDate et endDate (uniquement les jours ouvrés)
    const currentDate = new Date(payRun.startDate);
    const endDate = new Date(payRun.endDate);

    while (currentDate <= endDate) {
      // Vérifier si c'est un jour ouvré (lundi à vendredi)
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek >= 1 && dayOfWeek <= 5) { // 1 = lundi, 5 = vendredi
        for (const employee of employees) {
          attendances.push({
            employeeId: employee.id,
            payRunId: payRunId,
            date: new Date(currentDate),
            type: AttendanceType.PRESENCE,
            isPresent: true,
            hours: employee.contractType === 'HONORAIRE' ? 8 : undefined // 8h par défaut pour honoraires
          });
        }
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return await this.bulkCreateAttendances(attendances);
  }
}