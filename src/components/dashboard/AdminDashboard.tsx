'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { useAppStore } from '@/store/app-store';
import {
  LayoutDashboard, FileText, Package, Users, Settings, LogOut,
  ChevronRight, ShoppingCart, MessageSquare, UserPlus, Shield,
} from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminOverview } from './AdminOverview';
import { AdminTemplat } from './AdminTemplat';
import { AdminUsers } from './AdminUsers';
import { AdminPesanan } from './AdminPesanan';
import { DashboardBreadcrumb } from './DashboardBreadcrumb';

const ADMIN_SIDEBAR = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'templates-mgmt', label: 'Kelola Templat', icon: FileText },
  { id: 'orders-mgmt', label: 'Kelola Pesanan', icon: Package },
  { id: 'users-mgmt', label: 'Users', icon: Users },
  { id: 'settings-admin', label: 'Pengaturan', icon: Settings },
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

export function AdminDashboard() {
  const { user, setUser, setView, adminDashTab, setAdminDashTab } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!user) setView('login');
  }, [user, setView]);

  if (!user) return null;

  const handleLogout = () => { setUser(null); setView('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const currentTabLabel = TAB_LABELS[adminDashTab] || 'Overview';
  const currentTabItem = ADMIN_SIDEBAR.find(i => i.id === adminDashTab);

  return (
    <div className="pt-16 min-h-screen flex bg-cream">
      <aside className={`fixed top-16 left-0 bottom-0 bg-gradient-to-b from-charcoal to-charcoal-light text-white z-40 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hidden lg:flex flex-col ${collapsed ? 'w-[70px]' : 'w-64'}`}>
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
          <button onClick={() => setCollapsed(!collapsed)} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/30 hover:bg-white/[0.06] hover:text-white/50 transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}>
            <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} />
            {!collapsed && <span>Toggle</span>}
          </button>
          <button onClick={handleLogout} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-rose-400/80 hover:bg-rose-500/10 hover:text-rose-400 mt-0.5 transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}>
            <LogOut className="w-[18px] h-[18px] shrink-0" />
            {!collapsed && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Mobile */}
      <div className="lg:hidden fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-border z-40 overflow-x-auto">
        <div className="flex min-w-max px-2 py-1.5 gap-1">
          {ADMIN_SIDEBAR.map((item) => (
            <button key={item.id} onClick={() => setAdminDashTab(item.id)}
              className={`mobile-tab ${adminDashTab === item.id ? 'active' : ''} flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap text-muted-foreground`}>
              <item.icon className="w-3.5 h-3.5" />{item.label}
            </button>
          ))}
        </div>
      </div>

      <main className={`flex-1 lg:ml-64 ${collapsed ? 'lg:ml-[70px]' : ''} transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] pt-14 lg:pt-0`}>
        <div className="p-4 sm:p-6 lg:p-8">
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
                    <CardContent className="p-6 space-y-5">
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
                      <Button className="bg-teal hover:bg-teal-dark text-white font-semibold shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200">Simpan</Button>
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