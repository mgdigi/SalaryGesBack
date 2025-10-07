import express from 'express';
import { LeaveController } from '../controllers/leaveController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = express.Router();

enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  CAISSIER = 'CAISSIER',
  EMPLOYEE = 'EMPLOYEE'
}

// Routes pour les demandes de congé
router.post('/', authenticateToken, LeaveController.createLeaveRequest);
router.put('/:id/approve', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), LeaveController.approveOrRejectLeave);
router.put('/:id/cancel', authenticateToken, LeaveController.cancelLeave);

// Routes pour consulter les congés
router.get('/employee/:employeeId', authenticateToken, LeaveController.getEmployeeLeaves);
router.get('/my-leaves', authenticateToken, LeaveController.getMyLeaves);
router.get('/company/:companyId', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), LeaveController.getCompanyLeaveRequests);

// Routes pour les soldes de congés
router.get('/balance/:employeeId', authenticateToken, LeaveController.getLeaveBalance);
router.get('/my-balance', authenticateToken, LeaveController.getMyLeaveBalance);

export default router;