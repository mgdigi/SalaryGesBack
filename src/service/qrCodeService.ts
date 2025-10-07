import QRCode from 'qrcode';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

export class QRCodeService {
  
  static async generateEmployeeQRCode(employeeId: string): Promise<any> {
    try {
      const employee = await prisma.employee.findUnique({
        where: { id: employeeId },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          company: {
            select: { name: true }
          }
        }
      });

      if (!employee) {
        throw new Error('Employé non trouvé');
      }

      const uniqueCode = crypto.randomBytes(16).toString('hex');
      const qrData = {
        employeeId: employee.id,
        code: uniqueCode,
        timestamp: Date.now(),
        expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000) // 30 jours
      };

      const qrDataString = JSON.stringify(qrData);

      // Créer l'entrée QR code
      const qrCodeEntry = await prisma.qRCode.create({
        data: {
          employeeId: employeeId,
          data: qrDataString,
          expiresAt: new Date(qrData.expiresAt)
        }
      });

      // Mettre à jour l'employé avec l'ID du QR code
      await prisma.employee.update({
        where: { id: employeeId },
        data: { qrCodeId: qrCodeEntry.id }
      });

      return {
        id: qrCodeEntry.id,
        data: qrDataString,
        qrData,
        employee
      };
    } catch (error) {
      console.error('Erreur lors de la génération du QR code:', error);
      throw new Error('Impossible de générer le QR code');
    }
  }

  
  static async validateQRCode(qrData: string): Promise<{
    employeeId: string;
    isValid: boolean;
    employee?: any;
  }> {
    try {
      const parsedData = JSON.parse(qrData);

      if (!parsedData.employeeId || !parsedData.code) {
        return { employeeId: '', isValid: false };
      }

      // Vérifier si l'employé existe et est actif
      const employee = await prisma.employee.findUnique({
        where: { id: parsedData.employeeId },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          position: true,
          contractType: true,
          rate: true,
          isActive: true,
          company: {
            select: {
              id: true,
              name: true
            }
          }
        }
      });

      if (!employee || !employee.isActive) {
        return { employeeId: parsedData.employeeId, isValid: false };
      }

      const qrTimestamp = parsedData.timestamp;
      const now = Date.now();
      const maxAge = 24 * 60 * 60 * 1000; 

      if (now - qrTimestamp > maxAge) {
        return { employeeId: parsedData.employeeId, isValid: false };
      }

      return {
        employeeId: parsedData.employeeId,
        isValid: true,
        employee
      };
    } catch (error) {
      console.error('Erreur lors de la validation du QR code:', error);
      return { employeeId: '', isValid: false };
    }
  }

 
  static async regenerateEmployeeQRCode(employeeId: string): Promise<any> {
    // Supprimer l'ancien QR code
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      select: { qrCodeId: true }
    });

    if (employee?.qrCodeId) {
      await prisma.qRCode.delete({
        where: { id: employee.qrCodeId }
      });
    }

    // Mettre à jour l'employé
    await prisma.employee.update({
      where: { id: employeeId },
      data: { qrCodeId: null }
    });

    return await this.generateEmployeeQRCode(employeeId);
  }

  
  static async getEmployeeQRCode(employeeId: string): Promise<any | null> {
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      select: {
        qrCodeId: true,
        qrCodes: {
          where: {
            expiresAt: {
              gt: new Date()
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      }
    });

    if (!employee?.qrCodeId) {
      return null;
    }

    // Récupérer le QR code depuis la table QRCode
    const qrCode = await prisma.qRCode.findUnique({
      where: { id: employee.qrCodeId }
    });

    if (!qrCode || qrCode.expiresAt < new Date()) {
      return null;
    }

    return {
      id: qrCode.id,
      data: qrCode.data,
      expiresAt: qrCode.expiresAt,
      createdAt: qrCode.createdAt
    };
  }

  static async generateBulkQRCodes(companyId: string): Promise<Array<{ employeeId: string; qrCode: any }>> {
    const employees = await prisma.employee.findMany({
      where: {
        companyId,
        isActive: true,
        qrCodeId: null
      },
      select: { id: true }
    });

    const results = [];

    for (const employee of employees) {
      try {
        const qrCode = await this.generateEmployeeQRCode(employee.id);
        results.push({
          employeeId: employee.id,
          qrCode
        });
      } catch (error) {
        console.error(`Erreur pour l'employé ${employee.id}:`, error);
      }
    }

    return results;
  }
}