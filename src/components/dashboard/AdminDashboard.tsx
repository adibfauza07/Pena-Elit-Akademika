'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { useAppStore } from '@/store/app-store';
import {
  LayoutDashboard, FileText, Package, Users, Settings, LogOut,
  ChevronRight, TrendingUp, DollarSign, Eye, Star, BarChart3, UserPlus, ArrowUpRight
} from 'lucide-react';

const ADMIN_SIDEBAR = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'templates-mgmt', label: 'Kelola Templat', icon: FileText },
  { id: 'orders-mgmt', label: 'Kelola Pesanan', icon: Package },
  { id: 'users-mgmt', label: 'Users', icon: Users },
  { id: 'settings-admin', label: 'Pengaturan', icon: Settings },
];

const STATS_ADMIN = [
  { label: 'Total Pendapatan', value: 'Rp 45.2 Jt', change: '+12%', up: true, icon: DollarSign, bg: 'bg-gradient-to-br from-teal/15 to-teal/5' },
  { label: 'Total Pesanan', value: '324', change: '+8%', up: true, icon: Package, bg: 'bg-gradient-to-br from-gold/15 to-gold/5' },
  { label: 'Total User', value: '542', change: '+15%', up: true, icon: Users, bg: 'bg-gradient-to-br from-teal/15 to-teal/5' },
  { label: 'Rating Rata-rata', value: '4.87', change: '+0.2', up: true, icon: Star, bg: 'bg-gradient-to-br from-gold/15 to-gold/5' },
];

const RECENT_USERS = [
  { name: 'Anisa Rahma', email: 'anisa@ui.ac.id', university: 'UI', date: '2025-01-20', orders: 2 },
  { name: 'Budi Santoso', email: 'budi@itb.ac.id', university: 'ITB', date: '2025-01-19', orders: 1 },
  { name: 'Cindy Wijaya', email: 'cindy@ugm.ac.id', university: 'UGM', date: '2025-01-18', orders: 3 },
  { name: 'Dimas Pratama', email: 'dimas@unair.ac.id', university: 'UNAIR', date: '2025-01-17', orders: 1 },
  { name: 'Eva Melinda', email: 'eva@ub.ac.id', university: 'UB', date: '2025-01-16', orders: 2 },
];

const RECENT_ORDERS = [
  { id: 'ORD-101', user: 'Anisa Rahma', item: 'Templat Skripsi Manajemen - UI', amount: 149000, status: 'completed', date: '2025-01-20' },
  { id: 'ORD-102', user: 'Budi Santoso', item: 'Paket Skripsi Lengkap', amount: 4500000, status: 'in_progress', date: '2025-01-19' },
  { id: 'ORD-103', user: 'Cindy Wijaya', item: 'Konsultasi Analisis Data', amount: 1000000, status: 'scheduled', date: '2025-01-18' },
  { id: 'ORD-104', user: 'Dimas Pratama', item: 'Templat Skripsi TI - ITB', amount: 179000, status: 'pending', date: '2025-01-17' },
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
    case 'scheduled': return 'Terjadwal';
    default: return 'Menunggu';
  }
};

export function AdminDashboard() {
  const { user, setUser, setView, adminDashTab, setAdminDashTab } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!user) setView('login');
  }, [user, setView]);

  if (!user) return null;

  const handleLogout = () => { setUser(null); setView('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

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
          {adminDashTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-2xl font-bold text-charcoal">Dashboard Admin</h1>
                <p className="text-sm text-muted-foreground mt-1">Kelola seluruh operasional Pena Elit Akademika.</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
                {STATS_ADMIN.map((stat) => (
                  <Card key={stat.label} className="dash-card stat-card-shimmer group">
                    <CardContent className="p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`admin-stat-icon w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center`}>
                          <stat.icon className="w-5 h-5 text-teal" />
                        </div>
                        <div className={`flex items-center gap-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-full ${stat.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                          <ArrowUpRight className="w-3 h-3" />
                          {stat.change}
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-charcoal">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <Card className="dash-card">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Package className="w-4 h-4 text-teal" />
                        Pesanan Terbaru
                      </CardTitle>
                      <Button variant="ghost" size="sm" className="text-teal text-xs hover:bg-teal/5" onClick={() => setAdminDashTab('orders-mgmt')}>Lihat Semua</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      {RECENT_ORDERS.map((o) => (
                        <div key={o.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-cream/60 transition-colors duration-200 group">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-charcoal truncate">{o.item}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{o.user} · {o.date}</p>
                          </div>
                          <div className="text-right shrink-0 ml-3">
                            <p className="text-sm font-semibold text-charcoal">Rp{(o.amount / 1000).toFixed(0)}k</p>
                            <span className={`inline-block mt-0.5 text-[10px] ${getOrderStatusStyle(o.status)}`}>
                              {getOrderStatusLabel(o.status)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Users */}
                <Card className="dash-card">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <UserPlus className="w-4 h-4 text-gold" />
                        User Terbaru
                      </CardTitle>
                      <Button variant="ghost" size="sm" className="text-teal text-xs hover:bg-teal/5" onClick={() => setAdminDashTab('users-mgmt')}>Lihat Semua</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      {RECENT_USERS.map((u) => (
                        <div key={u.email} className="flex items-center justify-between p-3 rounded-lg hover:bg-cream/60 transition-colors duration-200">
                          <div className="flex items-center gap-3">
                            <div className="avatar-gradient-ring">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-cream text-teal-dark text-xs font-semibold">{u.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-charcoal">{u.name}</p>
                              <p className="text-xs text-muted-foreground">{u.university} · {u.orders} pesanan</p>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">{u.date}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {adminDashTab === 'templates-mgmt' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-serif text-2xl font-bold text-charcoal">Kelola Templat</h1>
                <Button className="bg-teal hover:bg-teal-dark text-white shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200"><FileText className="w-4 h-4 mr-2" />Tambah Templat</Button>
              </div>
              <Card className="dash-card overflow-hidden">
                <CardContent className="p-0 overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-cream/40 hover:bg-cream/40">
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Judul</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Jurusan</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Harga</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Downloads</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Status</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { title: 'Templat Skripsi Manajemen - UI', major: 'Manajemen', price: '149k', downloads: 234, active: true },
                        { title: 'Templat Skripsi TI - ITB', major: 'Teknik Informatika', price: '179k', downloads: 312, active: true },
                        { title: 'Templat Skripsi Hukum - UGM', major: 'Hukum', price: '149k', downloads: 189, active: true },
                        { title: 'Templat Tesis SDM - UI', major: 'Manajemen', price: '249k', downloads: 98, active: false },
                      ].map((t, i) => (
                        <tr key={i} className="dash-table-row border-b border-border/40">
                          <td className="p-4 text-sm font-medium text-charcoal">{t.title}</td>
                          <td className="p-4"><span className="text-xs text-muted-foreground bg-cream/60 px-2 py-0.5 rounded-md">{t.major}</span></td>
                          <td className="p-4 text-sm font-semibold text-charcoal">Rp {t.price}</td>
                          <td className="p-4 text-sm text-muted-foreground">{t.downloads}</td>
                          <td className="p-4">
                            <span className={`status-badge ${t.active ? 'status-badge-completed' : 'status-badge-pending'}`}>
                              {t.active ? 'Aktif' : 'Nonaktif'}
                            </span>
                          </td>
                          <td className="p-4">
                            <Button variant="ghost" size="sm" className="text-teal text-xs hover:bg-teal/5 transition-colors">Edit</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          )}

          {adminDashTab === 'orders-mgmt' && (
            <div className="space-y-6">
              <h1 className="font-serif text-2xl font-bold text-charcoal">Kelola Pesanan</h1>
              <Card className="dash-card overflow-hidden">
                <CardContent className="p-0 overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-cream/40 hover:bg-cream/40">
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">ID</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">User</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Item</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Jumlah</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Status</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_ORDERS.map((o) => (
                        <tr key={o.id} className="dash-table-row border-b border-border/40">
                          <td className="p-4 text-sm font-mono text-teal">{o.id}</td>
                          <td className="p-4 text-sm text-charcoal">{o.user}</td>
                          <td className="p-4 text-sm text-charcoal-light">{o.item}</td>
                          <td className="p-4 text-sm font-semibold text-charcoal">Rp{(o.amount / 1000).toFixed(0)}k</td>
                          <td className="p-4">
                            <span className={getOrderStatusStyle(o.status)}>
                              {getOrderStatusLabel(o.status)}
                            </span>
                          </td>
                          <td className="p-4">
                            <Button variant="ghost" size="sm" className="text-teal text-xs hover:bg-teal/5 transition-colors">Detail</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          )}

          {adminDashTab === 'users-mgmt' && (
            <div className="space-y-6">
              <h1 className="font-serif text-2xl font-bold text-charcoal">Manajemen Users</h1>
              <Card className="dash-card overflow-hidden">
                <CardContent className="p-0 overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-cream/40 hover:bg-cream/40">
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">User</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Universitas</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Bergabung</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Pesanan</th>
                        <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_USERS.map((u) => (
                        <tr key={u.email} className="dash-table-row border-b border-border/40">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="avatar-gradient-ring">
                                <Avatar className="w-8 h-8">
                                  <AvatarFallback className="bg-cream text-teal-dark text-xs font-semibold">{u.name[0]}</AvatarFallback>
                                </Avatar>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-charcoal">{u.name}</p>
                                <p className="text-xs text-muted-foreground">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-sm text-charcoal-light">{u.university}</td>
                          <td className="p-4 text-sm text-muted-foreground">{u.date}</td>
                          <td className="p-4">
                            <span className="text-sm font-medium text-charcoal">{u.orders}</span>
                          </td>
                          <td className="p-4">
                            <span className="status-badge status-badge-completed">Aktif</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          )}

          {adminDashTab === 'settings-admin' && (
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
          )}
        </div>
      </main>
    </div>
  );
}