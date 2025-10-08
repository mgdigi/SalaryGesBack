import express from 'express';
import { SuperAdminStatsController } from '../controllers/superAdminStatsController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = express.Router();

enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  CAISSIER = 'CAISSIER',
  EMPLOYEE = 'EMPLOYEE'
}

// Routes pour les statistiques du super admin
router.get('/global', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN), SuperAdminStatsController.getGlobalStats);
router.get('/health', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN), SuperAdminStatsController.getSystemHealth);

export default router;