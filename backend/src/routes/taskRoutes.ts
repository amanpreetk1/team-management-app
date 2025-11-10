import express from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController';
import { authMiddleware } from '../middlewares/authMiddleware';
// import { authorizeRoles } from '../middlewares/roleMiddleware';

const router = express.Router();
router.use(authMiddleware);
router.post('/', createTask);
router.get('/', getTasks);
// router.get('/tasks', getTasks);
router.get('/:id', getTaskById);
// router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
