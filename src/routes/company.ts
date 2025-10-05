import express from 'express';
import { CompanyController } from '../controllers/companyController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import multer from 'multer';

// Configuration multer pour l'upload de fichiers
const storage = multer.memoryStorage(); // Stockage en mémoire pour Cloudinary
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
  fileFilter: (req, file, cb) => {
    // Accepter seulement les images
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Seules les images sont autorisées'));
    }
  }
});

const router = express.Router();

enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  CAISSIER = 'CAISSIER',
  EMPLOYEE = 'EMPLOYEE'
}

// Routes pour super admin uniquement
router.post('/', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN), upload.any(), CompanyController.createCompany);
router.get('/', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN), CompanyController.getAllCompanies);
router.post('/:id/switch', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN), CompanyController.switchToCompany);
router.delete('/:id', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN), CompanyController.deleteCompany);

// Routes pour tous les utilisateurs authentifiés
router.get('/:id', authenticateToken, CompanyController.getCompanyById);
router.put('/:id', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN), CompanyController.updateCompany);
router.get('/:companyId/stats', authenticateToken, CompanyController.getCompanyStats);

export default router;