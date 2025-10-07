import express from 'express';
import { QRCodeController } from '../controllers/qrCodeController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = express.Router();

enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  CAISSIER = 'CAISSIER',
  EMPLOYEE = 'EMPLOYEE'
}

// Routes pour la gestion des QR codes
router.post('/validate', QRCodeController.validateQRCode); // Route publique pour validation

router.post('/employee/:employeeId/generate', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), QRCodeController.generateEmployeeQRCode);
router.post('/employee/:employeeId/regenerate', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), QRCodeController.regenerateEmployeeQRCode);
router.get('/employee/:employeeId', authenticateToken, QRCodeController.getEmployeeQRCode);
router.post('/company/:companyId/generate-bulk', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), QRCodeController.generateBulkQRCodes);

export default router;