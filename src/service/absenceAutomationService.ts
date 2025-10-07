import { PrismaClient } from '@prisma/client';
import { AttendanceService } from './attendanceService';
import { LeaveService } from './leaveService';

const prisma = new PrismaClient();

export class AbsenceAutomationService {
  /**
   * Marque automatiquement les absences pour une entreprise donnée
   * Cette méthode devrait être appelée quotidiennement (par exemple à 18h)
   */
  static async markAutomaticAbsences(companyId: string, payRunId?: string) {
    try {
      // Récupérer le cycle de paie actif ou spécifié
      let activePayRun;
      if (payRunId) {
        activePayRun = await prisma.payRun.findUnique({
          where: { id: payRunId },
          include: { company: true }
        });
      } else {
        activePayRun = await prisma.payRun.findFirst({
          where: {
            companyId,
            status: 'APPROUVE' // Uniquement les cycles approuvés
          },
          orderBy: { createdAt: 'desc' },
          include: { company: true }
        });
      }

      if (!activePayRun) {
        console.log(`Aucun cycle de paie actif trouvé pour l'entreprise ${companyId}`);
        return { processed: 0, absencesMarked: 0 };
      }

      // Récupérer tous les employés actifs de l'entreprise
      const employees = await prisma.employee.findMany({
        where: {
          companyId,
          isActive: true
        }
      });

      let absencesMarked = 0;
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Début de journée

      for (const employee of employees) {
        const absenceMarked = await this.checkAndMarkEmployeeAbsence(employee, activePayRun, today);
        if (absenceMarked) {
          absencesMarked++;
        }
      }

      console.log(`Traitement terminé: ${absencesMarked} absences marquées sur ${employees.length} employés`);
      return {
        processed: employees.length,
        absencesMarked,
        payRunId: activePayRun.id
      };

    } catch (error) {
      console.error('Erreur lors du marquage automatique des absences:', error);
      throw error;
    }
  }

  /**
   * Vérifie et marque l'absence d'un employé pour une journée donnée
   */
  private static async checkAndMarkEmployeeAbsence(employee: any, payRun: any, date: Date): Promise<boolean> {
    try {
      // Vérifier si l'employé a déjà un pointage pour cette date
      const existingAttendance = await prisma.attendance.findUnique({
        where: {
          employeeId_date: {
            employeeId: employee.id,
            date: date
          }
        }
      });

      if (existingAttendance) {
        // L'employé a déjà un pointage, rien à faire
        return false;
      }

      // Vérifier si l'employé a un congé approuvé pour cette date
      const hasApprovedLeave = await LeaveService.hasApprovedLeaveOnDate(employee.id, date);
      if (hasApprovedLeave) {
        // L'employé est en congé, marquer comme congé
        await AttendanceService.createAttendance({
          employeeId: employee.id,
          payRunId: payRun.id,
          date: date,
          type: 'CONGE' as any,
          isPresent: true,
          notes: 'Congé approuvé - marqué automatiquement'
        });
        return false; // Ce n'est pas une absence
      }

      // Vérifier si c'est un jour ouvré (lundi à vendredi)
      const dayOfWeek = date.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) { // Dimanche = 0, Samedi = 6
        // Week-end, pas d'absence à marquer
        return false;
      }

      // Marquer comme absence injustifiée
      await AttendanceService.createAttendance({
        employeeId: employee.id,
        payRunId: payRun.id,
        date: date,
        type: 'ABSENCE_INJUSTIFIEE' as any,
        isPresent: false,
        notes: 'Absence marquée automatiquement - pas de pointage'
      });

      return true;

    } catch (error) {
      console.error(`Erreur lors du traitement de l'employé ${employee.id}:`, error);
      return false;
    }
  }

  /**
   * Programme l'exécution automatique du marquage des absences
   * Cette méthode peut être appelée au démarrage du serveur
   */
  static scheduleAutomaticAbsenceMarking() {
    // Exécuter tous les jours à 18h00
    const scheduleTime = '0 18 * * 1-5'; // Lundi à vendredi à 18h

    // Note: Dans un environnement de production, utiliser un scheduler comme node-cron
    // Pour l'instant, on simule avec setInterval (toutes les heures pour les tests)
    setInterval(async () => {
      try {
        const now = new Date();
        const hour = now.getHours();

        // Exécuter seulement entre 17h et 19h en semaine
        if (hour >= 17 && hour <= 19 && now.getDay() >= 1 && now.getDay() <= 5) {
          console.log('Démarrage du marquage automatique des absences...');

          // Récupérer toutes les entreprises
          const companies = await prisma.company.findMany();

          for (const company of companies) {
            try {
              const result = await this.markAutomaticAbsences(company.id);
              console.log(`Entreprise ${company.name}: ${result.absencesMarked} absences marquées`);
            } catch (error) {
              console.error(`Erreur pour l'entreprise ${company.name}:`, error);
            }
          }

          console.log('Marquage automatique des absences terminé.');
        }
      } catch (error) {
        console.error('Erreur lors du marquage automatique des absences:', error);
      }
    }, 60 * 60 * 1000); // Toutes les heures

    console.log('Marquage automatique des absences programmé (toutes les heures en semaine).');
  }

  /**
   * Marque manuellement les absences pour une date spécifique
   */
  static async markAbsencesForDate(companyId: string, date: Date, payRunId?: string) {
    const payRun = payRunId ? { id: payRunId } : await prisma.payRun.findFirst({
      where: {
        companyId,
        status: 'APPROUVE'
      },
      orderBy: { createdAt: 'desc' }
    });

    if (!payRun) {
      throw new Error('Aucun cycle de paie actif trouvé');
    }

    const employees = await prisma.employee.findMany({
      where: {
        companyId,
        isActive: true
      }
    });

    let absencesMarked = 0;

    for (const employee of employees) {
      const marked = await this.checkAndMarkEmployeeAbsence(employee, payRun, date);
      if (marked) {
        absencesMarked++;
      }
    }

    return {
      date: date.toISOString().split('T')[0],
      processed: employees.length,
      absencesMarked,
      payRunId: payRun.id
    };
  }

  /**
   * Récupère les statistiques d'absences pour un cycle de paie
   */
  static async getAbsenceStatistics(payRunId: string) {
    const attendances = await prisma.attendance.findMany({
      where: { payRunId },
      include: {
        employee: {
          select: {
            firstName: true,
            lastName: true,
            contractType: true
          }
        }
      }
    });

    const stats = {
      totalAttendances: attendances.length,
      presentDays: 0,
      absentJustified: 0,
      absentUnjustified: 0,
      leaveDays: 0,
      sickDays: 0,
      byEmployee: {} as Record<string, any>
    };

    attendances.forEach(attendance => {
      const employeeId = attendance.employeeId;
      const employeeName = `${attendance.employee.firstName} ${attendance.employee.lastName}`;

      if (!stats.byEmployee[employeeId]) {
        stats.byEmployee[employeeId] = {
          name: employeeName,
          contractType: attendance.employee.contractType,
          present: 0,
          absentJustified: 0,
          absentUnjustified: 0,
          leave: 0,
          sick: 0
        };
      }

      switch (attendance.type) {
        case 'PRESENCE':
          stats.presentDays++;
          stats.byEmployee[employeeId].present++;
          break;
        case 'ABSENCE_JUSTIFIEE':
          stats.absentJustified++;
          stats.byEmployee[employeeId].absentJustified++;
          break;
        case 'ABSENCE_INJUSTIFIEE':
          stats.absentUnjustified++;
          stats.byEmployee[employeeId].absentUnjustified++;
          break;
        case 'CONGE':
          stats.leaveDays++;
          stats.byEmployee[employeeId].leave++;
          break;
        case 'MALADIE':
          stats.sickDays++;
          stats.byEmployee[employeeId].sick++;
          break;
      }
    });

    return stats;
  }
}