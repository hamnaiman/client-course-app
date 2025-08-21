// axiosConfig.js
import axios from "axios";

const instance = axios.create({
  baseURL: "https://server-course-1.onrender.com/api",
  withCredentials: true, // recommended for cookies/JWT
});

export default instance;
