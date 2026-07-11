'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAppStore } from '@/store/app-store';
import {
  LayoutDashboard, FileText, MessageSquare, Sparkles, Settings, LogOut,
  Package, Clock, CheckCircle, AlertCircle, Download, TrendingUp,
  BookOpen, BarChart3, User, Mail, Phone, Building2, ChevronRight, Star, ArrowUpRight
} from 'lucide-react';
import Image from 'next/image';

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'Pesanan Saya', icon: Package },
  { id: 'templates', label: 'Templat Saya', icon: FileText },
  { id: 'consultations', label: 'Konsultasi', icon: MessageSquare },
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

const MOCK_AI_HISTORY = [
  { id: 1, major: 'Manajemen', spec: 'Manajemen Keuangan', titles: 7, date: '2025-01-20' },
  { id: 2, major: 'Teknik Informatika', spec: 'Data Science', titles: 7, date: '2025-01-18' },
];

const getOrderStatusStyle = (status: string) => {
  switch (status) {
    case 'completed': return 'status-badge status-badge-completed';
    case 'in_progress': return 'status-badge status-badge-progress';
    default: return 'status-badge status-badge-pending';
  }
};

const getOrderStatusLabel = (status: string) => {
  switch (status) {
    case 'completed': return 'Selesai';
    case 'in_progress': return 'Diproses';
    default: return 'Menunggu';
  }
};

export function UserDashboard() {
  const { user, setUser, setView, userDashTab, setUserDashTab } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!user) setView('login');
  }, [user, setView]);

  if (!user) return null;

  const handleLogout = () => {
    setUser(null);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-16 min-h-screen flex bg-cream">
      {/* Sidebar */}
      <aside className={`fixed top-16 left-0 bottom-0 bg-white border-r border-border/60 z-40 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hidden lg:flex flex-col ${collapsed ? 'w-[70px]' : 'w-64'}`}>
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

      {/* Mobile tabs */}
      <div className="lg:hidden fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-border z-40 overflow-x-auto">
        <div className="flex min-w-max px-2 py-1.5 gap-1">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setUserDashTab(item.id)}
              className={`mobile-tab ${userDashTab === item.id ? 'active' : ''} flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap text-muted-foreground`}
            >
              <item.icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className={`flex-1 lg:ml-64 ${collapsed ? 'lg:ml-[70px]' : ''} transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] pt-14 lg:pt-0`}>
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Overview */}
          {userDashTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-2xl font-bold text-charcoal">
                  Selamat Datang, <span className="text-gold-gradient">{user.name?.split(' ')[0]}</span>! ✨
                </h1>
                <p className="text-sm text-muted-foreground mt-1">Kelola pesanan dan konsultasi akademik Anda.</p>
              </div>

              {!user.isOnboarded && (
                <Card className="bg-gradient-to-r from-teal to-teal-dark text-white border-0 shadow-lg shadow-teal/20">
                  <CardContent className="p-6 flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h3 className="font-bold mb-1">Lengkapi Profil Anda</h3>
                      <p className="text-sm text-white/80">Lengkapi profil untuk pengalaman yang lebih personal</p>
                    </div>
                    <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-colors" onClick={() => setUserDashTab('settings')}>
                      Lengkapi Sekarang
                    </Button>
                  </CardContent>
                </Card>
              )}

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
                {[
                  { label: 'Total Pesanan', value: '3', icon: Package, bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: '+2' },
                  { label: 'Konsultasi Aktif', value: '1', icon: MessageSquare, bg: 'bg-gradient-to-br from-gold/15 to-gold/5', trend: '1 terjadwal' },
                  { label: 'AI Generate', value: '12', icon: Sparkles, bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: '+5 minggu ini' },
                  { label: 'Skor Kepuasan', value: '4.8', icon: Star, bg: 'bg-gradient-to-br from-gold/15 to-gold/5', trend: 'Sempurna' },
                ].map((stat) => (
                  <Card key={stat.label} className="dash-card stat-card-shimmer group">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className={`admin-stat-icon w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center shrink-0`}>
                        <stat.icon className="w-5 h-5 text-teal" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-2xl font-bold text-charcoal">{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                      </div>
                      <div className="flex items-center gap-0.5 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-medium">{stat.trend}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recent Orders */}
              <Card className="dash-card">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <Package className="w-4 h-4 text-teal" />
                      Pesanan Terbaru
                    </CardTitle>
                    <Button variant="ghost" size="sm" className="text-teal text-xs hover:bg-teal/5" onClick={() => setUserDashTab('orders')}>Lihat Semua</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {MOCK_ORDERS.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-cream/60 transition-colors duration-200 group">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0 group-hover:from-teal/15 group-hover:to-teal/8 transition-colors duration-200">
                            <FileText className="w-5 h-5 text-teal" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-charcoal truncate">{order.template}</p>
                            <p className="text-xs text-muted-foreground">{order.id} · {order.date}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          <p className="text-sm font-semibold text-charcoal">Rp{(order.amount / 1000).toFixed(0)}k</p>
                          <span className={`inline-block mt-0.5 text-[10px] ${getOrderStatusStyle(order.status)}`}>
                            {getOrderStatusLabel(order.status)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Orders */}
          {userDashTab === 'orders' && (
            <div className="space-y-6">
              <h1 className="font-serif text-2xl font-bold text-charcoal">Pesanan Saya</h1>
              <Card className="dash-card overflow-hidden">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border bg-cream/40">
                          <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">ID</th>
                          <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Item</th>
                          <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Tanggal</th>
                          <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Jumlah</th>
                          <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MOCK_ORDERS.map((o) => (
                          <tr key={o.id} className="dash-table-row border-b border-border/40">
                            <td className="p-4 text-sm font-mono text-teal">{o.id}</td>
                            <td className="p-4 text-sm text-charcoal">{o.template}</td>
                            <td className="p-4 text-sm text-muted-foreground">{o.date}</td>
                            <td className="p-4 text-sm font-semibold text-charcoal">Rp{(o.amount / 1000).toFixed(0)}k</td>
                            <td className="p-4">
                              <span className={getOrderStatusStyle(o.status)}>
                                {getOrderStatusLabel(o.status)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Templates */}
          {userDashTab === 'templates' && (
            <div className="space-y-6">
              <h1 className="font-serif text-2xl font-bold text-charcoal">Templat Saya</h1>
              <p className="text-sm text-muted-foreground">Templat yang telah Anda beli akan muncul di sini.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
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
          )}

          {/* Consultations */}
          {userDashTab === 'consultations' && (
            <div className="space-y-6">
              <h1 className="font-serif text-2xl font-bold text-charcoal">Konsultasi Saya</h1>
              <div className="space-y-4 stagger-children">
                {MOCK_CONSULTATIONS.map((c) => (
                  <Card key={c.id} className="consult-card">
                    <CardContent className="p-5 flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/15 to-gold/5 flex items-center justify-center shrink-0 group-hover:from-gold/25 group-hover:to-gold/10 transition-colors duration-300">
                          <MessageSquare className="w-6 h-6 text-gold-dark" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-charcoal">{c.type}</p>
                          <p className="text-xs text-muted-foreground">Konsultan: {c.consultant}</p>
                          <p className="text-xs text-muted-foreground">{c.date}</p>
                        </div>
                      </div>
                      <span className={`status-badge ${c.status === 'completed' ? 'status-badge-completed' : 'status-badge-progress'}`}>
                        {c.status === 'completed' ? 'Selesai' : 'Terjadwal'}
                      </span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* AI History */}
          {userDashTab === 'ai-history' && (
            <div className="space-y-6">
              <h1 className="font-serif text-2xl font-bold text-charcoal">Riwayat Generate AI</h1>
              <div className="space-y-4 stagger-children">
                {MOCK_AI_HISTORY.map((h) => (
                  <Card key={h.id} className="ai-history-card">
                    <CardContent className="p-5 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal/12 to-teal/5 flex items-center justify-center shrink-0">
                          <Sparkles className="w-5 h-5 text-teal" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-charcoal">{h.major} - {h.spec}</p>
                          <p className="text-xs text-muted-foreground">{h.titles} judul · {h.date}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="text-teal border-teal/30 hover:bg-teal/5 hover:border-teal/50 transition-colors">
                        Lihat Hasil
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Settings */}
          {userDashTab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <h1 className="font-serif text-2xl font-bold text-charcoal">Pengaturan Profil</h1>
              <Card className="dash-card overflow-hidden">
                <div className="h-1.5 bg-gradient-to-r from-teal via-teal-light to-gold" />
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="avatar-gradient-ring">
                      <Avatar className="w-16 h-16 border-0">
                        <AvatarFallback className="bg-cream text-teal-dark text-xl font-bold">
                          {user.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <div>
                      <h3 className="font-semibold text-charcoal">{user.name}</h3>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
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
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">No. WhatsApp</Label>
                      <Input placeholder="+62 xxx" className="input-premium bg-cream/30" />
                    </div>
                  </div>
                  <Button className="bg-teal hover:bg-teal-dark text-white font-semibold shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200">Simpan Perubahan</Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}