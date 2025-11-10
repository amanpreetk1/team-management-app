import axios from './axios';

export const getUsers = async () => {
  const res = await axios.get('/users');
  return res.data;
};

export const getUserById = async (id: number) => {
  const res = await axios.get(`/users/${id}`);
  return res.data;
};

export const createUser = async (data: any) => {
  const res = await axios.post('/users', data);
  return res.data;
};

export const updateUser = async (id: number, data: any) => {
  const res = await axios.put(`/users/${id}`, data);
  return res.data;
};

export const deleteUser = async (id: number) => {
  const res = await axios.delete(`/users/${id}`);
  return res.data;
};

