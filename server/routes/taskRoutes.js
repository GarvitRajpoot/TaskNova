import express from 'express';
import { getTasks, updateTaskStatus, generateTasksWithAI, createTask, deleteTask, updateTask } from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getTasks);
router.post('/', protect, createTask); 
router.delete('/:id', protect, deleteTask); 
router.put('/:id', protect, updateTask);
router.post('/generate', protect, generateTasksWithAI);

export default router;