import axios from './axios';

export const loginUser = async (data: { email: string; password: string }) => {
  const res = await axios.post('/auth/login', data);
  return {
    token: res.data.token,
    user: res.data.user, // must include id, name, email, role
  };
};

export const registerUser = async (data: { name: string; email: string; password: string }) => {
  const res = await axios.post('/auth/register', data);
  return res.data;
};
