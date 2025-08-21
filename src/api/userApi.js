// userApi.js
import api from './axiosConfig';

export const getAllUsers = () => {
  return api.get('/users');
};
