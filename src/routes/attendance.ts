import express from 'express';
import { AttendanceController } from '../controllers/attendanceController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = express.Router();

enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  CAISSIER = 'CAISSIER',
  EMPLOYEE = 'EMPLOYEE'
}

// Routes pour la gestion des pointages
router.post('/', authenticateToken, AttendanceController.createAttendance);
router.post('/bulk', authenticateToken, authorizeRoles(UserRole.ADMIN, UserRole.SUPER_ADMIN), AttendanceController.bulkCreateAttendances);

// Routes pour récupérer les pointages
router.get('/payrun/:payRunId', authenticateToken, AttendanceController.getAttendancesByPayRun);
router.get('/employee/:employeeId', authenticateToken, AttendanceController.getAttendancesByEmployee);
router.get('/stats/:employeeId/:payRunId', authenticateToken, AttendanceController.getAttendanceStats);

// Routes pour modifier les pointages
router.put('/:id', authenticateToken, authorizeRoles(UserRole.ADMIN, UserRole.SUPER_ADMIN), AttendanceController.updateAttendance);
router.delete('/:id', authenticateToken, authorizeRoles(UserRole.ADMIN, UserRole.SUPER_ADMIN), AttendanceController.deleteAttendance);

router.post('/generate-default/:payRunId', authenticateToken, authorizeRoles(UserRole.ADMIN, UserRole.SUPER_ADMIN), AttendanceController.generateDefaultAttendances);

// Route pour le scan QR code
router.post('/qr-scan/:payRunId', authenticateToken, AttendanceController.markAttendanceWithQR);

export default router;