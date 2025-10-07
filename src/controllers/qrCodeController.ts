import { Request, Response } from 'express';
import { QRCodeService } from '../service/qrCodeService';
import { AuthRequest } from '../middleware/auth';

export class QRCodeController {
  
  static async generateEmployeeQRCode(req: AuthRequest, res: Response) {
    try {
      const { employeeId } = req.params;

      if (!employeeId) {
        return res.status(400).json({ error: 'ID employé requis' });
      }

      const qrCode = await QRCodeService.generateEmployeeQRCode(employeeId);

      res.json({
        message: 'QR code généré avec succès',
        qrCode
      });
    } catch (error: any) {
      console.error('Erreur lors de la génération du QR code:', error);
      res.status(500).json({ error: error.message });
    }
  }

  
  static async regenerateEmployeeQRCode(req: AuthRequest, res: Response) {
    try {
      const { employeeId } = req.params;

      if (!employeeId) {
        return res.status(400).json({ error: 'ID employé requis' });
      }

      const qrCode = await QRCodeService.regenerateEmployeeQRCode(employeeId);

      res.json({
        message: 'QR code régénéré avec succès',
        qrCode
      });
    } catch (error: any) {
      console.error('Erreur lors de la régénération du QR code:', error);
      res.status(500).json({ error: error.message });
    }
  }

  
  static async getEmployeeQRCode(req: AuthRequest, res: Response) {
    try {
      const { employeeId } = req.params;

      if (!employeeId) {
        return res.status(400).json({ error: 'ID employé requis' });
      }

      const qrCode = await QRCodeService.getEmployeeQRCode(employeeId);

      if (!qrCode) {
        return res.status(404).json({ error: 'Aucun QR code trouvé pour cet employé' });
      }

      res.json({ qrCode });
    } catch (error: any) {
      console.error('Erreur lors de la récupération du QR code:', error);
      res.status(500).json({ error: error.message });
    }
  }

  
  static async generateBulkQRCodes(req: AuthRequest, res: Response) {
    try {
      const { companyId } = req.params;

      if (!companyId) {
        return res.status(400).json({ error: 'ID entreprise requis' });
      }

      const results = await QRCodeService.generateBulkQRCodes(companyId);

      res.json({
        message: `${results.length} QR codes générés avec succès`,
        results
      });
    } catch (error: any) {
      console.error('Erreur lors de la génération en masse des QR codes:', error);
      res.status(500).json({ error: error.message });
    }
  }

  
  static async validateQRCode(req: Request, res: Response) {
    try {
      const { qrData } = req.body;

      if (!qrData) {
        return res.status(400).json({ error: 'Données QR requises' });
      }

      const result = await QRCodeService.validateQRCode(qrData);

      res.json(result);
    } catch (error: any) {
      console.error('Erreur lors de la validation du QR code:', error);
      res.status(500).json({ error: error.message });
    }
  }
}