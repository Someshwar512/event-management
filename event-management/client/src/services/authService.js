import api from './api';

export const register = async (data) => {
  const res = await api.post('/auth/register', data);
  if (res.data.token) localStorage.setItem('token', res.data.token);
  return res.data;
};

export const login = async (data) => {
  const res = await api.post('/auth/login', data);
  if (res.data.token) localStorage.setItem('token', res.data.token);
  return res.data;
};

export const logout = () => {
  localStorage.removeItem('token');
};

export const getProfile = async () => {
  const res = await api.get('/auth/profile');
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await api.put('/auth/profile', data);
  return res.data;
};
