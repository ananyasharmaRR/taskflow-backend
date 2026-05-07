import express from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from '../controllers/taskController.js';

const router = express.Router();

router.get('/', getTasks);        // GET all tasks
router.post('/', createTask);     // CREATE a task
router.put('/:id', updateTask);   // UPDATE a task
router.delete('/:id', deleteTask); // DELETE a task

export default router;