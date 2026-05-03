import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null, // { id, name, email, role }

      setAuth: (token, user) => {
        if (token) localStorage.setItem("token", token);
        if (user) localStorage.setItem("user", JSON.stringify(user));
        set({ token, user });
      },

      setUser: (user) => {
        if (user) localStorage.setItem("user", JSON.stringify(user));
        set({ user });
      },

      logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        set({ token: null, user: null });
      },

      isAuthenticated: () => !!get().token,
      isClient: () => get().user?.role === "CLIENT",
      isLawyer: () => get().user?.role === "LAWYER",
    }),
    {
      name: "nyayhelp-auth",
    }
  )
);
