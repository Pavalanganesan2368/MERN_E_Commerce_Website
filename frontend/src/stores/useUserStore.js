import { create } from "zustand";
import api from "../lib/axios";
import { toast } from 'react-hot-toast';
import axios from "../lib/axios"

export const useUserStore = create((set, get) => ({
  user: null,
  loading: false,
  checkingAuth: true,

  signup: async ({ userName, userEmail, userPassword, confirmPassword }) => {
    set({ loading: true });

    if (userPassword !== confirmPassword) {
      set({ loading: false });
      return toast.error("Password do not match");
    }

    try {
      const response = await api.post("/auth/signup", { userName, userEmail, userPassword });
      set({ user: response.data, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error(error.response.data.message || "An error occurred. Please try again later");
    }
  },

  login: async ({ userEmail, userPassword }) => {
    set({ loading: true });

    try {
      const response = await api.post("/auth/login", {
        userEmail,
        userPassword
      });
      set({ user: response.data, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error(error.response.data.message || "An Error occurred.");
    }
  },

  logout: async () => {
    try {
      await api.post("/auth/logout");
      set({ user: null });
    } catch (error) {
      toast.error(error.response?.data?.message || "An Error Occurred during logout.")
    }
  },

  checkAuth: async () => {
    set({ checkingAuth: true });
    try {
      const response = await api.get("/auth/profile");
      set({ user: response.data, checkingAuth: false });
    } catch (error) {
      console.log(error.message);
      set({ checkingAuth: false, user: null });
    }
  },

  refreshToken: async () => {
    if (get().checkingAuth) return;
    set({ checkingAuth: true });

    try {
      const response = await axios.post("/auth/refresh-token");
      set({ checkingAuth: false });
      return response.data;
    } catch (error) {
      set({ user: null, checkingAuth: false });
      throw error;
    }
  }
})) 

// TODO: Implement the axios intergration of interceptors access token.

let refreshPromise = null;
axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (refreshPromise) {
          await refreshPromise;
          return axios(originalRequest);
        }

        refreshPromise = useUserStore.getState().refreshToken();
        await refreshPromise;
        refreshPromise = null;

        return axios(originalRequest);
        
      } catch (refreshError) {
        useUserStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
)