'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { useAppStore } from '@/store/app-store';
import {
  LayoutDashboard, FileText, MessageSquare, Sparkles, Settings, LogOut,
  Package, Download, User, ChevronRight, Menu,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserOverview } from './UserOverview';
import { UserPesanan } from './UserPesanan';
import { UserAIHistory } from './UserAIHistory';
import { DashboardBreadcrumb } from './DashboardBreadcrumb';
import { MobileBottomNav, type MobileBottomNavItem } from './MobileBottomNav';

// ---------------------------------------------------------------------------
// Navigation Definitions
// ---------------------------------------------------------------------------

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'Pesanan Saya', icon: Package },
  { id: 'templates', label: 'Templat Saya', icon: FileText },
  { id: 'consultations', label: 'Konsultasi', icon: MessageSquare },
  { id: 'ai-history', label: 'Riwayat AI', icon: Sparkles },
  { id: 'settings', label: 'Pengaturan', icon: Settings },
];

const BOTTOM_NAV_ITEMS: MobileBottomNavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'Pesanan', icon: Package },
  { id: 'templates', label: 'Templates', icon: FileText },
  { id: 'consultations', label: 'Konsultasi', icon: MessageSquare },
  { id: 'ai-history', label: 'AI', icon: Sparkles },
];

const MORE_ITEMS = [
  { id: 'ai-history', label: 'Riwayat AI', icon: Sparkles },
  { id: 'settings', label: 'Pengaturan', icon: Settings },
];

const MOCK_ORDERS = [
  { id: 'ORD-001', template: 'Templat Skripsi Manajemen - UI', amount: 149000, status: 'completed', date: '2024-12-15' },
  { id: 'ORD-002', template: 'Paket Konsultasi Proposal', amount: 1500000, status: 'in_progress', date: '2025-01-10' },
  { id: 'ORD-003', template: 'Templat Skripsi TI - ITB', amount: 179000, status: 'pending', date: '2025-01-20' },
];

const MOCK_CONSULTATIONS = [
  { id: 'CONS-001', type: 'Proposal Skripsi', status: 'completed', date: '2025-01-05', consultant: 'Dr. Sari Dewi' },
  { id: 'CONS-002', type: 'Analisis Data SPSS', status: 'scheduled', date: '2025-01-25', consultant: 'Prof. Ahmad Fauzi' },
];

const TAB_LABELS: Record<string, string> = {
  'overview': 'Overview',
  'orders': 'Pesanan Saya',
  'templates': 'Templat Saya',
  'consultations': 'Konsultasi',
  'ai-history': 'Riwayat AI',
  'settings': 'Pengaturan',
};

const tabTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

// ---------------------------------------------------------------------------
// Tablet Sidebar Sheet Content
// ---------------------------------------------------------------------------

function TabletSidebarContent({
  activeTab,
  onTabChange,
  user,
  onLogout,
  onClose,
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
  user: { name: string; email: string } | null;
  onLogout: () => void;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* User info */}
      <div className="p-4 border-b border-border/60">
        <div className="flex items-center gap-3">
          <div className="avatar-gradient-ring shrink-0">
            <Avatar className="w-10 h-10 border-0">
              <AvatarFallback className="bg-cream text-teal-dark font-semibold">
                {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-charcoal truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-3">
        <nav className="space-y-0.5 px-3">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { onTabChange(item.id); onClose(); }}
                className={`sidebar-nav-item ${isActive ? 'active' : ''} w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] ${
                  isActive
                    ? 'text-teal'
                    : 'text-charcoal-light hover:bg-cream/80 hover:text-charcoal'
                }`}
              >
                <item.icon className={`w-[18px] h-[18px] shrink-0 transition-colors duration-200 ${isActive ? 'text-teal' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Bottom actions */}
      <div className="p-3 border-t border-border/60">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200 min-h-[44px]"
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

export function UserDashboard() {
  const { user, setUser, setView, userDashTab, setUserDashTab } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);
  const [tabletSheetOpen, setTabletSheetOpen] = useState(false);
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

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
    setUserDashTab(tab);
  };

  return (
    <div className="pt-16 min-h-screen flex bg-cream">
      {/* ===== DESKTOP SIDEBAR (lg+) ===== */}
      <aside
        className={`fixed top-16 left-0 bottom-0 bg-white border-r border-border/60 z-40 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hidden lg:flex flex-col ${
          collapsed ? 'w-[70px]' : 'w-64'
        }`}
      >
        {/* User info */}
        <div className={`p-4 border-b border-border/60 ${collapsed ? 'text-center' : ''}`}>
          <div className="flex items-center gap-3">
            <div className="avatar-gradient-ring shrink-0">
              <Avatar className="w-10 h-10 border-0">
                <AvatarFallback className="bg-cream text-teal-dark font-semibold">
                  {user.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
                </AvatarFallback>
              </Avatar>
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-charcoal truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <ScrollArea className="flex-1 py-3">
          <nav className="space-y-0.5 px-3">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setUserDashTab(item.id)}
                className={`sidebar-nav-item ${userDashTab === item.id ? 'active' : ''} w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  userDashTab === item.id
                    ? 'text-teal'
                    : 'text-charcoal-light hover:bg-cream/80 hover:text-charcoal'
                } ${collapsed ? 'justify-center' : ''}`}
              >
                <item.icon className={`w-[18px] h-[18px] shrink-0 transition-colors duration-200 ${userDashTab === item.id ? 'text-teal' : ''}`} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </ScrollArea>

        {/* Bottom */}
        <div className="p-3 border-t border-border/60">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-cream/80 hover:text-charcoal-light transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}
          >
            <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} />
            {!collapsed && <span>Tutup Sidebar</span>}
          </button>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200 mt-0.5 ${collapsed ? 'justify-center' : ''}`}
          >
            <LogOut className="w-[18px] h-[18px] shrink-0" />
            {!collapsed && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* ===== TABLET MENU BUTTON (md to lg) ===== */}
      <button
        onClick={() => setTabletSheetOpen(true)}
        className="md:hidden lg:hidden fixed top-[72px] left-4 z-30 w-10 h-10 rounded-xl bg-white border border-border/60 flex items-center justify-center text-charcoal-light hover:text-charcoal hover:bg-cream/80 shadow-sm transition-all duration-200"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* ===== TABLET SIDEBAR SHEET (md only, hidden on lg and mobile) ===== */}
      {/* We show it on both mobile & tablet via JS control, but the button is only md: */}
      <Sheet open={tabletSheetOpen} onOpenChange={setTabletSheetOpen}>
        <SheetContent side="left" className="w-72 p-0 bg-white border-r border-border/60">
          <SheetHeader className="sr-only">
            <SheetTitle>Menu Navigasi</SheetTitle>
            <SheetDescription>Navigasi dashboard pengguna</SheetDescription>
          </SheetHeader>
          <TabletSidebarContent
            activeTab={userDashTab}
            onTabChange={handleTabChange}
            user={user}
            onLogout={handleLogout}
            onClose={() => setTabletSheetOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* ===== MOBILE "MORE" SHEET (bottom, < md) ===== */}
      <Sheet open={moreSheetOpen} onOpenChange={setMoreSheetOpen}>
        <SheetContent
          side="bottom"
          className="rounded-t-2xl bg-white border-t border-border/40 max-h-[60vh]"
        >
          <SheetHeader className="text-center pb-2">
            <SheetTitle className="text-base">Menu Lainnya</SheetTitle>
            <SheetDescription className="text-xs text-muted-foreground">
              Navigasi tambahan
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6 space-y-1">
            {/* User info card */}
            <div className="flex items-center gap-3 p-3 mb-3 rounded-xl bg-cream/60 border border-border/30">
              <Avatar className="w-10 h-10 border-0">
                <AvatarFallback className="bg-cream text-teal-dark font-semibold">
                  {user.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-charcoal truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>

            {MORE_ITEMS.map((item) => {
              const isActive = userDashTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    handleTabChange(item.id);
                    setMoreSheetOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 min-h-[44px] ${
                    isActive
                      ? 'bg-teal/5 text-teal'
                      : 'text-charcoal-light hover:bg-cream/60 hover:text-charcoal'
                  }`}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <Separator className="my-2" />

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200 min-h-[44px]"
            >
              <LogOut className="w-5 h-5 shrink-0" />
              <span>Keluar</span>
            </button>
          </div>
        </SheetContent>
      </Sheet>

      {/* ===== MOBILE BOTTOM NAV (hidden on md+) ===== */}
      <MobileBottomNav
        items={BOTTOM_NAV_ITEMS}
        activeTab={userDashTab}
        onTabChange={handleTabChange}
        onMoreClick={() => setMoreSheetOpen(true)}
        theme="light"
      />

      {/* ===== MAIN CONTENT ===== */}
      <main
        className={`flex-1 lg:ml-64 ${collapsed ? 'lg:ml-[70px]' : ''} transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] pb-20 md:pb-0`}
      >
        <div className="p-4 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
          <AnimatePresence mode="wait">
            {/* Overview */}
            {userDashTab === 'overview' && (
              <motion.div key="overview" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Overview', icon: LayoutDashboard }]} />
                <UserOverview />
              </motion.div>
            )}

            {/* Orders */}
            {userDashTab === 'orders' && (
              <motion.div key="orders" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Pesanan Saya', icon: Package }]} />
                <UserPesanan />
              </motion.div>
            )}

            {/* Templates */}
            {userDashTab === 'templates' && (
              <motion.div key="templates" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Templat Saya', icon: FileText }]} />
                <div className="space-y-6">
                  <h1 className="font-serif text-2xl font-bold text-charcoal">Templat Saya</h1>
                  <p className="text-sm text-muted-foreground">Templat yang telah Anda beli akan muncul di sini.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
                    {MOCK_ORDERS.filter(o => o.status === 'completed').map((o) => (
                      <Card key={o.id} className="dash-card group">
                        <CardContent className="p-5">
                          <div className="flex items-start gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0 group-hover:from-teal/20 group-hover:to-teal/10 transition-colors duration-300">
                              <FileText className="w-6 h-6 text-teal" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-charcoal line-clamp-2">{o.template}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">{o.date}</p>
                            </div>
                          </div>
                          <Button size="sm" className="w-full bg-teal hover:bg-teal-dark text-white shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200">
                            <Download className="w-4 h-4 mr-2" />Unduh Templat
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Consultations */}
            {userDashTab === 'consultations' && (
              <motion.div key="consultations" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Konsultasi', icon: MessageSquare }]} />
                <div className="space-y-6">
                  <h1 className="font-serif text-2xl font-bold text-charcoal">Konsultasi Saya</h1>
                  <div className="space-y-4 stagger-children">
                    {MOCK_CONSULTATIONS.map((c) => (
                      <Card key={c.id} className="consult-card">
                        <CardContent className="p-5 flex items-center justify-between flex-wrap gap-4">
                          <div className="flex items-center gap-4 min-w-0 flex-1">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/15 to-gold/5 flex items-center justify-center shrink-0">
                              <MessageSquare className="w-6 h-6 text-gold-dark" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-charcoal">{c.type}</p>
                              <p className="text-xs text-muted-foreground">Konsultan: {c.consultant}</p>
                              <p className="text-xs text-muted-foreground">{c.date}</p>
                            </div>
                          </div>
                          <span className={`status-badge shrink-0 ${c.status === 'completed' ? 'status-badge-completed' : 'status-badge-progress'}`}>
                            {c.status === 'completed' ? 'Selesai' : 'Terjadwal'}
                          </span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* AI History */}
            {userDashTab === 'ai-history' && (
              <motion.div key="ai-history" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Riwayat AI', icon: Sparkles }]} />
                <UserAIHistory />
              </motion.div>
            )}

            {/* Settings */}
            {userDashTab === 'settings' && (
              <motion.div key="settings" {...tabTransition}>
                <DashboardBreadcrumb items={[{ label: 'Pengaturan', icon: Settings }]} />
                <div className="space-y-6 max-w-2xl">
                  <h1 className="font-serif text-2xl font-bold text-charcoal">Pengaturan Profil</h1>
                  <Card className="dash-card overflow-hidden">
                    <div className="h-1.5 bg-gradient-to-r from-teal via-teal-light to-gold" />
                    <CardContent className="p-4 sm:p-6 space-y-5">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="avatar-gradient-ring">
                          <Avatar className="w-16 h-16 border-0">
                            <AvatarFallback className="bg-cream text-teal-dark text-xl font-bold">
                              {user.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-charcoal truncate">{user.name}</h3>
                          <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Nama Lengkap</Label>
                          <Input defaultValue={user.name} className="input-premium bg-cream/30" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Email</Label>
                          <Input defaultValue={user.email} className="input-premium bg-cream/30" disabled />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Universitas</Label>
                          <Input placeholder="Masukkan universitas" className="input-premium bg-cream/30" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Jurusan</Label>
                          <Input placeholder="Masukkan jurusan" className="input-premium bg-cream/30" />
                        </div>
                        <div className="space-y-2 sm:col-span-2">
                          <Label className="text-sm font-medium">No. WhatsApp</Label>
                          <Input placeholder="+62 xxx" className="input-premium bg-cream/30" />
                        </div>
                      </div>
                      <Button className="w-full sm:w-auto bg-teal hover:bg-teal-dark text-white font-semibold shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200">Simpan Perubahan</Button>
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