import { Request, Response } from 'express';
import { AbsenceAutomationService } from '../service/absenceAutomationService';
import { AuthRequest } from '../middleware/auth';

export class AbsenceAutomationController {
 
  static async markAutomaticAbsences(req: AuthRequest, res: Response) {
    try {
      const { companyId } = req.params;

      if (!companyId) {
        return res.status(400).json({ error: 'ID entreprise requis' });
      }

      const result = await AbsenceAutomationService.markAutomaticAbsences(companyId);

      res.json({
        message: 'Marquage automatique des absences terminé',
        result
      });
    } catch (error: any) {
      console.error('Erreur lors du marquage automatique des absences:', error);
      res.status(500).json({ error: error.message });
    }
  }

  
  static async markAbsencesForDate(req: AuthRequest, res: Response) {
    try {
      const { companyId } = req.params;
      const { date } = req.body;

      if (!companyId) {
        return res.status(400).json({ error: 'ID entreprise requis' });
      }

      if (!date) {
        return res.status(400).json({ error: 'Date requise' });
      }

      const result = await AbsenceAutomationService.markAbsencesForDate(companyId, new Date(date));

      res.json({
        message: 'Absences marquées pour la date spécifiée',
        result
      });
    } catch (error: any) {
      console.error('Erreur lors du marquage des absences:', error);
      res.status(500).json({ error: error.message });
    }
  }

 
  static async getAbsenceStatistics(req: AuthRequest, res: Response) {
    try {
      const { payRunId } = req.params;

      if (!payRunId) {
        return res.status(400).json({ error: 'ID cycle de paie requis' });
      }

      const stats = await AbsenceAutomationService.getAbsenceStatistics(payRunId);

      res.json({ stats });
    } catch (error: any) {
      console.error('Erreur lors de la récupération des statistiques:', error);
      res.status(500).json({ error: error.message });
    }
  }
}