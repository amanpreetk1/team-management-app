// src/hooks/useTasks.ts
import { useQuery } from '@tanstack/react-query';
import { getTasks } from '../api/tasks';
import { Task } from '../types/task';

interface UseUsersResult {
  hasTasks: boolean;
  tasks: Task[];
}

export const useTasks = () => {
  return useQuery<UseUsersResult, Error>({
    queryKey: ['tasks'],
    queryFn: async () => {
      const tasks = await getTasks();
      return {
        hasTasks: tasks && tasks.length > 0,
        tasks: tasks || [],
      };
    },
  });
};
