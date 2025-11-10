import express from 'express';
import { getAllUsers, getUserById, createUser,  updateUser, deleteUser} from '../controllers/userController';

import { authMiddleware } from '../middlewares/authMiddleware';
// import { authorizeRoles } from '../middlewares/roleMiddleware';

const router = express.Router();
router.use(authMiddleware);
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;