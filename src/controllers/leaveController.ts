import { Request, Response } from 'express';
import { LeaveService } from '../service/leaveService';
import { AuthRequest } from '../middleware/auth';

export class LeaveController {
 
  static async createLeaveRequest(req: AuthRequest, res: Response) {
    try {
      const { type, startDate, endDate, reason } = req.body;

      if (!type || !startDate || !endDate) {
        return res.status(400).json({ error: 'Type, date de début et date de fin requis' });
      }

      
      const employeeId = req.user?.role === 'EMPLOYEE' ? req.user.id : req.body.employeeId;

      if (!employeeId) {
        return res.status(400).json({ error: 'ID employé requis' });
      }

      const leave = await LeaveService.createLeaveRequest({
        employeeId,
        type,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        reason
      });

      res.status(201).json({
        message: 'Demande de congé créée avec succès',
        leave
      });
    } catch (error: any) {
      console.error('Erreur lors de la création de la demande de congé:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Approuve ou refuse une demande de congé
   */
  static async approveOrRejectLeave(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { approved, notes } = req.body;

      if (!id) {
        return res.status(400).json({ error: 'ID de la demande requis' });
      }

      if (typeof approved !== 'boolean') {
        return res.status(400).json({ error: 'Statut d\'approbation requis (true/false)' });
      }

      const leave = await LeaveService.approveOrRejectLeave(
        id,
        approved,
        req.user!.id,
        notes
      );

      res.json({
        message: `Demande de congé ${approved ? 'approuvée' : 'refusée'} avec succès`,
        leave
      });
    } catch (error: any) {
      console.error('Erreur lors du traitement de la demande de congé:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Annule une demande de congé
   */
  static async cancelLeave(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ error: 'ID de la demande requis' });
      }

      const leave = await LeaveService.cancelLeave(id, req.user!.id);

      res.json({
        message: 'Demande de congé annulée avec succès',
        leave
      });
    } catch (error: any) {
      console.error('Erreur lors de l\'annulation de la demande de congé:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Récupère les congés d'un employé
   */
  static async getEmployeeLeaves(req: AuthRequest, res: Response) {
    try {
      const { employeeId } = req.params;

      if (!employeeId) {
        return res.status(400).json({ error: 'ID employé requis' });
      }

      const leaves = await LeaveService.getEmployeeLeaves(employeeId);

      res.json({ leaves });
    } catch (error: any) {
      console.error('Erreur lors de la récupération des congés:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Récupère les congés de l'utilisateur connecté (pour les employés)
   */
  static async getMyLeaves(req: AuthRequest, res: Response) {
    try {
      const leaves = await LeaveService.getEmployeeLeaves(req.user!.id);

      res.json({ leaves });
    } catch (error: any) {
      console.error('Erreur lors de la récupération de mes congés:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Récupère toutes les demandes de congé pour une entreprise
   */
  static async getCompanyLeaveRequests(req: AuthRequest, res: Response) {
    try {
      const { companyId } = req.params;
      const { status } = req.query;

      if (!companyId) {
        return res.status(400).json({ error: 'ID entreprise requis' });
      }

      const leaves = await LeaveService.getCompanyLeaveRequests(companyId, status as any);

      res.json({ leaves });
    } catch (error: any) {
      console.error('Erreur lors de la récupération des demandes de congé:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Récupère le solde de congés d'un employé
   */
  static async getLeaveBalance(req: AuthRequest, res: Response) {
    try {
      const { employeeId } = req.params;

      if (!employeeId) {
        return res.status(400).json({ error: 'ID employé requis' });
      }

      const balance = await LeaveService.getLeaveBalance(employeeId);

      res.json({ balance });
    } catch (error: any) {
      console.error('Erreur lors de la récupération du solde de congés:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Récupère le solde de congés de l'utilisateur connecté
   */
  static async getMyLeaveBalance(req: AuthRequest, res: Response) {
    try {
      const balance = await LeaveService.getLeaveBalance(req.user!.id);

      res.json({ balance });
    } catch (error: any) {
      console.error('Erreur lors de la récupération de mon solde de congés:', error);
      res.status(500).json({ error: error.message });
    }
  }
}