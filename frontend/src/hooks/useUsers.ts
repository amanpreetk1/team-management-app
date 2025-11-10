// src/hooks/useTasks.ts
import { useQuery } from '@tanstack/react-query';
import { getUsers } from '../api/users';
import { User } from '../types/user';

interface UseUsersResult {
  hasUsers: boolean;
  users: User[];
}

export const useUsers = () => {
  return useQuery<UseUsersResult, Error>({
    queryKey: ['users'],
    queryFn: async () => {
      const users = await getUsers();
      return {
        hasUsers: users && users.length > 0,
        users: users || [],
      };
    },
  });
};
