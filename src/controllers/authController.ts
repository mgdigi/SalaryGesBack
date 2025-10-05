import { Request, Response } from 'express';
import { AuthService } from '../service/authService';
import { AuthRequest } from '../middleware/auth';
import { MessageErreurFr } from '../enum/fr/MessageErreur';
import { MessageSucces } from '../enum/fr/MessageSucces';
 

enum UserRole {

  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  CAISSIER = 'CAISSIER',
  EMPLOYEE = 'EMPLOYEE'

}

export class AuthController {
  static async register(req: AuthRequest, res: Response) {
    try {
      const { email, password, role, companyId } = req.body;

      if (!email || !password || !role) {
        return res.status(400).json({ error: MessageErreurFr.EMAILPASSWORDROLEREQUIRED });
      }

      if (!Object.values(UserRole).includes(role)) {
        return res.status(400).json({ error: MessageErreurFr.INVALIDROLE });
      }

      if (role === UserRole.SUPER_ADMIN && (!req.user || req.user.role !== UserRole.SUPER_ADMIN)) {
        return res.status(403).json({ error: MessageErreurFr.SUPERADMINRESTRICTED });
      }

      const user = await AuthService.register(email, password, role, companyId);

      res.status(201).json({
        message: MessageSucces.USERCREATED,
        user
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: MessageErreurFr.EMAILALREADYUSED });
      }
      res.status(500).json({ error: error.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: MessageErreurFr.EMAILPASSWORDROLEREQUIRED });
      }

      const result = await AuthService.login(email, password);

      res.json({
        message: MessageSucces.CONNECTED,
        ...result
      });
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }

  static async getProfile(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: MessageErreurFr.UNAUTHENTICATED });
      }

      const user = await AuthService.getUserById(req.user.id);

      res.json({ user });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getUsers(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: MessageErreurFr.UNAUTHENTICATED });
      }

      if (req.user.role !== UserRole.ADMIN && req.user.role !== UserRole.SUPER_ADMIN) {
        return res.status(403).json({ error: MessageErreurFr.FORBIDDEN });
      }

      const companyId = req.user.role === UserRole.SUPER_ADMIN ? req.query.companyId as string : req.user.companyId || undefined;
      const users = await AuthService.getUsers(companyId);

      res.json({ users });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async createUser(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: MessageErreurFr.UNAUTHENTICATED });
      }

      const { email, password, role } = req.body;
      let companyId = req.body.companyId;

      if (!email || !password || !role) {
        return res.status(400).json({ error: MessageErreurFr.EMAILPASSWORDROLEREQUIRED });
      }

      if (!Object.values(UserRole).includes(role)) {
        return res.status(400).json({ error: MessageErreurFr.INVALIDROLE });
      }

      // Vérifier les permissions de création
      if (req.user.role === UserRole.ADMIN) {
        if (role !== UserRole.CAISSIER) {
          return res.status(403).json({ error: 'Un administrateur ne peut créer que des caissiers' });
        }
        // Forcer l'entreprise de l'admin
        companyId = req.user.companyId;
      } else if (req.user.role === UserRole.SUPER_ADMIN) {
        // Le super admin peut créer tous les types d'utilisateurs
      } else {
        return res.status(403).json({ error: MessageErreurFr.FORBIDDEN });
      }

      const user = await AuthService.register(email, password, role, companyId);

      res.status(201).json({
        message: MessageSucces.USERCREATED,
        user
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: MessageErreurFr.EMAILALREADYUSED });
      }
      res.status(500).json({ error: error.message });
    }
  }

  static async deleteUser(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: MessageErreurFr.UNAUTHENTICATED });
      }

      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ error: MessageErreurFr.IDUSERRIQUIRED });
      }

      if (req.user.role !== UserRole.ADMIN && req.user.role !== UserRole.SUPER_ADMIN) {
        return res.status(403).json({ error: MessageErreurFr.FORBIDDEN });
      }

      if (req.user.role === UserRole.ADMIN) {
        const userToDelete = await AuthService.getUserById(id);
        if (userToDelete.role === UserRole.SUPER_ADMIN) {
          return res.status(403).json({ error: MessageErreurFr.CANNOTDELETESUPERADMIN });
        }
      }

      const result = await AuthService.deleteUser(id);

      res.json(result);
    } catch (error: any) {
      if (error.message.includes(MessageErreurFr.NOTFOUND)) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }
}