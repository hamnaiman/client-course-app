// client/src/api/userApi.js
import axios from 'axios';

const BASE_URL = 'https://server-course-1.onrender.com/api';

export const getAllUsers = () => {
  return axios.get(`${BASE_URL}/users`);
};
