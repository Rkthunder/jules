import { Router } from 'express';
import { assignRole, getAllUsers } from '../controllers/adminController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

router.use(authenticateToken);
router.use(authorizeRoles('admin'));

router.get('/users', getAllUsers);
router.post('/assign-role', assignRole);

export default router;
