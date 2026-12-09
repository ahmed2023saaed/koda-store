// import { create } from "zustand";

// const uiStore = create((set) => ({
//   mobileNavOpen: false,
//   globalLoading: false,

//   openMobileNav: () => set({ mobileNavOpen: true }),
//   closeMobileNav: () => set({ mobileNavOpen: false }),
//   toggleMobileNav: () => set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
//   setGlobalLoading: (globalLoading) => set({ globalLoading }),
// }));

// export default uiStore;

import { create } from "zustand";
import { persist } from "zustand/middleware";

const uiStore = create(
  persist(
    (set) => ({
      mobileNavOpen: false,
      globalLoading: false,
      theme: "light",

      openMobileNav: () => set({ mobileNavOpen: true }),
      closeMobileNav: () => set({ mobileNavOpen: false }),
      toggleMobileNav: () =>
        set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),

      setGlobalLoading: (globalLoading) => set({ globalLoading }),

      toggleTheme: () =>
        set((state) => {
          const theme = state.theme === "dark" ? "light" : "dark";

          document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
          );

          return { theme };
        }),
    }),
    {
      name: "ui-preferences",
      partialize: (state) => ({ theme: state.theme }),

      onRehydrateStorage: () => (state) => {
        if (state) {
          document.documentElement.classList.toggle(
            "dark",
            state.theme === "dark"
          );
        }
      },
    }
  )
);

export default uiStore;
