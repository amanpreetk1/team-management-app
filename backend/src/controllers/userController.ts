import { Request, Response } from 'express';
import userService from '../services/userService';

export const getAllUsers = async (req: Request, res: Response) => {
  

  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const currentUser = req.user as { id: number; role: string };
    const users = await userService.getAllUsers(currentUser);
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const currentUser = req.user as { id: number; role: string };
    const user = await userService.getUserById(req.params.id, currentUser);
    res.status(200).json(user);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(403).json({ error: message });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const currentUser = req.user as { id: number; role: string };
    const user = await userService.createUser(req.body, currentUser);
    res.status(201).json(user);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(403).json({ error: message });
  }
};


export const updateUser = async (req: Request, res: Response) => {
  const userId = Number(req.params.id);
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const currentUser = req.user as { id: number; role: string };
    const user = await userService.updateUser(userId, req.body, currentUser);
    res.json(user);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(403).json({ error: message });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const userId = Number(req.params.id);
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    
    const currentUser = req.user as { id: number; role: string };
    await userService.deleteUser(userId, currentUser);
    res.status(204).send();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(403).json({ error: message });
  }
};