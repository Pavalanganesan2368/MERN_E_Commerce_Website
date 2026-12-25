import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://mern-e-commerce-website-lkkn.onrender.com/api",
  withCredentials: true //send the request cookies to server
});

export default axiosInstance;
