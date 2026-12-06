import { create } from "zustand";
import { persist } from "zustand/middleware";
import api from "../config/api";
import { tokenStorage } from "../lib";

const authStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,

      setLoading: (loading) => set({ loading }),

      setAuth: ({ user, token }) => {
        if (token) tokenStorage.set(token);
        set({ user, token: token ?? null, isAuthenticated: !!user });
      },

      clearAuth: () => {
        tokenStorage.clear();
        set({ user: null, token: null, isAuthenticated: false });
      },

      register: async (payload) => {
        set({ loading: true });
        try { return await api.post("/auth/register/send-otp", payload); }
        finally { set({ loading: false }); }
      },

      verifyOTP: async (payload) => {
        set({ loading: true });
        try { return await api.post("/auth/register/verify-otp", payload); }
        finally { set({ loading: false }); }
      },

      login: async ({ email, password }) => {
        set({ loading: true });
        try {
          const res = await api.post("/auth/login", { email, password });
          const { user, token } = res?.data ?? res;
          if (user && token) get().setAuth({ user, token });
          return res;
        } finally { set({ loading: false }); }
      },

      loadUser: async () => {
        const token = tokenStorage.get();
        if (!token) { get().clearAuth(); return null; }
        try {
          const res = await api.get("/auth/me");
          const user = res?.data?.user ?? res?.user ?? res;
          set({ user, token, isAuthenticated: !!user });
          return user;
        } catch {
          get().clearAuth();
          return null;
        }
      },

      logout: () => get().clearAuth(),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default authStore;
