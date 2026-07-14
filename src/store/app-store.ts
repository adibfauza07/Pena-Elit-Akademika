import { create } from "zustand";
import type { AppView, UserSession, CheckoutItem, PaymentStep } from "@/types";

const VIEW_ORDER: AppView[] = [
  'landing', 'templates', 'consultation', 'jurnal', 'ai-generator',
  'pricing', 'blog-detail', 'about', 'contact', 'privacy', 'terms', 'login', 'register',
  'payment', 'user-dashboard', 'admin-dashboard',
];

function getViewDirection(from: AppView, to: AppView): number {
  const fromIdx = VIEW_ORDER.indexOf(from);
  const toIdx = VIEW_ORDER.indexOf(to);
  if (fromIdx === -1 || toIdx === -1) return 1;
  return toIdx > fromIdx ? 1 : -1;
}

interface AppState {
  currentView: AppView;
  previousView: AppView | null;
  viewDirection: number;
  user: UserSession | null;
  isMobileMenuOpen: boolean;
  sidebarCollapsed: boolean;
  userDashTab: string;
  adminDashTab: string;
  selectedArticleId: number | null;
  checkoutItem: CheckoutItem | null;
  paymentOrderId: string | null;
  paymentStep: PaymentStep;
  paymentMethod: string | null;
  paymentCategory: string | null;
  vaNumber: string | null;

  setView: (view: AppView) => void;
  goBack: () => void;
  setUser: (user: UserSession | null) => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setUserDashTab: (tab: string) => void;
  setAdminDashTab: (tab: string) => void;
  setSelectedArticleId: (id: number | null) => void;
  startCheckout: (item: CheckoutItem) => void;
  setPaymentOrderId: (id: string | null) => void;
  setPaymentStep: (step: PaymentStep) => void;
  setPaymentMethod: (method: string | null, category: string | null) => void;
  setVaNumber: (va: string | null) => void;
  clearPayment: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentView: "landing",
  previousView: null,
  viewDirection: 1,
  user: null,
  isMobileMenuOpen: false,
  sidebarCollapsed: false,
  userDashTab: "overview",
  adminDashTab: "overview",
  selectedArticleId: null,
  checkoutItem: null,
  paymentOrderId: null,
  paymentStep: 'method',
  paymentMethod: null,
  paymentCategory: null,
  vaNumber: null,

  setView: (view) =>
    set((state) => ({
      currentView: view,
      previousView: state.currentView,
      viewDirection: getViewDirection(state.currentView, view),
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
  setSelectedArticleId: (id) => set({ selectedArticleId: id }),
  startCheckout: (item) =>
    set({
      checkoutItem: item,
      paymentOrderId: null,
      paymentStep: 'method',
      paymentMethod: null,
      paymentCategory: null,
      vaNumber: null,
      currentView: 'payment',
      previousView: 'landing',
    }),
  setPaymentOrderId: (id) => set({ paymentOrderId: id }),
  setPaymentStep: (step) => set({ paymentStep: step }),
  setPaymentMethod: (method, category) => set({ paymentMethod: method, paymentCategory: category }),
  setVaNumber: (va) => set({ vaNumber: va }),
  clearPayment: () =>
    set({
      checkoutItem: null,
      paymentOrderId: null,
      paymentStep: 'method',
      paymentMethod: null,
      paymentCategory: null,
      vaNumber: null,
    }),
}));