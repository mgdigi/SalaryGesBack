import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { AttendanceService } from '../service/attendanceService';
import { QRCodeService } from '../service/qrCodeService';

// Import du type AttendanceType depuis le service
const { AttendanceType } = require('../service/attendanceService');

export class AttendanceController {
  static async createAttendance(req: AuthRequest, res: Response) {
    try {
      const attendanceData = {
        ...req.body,
        employeeId: req.body.employeeId || req.user?.id 
      };

      const attendance = await AttendanceService.createAttendance(attendanceData);

      res.status(201).json({
        message: 'Pointage enregistré avec succès',
        attendance
      });
    } catch (error: any) {
      console.error('Erreur lors de la création du pointage:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async getAttendancesByPayRun(req: AuthRequest, res: Response) {
    try {
      const { payRunId } = req.params;

      if (!payRunId) {
        return res.status(400).json({ error: 'ID du cycle de paie requis' });
      }

      const attendances = await AttendanceService.getAttendancesByPayRun(payRunId);

      res.json({ attendances });
    } catch (error: any) {
      console.error('Erreur lors de la récupération des pointages:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async getAttendancesByEmployee(req: AuthRequest, res: Response) {
    try {
      const { employeeId } = req.params;
      const { payRunId } = req.query;

      if (!employeeId) {
        return res.status(400).json({ error: 'ID employé requis' });
      }

      const attendances = await AttendanceService.getAttendancesByEmployee(employeeId, payRunId as string);

      res.json({ attendances });
    } catch (error: any) {
      console.error('Erreur lors de la récupération des pointages:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async updateAttendance(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ error: 'ID du pointage requis' });
      }

      const attendance = await AttendanceService.updateAttendance(id, req.body);

      res.json({
        message: 'Pointage mis à jour avec succès',
        attendance
      });
    } catch (error: any) {
      console.error('Erreur lors de la mise à jour du pointage:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async deleteAttendance(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ error: 'ID du pointage requis' });
      }

      await AttendanceService.deleteAttendance(id);

      res.json({ message: 'Pointage supprimé avec succès' });
    } catch (error: any) {
      console.error('Erreur lors de la suppression du pointage:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async bulkCreateAttendances(req: AuthRequest, res: Response) {
    try {
      const { attendances } = req.body;

      if (!Array.isArray(attendances)) {
        return res.status(400).json({ error: 'Les données doivent être un tableau de pointages' });
      }

      const results = await AttendanceService.bulkCreateAttendances(attendances);

      res.status(201).json({
        message: `${results.length} pointages créés avec succès`,
        results
      });
    } catch (error: any) {
      console.error('Erreur lors de la création en masse des pointages:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async getAttendanceStats(req: AuthRequest, res: Response) {
    try {
      const { employeeId, payRunId } = req.params;

      if (!employeeId || !payRunId) {
        return res.status(400).json({ error: 'ID employé et ID cycle de paie requis' });
      }

      const stats = await AttendanceService.getAttendanceStats(employeeId, payRunId);

      res.json({ stats });
    } catch (error: any) {
      console.error('Erreur lors de la récupération des statistiques:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async generateDefaultAttendances(req: AuthRequest, res: Response) {
    try {
      const { payRunId } = req.params;

      if (!payRunId) {
        return res.status(400).json({ error: 'ID du cycle de paie requis' });
      }

      const attendances = await AttendanceService.generateDefaultAttendancesForPayRun(payRunId);

      res.status(201).json({
        message: `${attendances.length} pointages par défaut générés`,
        attendances
      });
    } catch (error: any) {
      console.error('Erreur lors de la génération des pointages par défaut:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async markAttendanceWithQR(req: AuthRequest, res: Response) {
    try {
      const { payRunId } = req.params;
      const { qrData } = req.body;

      if (!payRunId) {
        return res.status(400).json({ error: 'ID du cycle de paie requis' });
      }

      if (!qrData) {
        return res.status(400).json({ error: 'Données QR requises' });
      }

      // Valider d'abord le QR code
      const validationResult = await QRCodeService.validateQRCode(qrData);

      if (!validationResult.isValid) {
        return res.status(400).json({
          error: 'QR code invalide ou expiré',
          details: validationResult
        });
      }

      // Marquer la présence
      const attendanceData = {
        employeeId: validationResult.employeeId,
        payRunId,
        date: new Date(), // Date du jour
        type: AttendanceType.PRESENCE, // Type présence via QR code
        isPresent: true
      };

      const attendance = await AttendanceService.createAttendance(attendanceData);

      res.status(201).json({
        message: 'Présence marquée avec succès via QR code',
        employee: validationResult.employee,
        attendance,
        type: 'AUTO'
      });
    } catch (error: any) {
      console.error('Erreur lors du marquage de présence via QR:', error);

      if (error.message.includes('pointage existe déjà')) {
        return res.status(409).json({ error: 'Présence déjà marquée pour aujourd\'hui' });
      }

      res.status(500).json({ error: error.message });
    }
  }
}