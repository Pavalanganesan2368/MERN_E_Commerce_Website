import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3500/api",
  withCredentials: true //send the request cookies to server
});

export default axiosInstance;