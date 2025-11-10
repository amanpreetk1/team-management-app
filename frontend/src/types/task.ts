export interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
  assignedToId?: number;
  createdById?: number;
  createdAt: string;
  updatedAt?: string;
  assignedTo?: {
    id: number;
    name: string;
    email: string;
  };
}