import { create } from 'zustand';
import api from '../config/api';

const authStore = create((set) => ( {
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => {
    set({ user,isAuthenticated: true, isLoading: false });
  },

  checkAuth: async () => {
    try {
      let response;
      try {
        // First check the access token
        response = await api.get('/api/auth/me');
      } catch (error) {
        // If access token expired, refresh it
        await api.post('/api/auth/refresh-token');
        // Check login again with the new access token
        response = await api.get('/api/auth/me');
      }

      // Restore logged-in user
      set({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false
      });

    } catch (error) {

      // If access and refresh tokens both fail
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false
      });
    }
  },

  clearUser: () => {
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false
    });
  }
}));

export default authStore;