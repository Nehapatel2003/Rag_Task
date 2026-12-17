import { create } from 'zustand';
import api from '../config/api';

const authStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user, isAuthenticated: true, isLoading: false }),

  checkAuth: async () => {
    try {
      let response;
      try {
        response = await api.get('/api/auth/me');
      } catch (error) {
        // Access token lasts 15 minutes. Try the refresh cookie once.
        await api.post('/api/auth/refresh-token');
        response = await api.get('/api/auth/me');
      }
      set({ user: response.data.user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  clearUser: () => set({ user: null, isAuthenticated: false, isLoading: false })
}));

export default authStore;
