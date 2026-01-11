import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useAuthStorе = create()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      setIsLoggedIn: (isLoggedIn: boolean) => set({ isLoggedIn }),
    }),
    {
      name: "auth-storage", // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
