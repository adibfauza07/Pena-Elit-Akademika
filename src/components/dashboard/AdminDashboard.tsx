'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { useAppStore } from '@/store/app-store';
import {
  LayoutDashboard, FileText, Package, Users, Settings, LogOut,
  ChevronRight, Menu, Shield,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminOverview } from './AdminOverview';
import { AdminTemplat } from './AdminTemplat';
import { AdminUsers } from './AdminUsers';
import { AdminPesanan } from './AdminPesanan';
import { DashboardBreadcrumb } from './DashboardBreadcrumb';
import { MobileBottomNav, type MobileBottomNavItem } from './MobileBottomNav';

// ---------------------------------------------------------------------------
// Navigation Definitions
// ---------------------------------------------------------------------------

const ADMIN_SIDEBAR = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'templates-mgmt', label: 'Kelola Templat', icon: FileText },
  { id: 'orders-mgmt', label: 'Kelola Pesanan', icon: Package },
  { id: 'users-mgmt', label: 'Users', icon: Users },
  { id: 'settings-admin', label: 'Pengaturan', icon: Settings },
];

const ADMIN_BOTTOM_NAV_ITEMS: MobileBottomNavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'templates-mgmt', label: 'Templat', icon: FileText },
  { id: 'orders-mgmt', label: 'Pesanan', icon: Package },
  { id: 'users-mgmt', label: 'Users', icon: Users },
  { id: 'settings-admin', label: 'Setting', icon: Settings },
];

const TAB_LABELS: Record<string, string> = {
  'overview': 'Overview',
  'templates-mgmt': 'Kelola Templat',
  'orders-mgmt': 'Kelola Pesanan',
  'users-mgmt': 'Users',
  'settings-admin': 'Pengaturan',
};

const tabTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

// ---------------------------------------------------------------------------
// Tablet Sidebar Sheet Content (dark theme)
// ---------------------------------------------------------------------------

function AdminTabletSidebarContent({
  activeTab,
  onTabChange,
  user,
  onLogout,
  onClose,
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
  user: { name: string } | null;
  onLogout: () => void;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-charcoal to-charcoal-light text-white">
      {/* Logo area */}
      <div className="p-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-teal-light flex items-center justify-center shrink-0 shadow-lg shadow-teal/20">
            <span className="font-serif font-bold text-white text-sm">PE</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate text-white/95">Pena Elit</p>
            <p className="text-[10px] text-gold-light uppercase tracking-widest font-semibold">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-3">
        <nav className="space-y-0.5 px-3">
          {ADMIN_SIDEBAR.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { onTabChange(item.id); onClose(); }}
                className={`admin-nav-item ${isActive ? 'active' : ''} w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] ${
                  isActive
                    ? 'text-white bg-white/[0.08]'
                    : 'text-white/50 hover:bg-white/[0.06] hover:text-white/80'
                }`}
              >
                <item.icon className={`w-[18px] h-[18px] shrink-0 transition-colors duration-200 ${isActive ? 'text-teal-light' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Bottom actions */}
      <div className="p-3 border-t border-white/[0.08]">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-rose-400/80 hover:bg-rose-500/10 hover:text-rose-400 transition-all duration-200 min-h-[44px]"
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function AdminDashboard() {
  const { user, setUser, setView, adminDashTab, setAdminDashTab } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);
  const [tabletSheetOpen, setTabletSheetOpen] = useState(false);

  useEffect(() => {
    if (!user) setView('login');
  }, [user, setView]);

  if (!user) return null;

  const handleLogout = () => {
    setUser(null);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab: string) => {
    setAdminDashTab(tab);
  };

  return (
    <div className="pt-16 min-h-screen flex bg-cream">
      {/* ===== DESKTOP SIDEBAR (lg+) ===== */}
      <aside
        className={`fixed top-16 left-0 bottom-0 bg-gradient-to-b from-charcoal to-charcoal-light text-white z-40 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hidden lg:flex flex-col ${
          collapsed ? 'w-[70px]' : 'w-64'
        }`}
      >
        {/* Logo area */}
        <div className={`p-4 border-b border-white/[0.08] ${collapsed ? 'text-center' : ''}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-teal-light flex items-center justify-center shrink-0 shadow-lg shadow-teal/20">
              <span className="font-serif font-bold text-white text-sm">PE</span>
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate text-white/95">Pena Elit</p>
                <p className="text-[10px] text-gold-light uppercase tracking-widest font-semibold">Admin Panel</p>
              </div>
            )}
          </div>
        </div>

        <ScrollArea className="flex-1 py-3">
          <nav className="space-y-0.5 px-3">
            {ADMIN_SIDEBAR.map((item) => (
              <button
                key={item.id}
                onClick={() => setAdminDashTab(item.id)}
                className={`admin-nav-item ${adminDashTab === item.id ? 'active' : ''} w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  adminDashTab === item.id
                    ? 'text-white'
                    : 'text-white/50 hover:bg-white/[0.06] hover:text-white/80'
                } ${collapsed ? 'justify-center' : ''}`}
              >
                <item.icon className={`w-[18px] h-[18px] shrink-0 transition-colors duration-200 ${adminDashTab === item.id ? 'text-teal-light' : ''}`} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </ScrollArea>

        <div className="p-3 border-t border-white/[0.08]">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/30 hover:bg-white/[0.06] hover:text-white/50 transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}
          >
            <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} />
            {!collapsed && <span>Toggle</span>}
          </button>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-rose-400/80 hover:bg-rose-500/10 hover:text-rose-400 mt-0.5 transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}
          >
            <LogOut className="w-[18px] h-[18px] shrink-0" />
            {!collapsed && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* ===== TABLET MENU BUTTON (hidden on lg+, visible md and below) ===== */}
      <button
        onClick={() => setTabletSheetOpen(true)}
        className="lg:hidden fixed top-[72px] left-4 z-30 w-10 h-10 rounded-xl bg-white border border-border/60 flex items-center justify-center text-charcoal-light hover:text-charcoal hover:bg-cream/80 shadow-sm transition-all duration-200"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* ===== TABLET SIDEBAR SHEET ===== */}
      <Sheet open={tabletSheetOpen} onOpenChange={setTabletSheetOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Admin Menu</SheetTitle>
            <SheetDescription>Navigasi admin panel</SheetDescription>
          </SheetHeader>
          <AdminTabletSidebarContent
            activeTab={adminDashTab}
            onTabChange={handleTabChange}
            user={user}
            onLogout={handleLogout}
            onClose={() => setTabletSheetOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* ===== MOBILE BOTTOM NAV (hidden on md+) ===== */}
      <MobileBottomNav
        items={ADMIN_BOTTOM_NAV_ITEMS}
        activeTab={adminDashTab}
        onTabChange={handleTabChange}
        theme="dark"
      />

      {/* ===== MAIN CONTENT ===== */}
      <main
        className={`flex-1 lg:ml-64 ${collapsed ? 'lg:ml-[70px]' : ''} transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] pb-20 md:pb-0`}
      >
        <div className="p-4 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
          <AnimatePresence mode="wait">
            {/* Overview */}
            {adminDashTab === 'overview' && (
              <motion.div key="overview" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Overview', icon: LayoutDashboard }]} />
                <AdminOverview />
              </motion.div>
            )}

            {/* Templates */}
            {adminDashTab === 'templates-mgmt' && (
              <motion.div key="templates-mgmt" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Kelola Templat', icon: FileText }]} />
                <AdminTemplat />
              </motion.div>
            )}

            {/* Orders */}
            {adminDashTab === 'orders-mgmt' && (
              <motion.div key="orders-mgmt" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Kelola Pesanan', icon: Package }]} />
                <AdminPesanan />
              </motion.div>
            )}

            {/* Users */}
            {adminDashTab === 'users-mgmt' && (
              <motion.div key="users-mgmt" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Users', icon: Users }]} />
                <AdminUsers />
              </motion.div>
            )}

            {/* Settings */}
            {adminDashTab === 'settings-admin' && (
              <motion.div key="settings-admin" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Pengaturan', icon: Settings }]} />
                <div className="space-y-6 max-w-2xl">
                  <h1 className="font-serif text-2xl font-bold text-charcoal">Pengaturan Sistem</h1>
                  <Card className="dash-card overflow-hidden">
                    <div className="h-1.5 bg-gradient-to-r from-charcoal via-teal to-gold" />
                    <CardContent className="p-4 sm:p-6 space-y-5">
                      <h3 className="font-semibold text-charcoal flex items-center gap-2">
                        <Settings className="w-4 h-4 text-teal" />
                        Informasi Website
                      </h3>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Nama Website</label>
                        <Input defaultValue="PENA ELIT AKADEMIKA" className="input-premium bg-cream/30" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Email Kontak</label>
                        <Input defaultValue="info@penaelit.co.id" className="input-premium bg-cream/30" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">No. WhatsApp</label>
                        <Input defaultValue="+62 812-3456-7890" className="input-premium bg-cream/30" />
                      </div>
                      <Button className="w-full sm:w-auto bg-teal hover:bg-teal-dark text-white font-semibold shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200">Simpan</Button>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}