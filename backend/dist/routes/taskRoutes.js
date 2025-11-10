"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const taskController_1 = require("../controllers/taskController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
// import { authorizeRoles } from '../middlewares/roleMiddleware';
const router = express_1.default.Router();
router.use(authMiddleware_1.authMiddleware);
router.post('/', taskController_1.createTask);
router.get('/', taskController_1.getTasks);
// router.get('/tasks', getTasks);
router.get('/:id', taskController_1.getTaskById);
// router.post('/', createTask);
router.put('/:id', taskController_1.updateTask);
router.delete('/:id', taskController_1.deleteTask);
exports.default = router;
