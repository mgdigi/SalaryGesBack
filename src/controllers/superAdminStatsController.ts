import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { SuperAdminStatsService } from '../service/superAdminStatsService';

export class SuperAdminStatsController {
  static async getGlobalStats(req: AuthRequest, res: Response) {
    try {
      if (!req.user || req.user.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ error: 'Accès non autorisé' });
      }

      const stats = await SuperAdminStatsService.getGlobalStats();

      res.json({ stats });
    } catch (error: any) {
      console.error('Erreur lors de la récupération des statistiques globales:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async getSystemHealth(req: AuthRequest, res: Response) {
    try {
      if (!req.user || req.user.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ error: 'Accès non autorisé' });
      }

      const health = await SuperAdminStatsService.getSystemHealth();

      res.json({ health });
    } catch (error: any) {
      console.error('Erreur lors de la vérification de santé système:', error);
      res.status(500).json({ error: error.message });
    }
  }
}