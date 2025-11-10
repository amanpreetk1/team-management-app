import { Request, Response } from 'express';
import taskService from '../services/taskService';

export const getTasks = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized: Missing user context' });
  }
  
  const user = req.user as { id: number; role: string };
  const tasks = await taskService.getTasks(user);
  res.json(tasks);
};

export const getTaskById = async (req: Request, res: Response) => {
  const taskId = Number(req.params.id);
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const user = req.user as { id: number; role: string };
    const task = await taskService.getTaskById(taskId, user);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(403).json({ error: message });
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const user = req.user as { id: number; role: string };
    const task = await taskService.createTask(req.body, user);
    res.status(201).json(task);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(403).json({ error: message });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  const taskId = Number(req.params.id);
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const user = req.user as { id: number; role: string };
    const task = await taskService.updateTask(taskId, req.body, user);
    res.json(task);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(403).json({ error: message });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  const taskId = Number(req.params.id);
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const user = req.user as { id: number; role: string };
    await taskService.deleteTask(taskId, user);
    res.status(204).send();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(403).json({ error: message });
  }
};

