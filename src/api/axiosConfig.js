import axios from "axios";

const instance = axios.create({
  baseURL: "https://server-course-1.onrender.com/auth", // or your deployed URL
});

export default instance;
