import express from 'express';
import { AbsenceAutomationController } from '../controllers/absenceAutomationController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = express.Router();

enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  CAISSIER = 'CAISSIER',
  EMPLOYEE = 'EMPLOYEE'
}

// Routes pour l'automatisation des absences
router.post('/company/:companyId/mark-automatic', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), AbsenceAutomationController.markAutomaticAbsences);
router.post('/company/:companyId/mark-for-date', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), AbsenceAutomationController.markAbsencesForDate);
router.get('/payrun/:payRunId/statistics', authenticateToken, AbsenceAutomationController.getAbsenceStatistics);

export default router;