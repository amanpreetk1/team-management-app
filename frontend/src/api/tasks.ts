import axios from './axios';

export const getTasks = async () => {
  const res = await axios.get('/tasks');
  return res.data;
};

export const getTaskById = async (id: number) => {
  const res = await axios.get(`/tasks/${id}`);
  return res.data;
};

export const createTask = async (data: any) => {
  const res = await axios.post('/tasks', data);
  return res.data;
};

export const updateTask = async (id: number, data: any) => {
  const res = await axios.put(`/tasks/${id}`, data);
  return res.data;
};

export const deleteTask = async (id: number) => {
  const res = await axios.delete(`/tasks/${id}`);
  return res.data;
};

export const assignTask = async (taskId: string, userId: string) => {
  const res = await axios.post(`/tasks/${taskId}/assign`, { userId });
  return res.data;
};
