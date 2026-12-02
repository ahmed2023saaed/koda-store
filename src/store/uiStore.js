import { create } from "zustand";

const uiStore = create((set) => ({
  mobileNavOpen: false,
  globalLoading: false,

  openMobileNav: () => set({ mobileNavOpen: true }),
  closeMobileNav: () => set({ mobileNavOpen: false }),
  toggleMobileNav: () => set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
  setGlobalLoading: (globalLoading) => set({ globalLoading }),
}));

export default uiStore;