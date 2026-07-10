import { create } from "zustand";
import type { AppView, UserSession } from "@/types";

interface AppState {
  currentView: AppView;
  previousView: AppView | null;
  user: UserSession | null;
  isMobileMenuOpen: boolean;
  sidebarCollapsed: boolean;
  userDashTab: string;
  adminDashTab: string;

  setView: (view: AppView) => void;
  goBack: () => void;
  setUser: (user: UserSession | null) => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setUserDashTab: (tab: string) => void;
  setAdminDashTab: (tab: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentView: "landing",
  previousView: null,
  user: null,
  isMobileMenuOpen: false,
  sidebarCollapsed: false,
  userDashTab: "overview",
  adminDashTab: "overview",

  setView: (view) =>
    set((state) => ({
      currentView: view,
      previousView: state.currentView,
      isMobileMenuOpen: false,
    })),
  goBack: () =>
    set((state) => ({
      currentView: state.previousView || "landing",
      previousView: null,
    })),
  setUser: (user) => set({ user }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setUserDashTab: (tab) => set({ userDashTab: tab }),
  setAdminDashTab: (tab) => set({ adminDashTab: tab }),
}));