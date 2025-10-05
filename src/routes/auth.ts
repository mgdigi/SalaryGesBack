import express from 'express';
import { AuthController } from '../controllers/authController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = express.Router();

enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  CAISSIER = 'CAISSIER',
  EMPLOYEE = 'EMPLOYEE'
}

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

router.get('/profile', authenticateToken, AuthController.getProfile);
router.post('/users', authenticateToken, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), AuthController.createUser);
router.get('/users', authenticateToken, AuthController.getUsers);
router.delete('/users/:id', authenticateToken, AuthController.deleteUser);

export default router;