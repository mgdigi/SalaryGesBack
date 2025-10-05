import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { CompanyService } from '../service/companyService';
import { CloudinaryService } from '../service/cloudinaryService';
import { AuthRequest } from '../middleware/auth';
import { MessageErreurFr } from '../enum/fr/MessageErreur';
import { MessageSucces } from '../enum/fr/MessageSucces';

const prisma = new PrismaClient();

export class CompanyController {
  static async createCompany(req: AuthRequest, res: Response) {
    try {
      const { name, address, phone, email, adminEmail, adminPassword, color } = req.body;
      const logoFile = req.files && Array.isArray(req.files) && req.files.length > 0 ? req.files.find((f: any) => f.fieldname === 'logo') : null;


      let logoUrl = null;

      if (logoFile) {
        try {
          logoUrl = await CloudinaryService.uploadImage(logoFile, 'company-logos');
        } catch (uploadError) {
          console.error(MessageErreurFr.LOGOUPLOADFAILED, uploadError);
        }
      }

      const companyData = {
        name,
        address,
        phone,
        email,
        logo: logoUrl || undefined,
        color: color || '#f97316' // Couleur par défaut orange
      };

      const company = await CompanyService.createCompany(companyData);

      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      const admin = await prisma.user.create({
        data: {
          email: adminEmail,
          password: hashedPassword,
          role: 'ADMIN',
          companyId: company.id
        },
        select: {
          id: true,
          email: true,
          role: true,
          companyId: true,
          createdAt: true
        }
      });

      res.status(201).json({
        message: MessageSucces.COMPANYCREATED,
        company,
        admin: {
          id: admin.id,
          email: admin.email,
          role: admin.role
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getAllCompanies(req: AuthRequest, res: Response) {
    try {
      const companies = await CompanyService.getAllCompanies();

      res.json({ companies });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getCompanyById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ error: MessageErreurFr.COMPANYREQUIRED });
      }
      const company = await CompanyService.getCompanyById(id);

      res.json({ company });
    } catch (error: any) {
      if (error.message === MessageErreurFr.COMPANYNOTFOUND) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }

  static async updateCompany(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ error: MessageErreurFr.COMPANYREQUIRED });
      }
      const updateData = req.body;
      const company = await CompanyService.updateCompany(id, updateData);

      res.json({
        message: MessageSucces.COMPANYUPDATED,
        company
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async deleteCompany(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ error: MessageErreurFr.COMPANYREQUIRED });
      }
      const result = await CompanyService.deleteCompany(id);
      res.json(result);
      
    } catch (error: any) {
      if (error.message.includes(MessageErreurFr.CANNOTDELETECOMPANY)) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }

  static async switchToCompany(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ error: MessageErreurFr.COMPANYREQUIRED });
      }

      // Vérifier que l'entreprise existe
      const company = await CompanyService.getCompanyByIdSimple(id);

      res.json({
        message: MessageSucces.COMPANYSWITCHED,
        company: {
          id: company.id,
          name: company.name,
          color: (company as any).color,
          logo: (company as any).logo
        }
      });
    } catch (error: any) {
      if (error.message === MessageErreurFr.COMPANYNOTFOUND) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }

  static async getCompanyStats(req: AuthRequest, res: Response) {
    try {
      const { companyId } = req.params;
      if (!companyId) {
        return res.status(400).json({ error: MessageErreurFr.COMPANYREQUIRED });
      }
      const stats = await CompanyService.getCompanyStats(companyId);

      res.json({ stats });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}