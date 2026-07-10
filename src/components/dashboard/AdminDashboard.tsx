'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { useAppStore } from '@/store/app-store';
import {
  LayoutDashboard, FileText, Package, Users, Settings, LogOut,
  ChevronRight, TrendingUp, DollarSign, Eye, Star, BarChart3, UserPlus
} from 'lucide-react';

const ADMIN_SIDEBAR = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'templates-mgmt', label: 'Kelola Templat', icon: FileText },
  { id: 'orders-mgmt', label: 'Kelola Pesanan', icon: Package },
  { id: 'users-mgmt', label: 'Users', icon: Users },
  { id: 'settings-admin', label: 'Pengaturan', icon: Settings },
];

const STATS_ADMIN = [
  { label: 'Total Pendapatan', value: 'Rp 45.2 Jt', change: '+12%', icon: DollarSign, color: 'text-teal', bg: 'bg-teal/10' },
  { label: 'Total Pesanan', value: '324', change: '+8%', icon: Package, color: 'text-gold', bg: 'bg-gold/10' },
  { label: 'Total User', value: '542', change: '+15%', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50' },
  { label: 'Rating Rata-rata', value: '4.87', change: '+0.2', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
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

export function AdminDashboard() {
  const { user, setUser, setView, adminDashTab, setAdminDashTab } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) { setView('login'); return null; }

  const handleLogout = () => { setUser(null); setView('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div className="pt-16 min-h-screen flex bg-cream">
      <aside className={`fixed top-16 left-0 bottom-0 bg-charcoal text-white z-40 transition-all duration-300 hidden lg:flex flex-col ${collapsed ? 'w-[70px]' : 'w-64'}`}>
        <div className={`p-4 border-b border-white/10 ${collapsed ? 'text-center' : ''}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-teal/20 flex items-center justify-center shrink-0 text-teal font-bold text-sm">AD</div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{user.name}</p>
                <p className="text-[10px] text-white/50 uppercase tracking-wider">Administrator</p>
              </div>
            )}
          </div>
        </div>

        <ScrollArea className="flex-1 py-3">
          <nav className="space-y-1 px-3">
            {ADMIN_SIDEBAR.map((item) => (
              <button
                key={item.id}
                onClick={() => setAdminDashTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  adminDashTab === item.id ? 'bg-teal text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
                } ${collapsed ? 'justify-center' : ''}`}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </ScrollArea>

        <div className="p-3 border-t border-white/10">
          <button onClick={() => setCollapsed(!collapsed)} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/50 hover:bg-white/10 ${collapsed ? 'justify-center' : ''}`}>
            <ChevronRight className={`w-4 h-4 transition-transform ${collapsed ? '' : 'rotate-180'}`} />
            {!collapsed && <span>Toggle</span>}
          </button>
          <button onClick={handleLogout} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-rose-400 hover:bg-rose-500/10 mt-1 ${collapsed ? 'justify-center' : ''}`}>
            <LogOut className="w-5 h-5 shrink-0" />
            {!collapsed && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Mobile */}
      <div className="lg:hidden fixed top-16 left-0 right-0 bg-white border-b border-border z-40 overflow-x-auto">
        <div className="flex min-w-max px-2 py-1">
          {ADMIN_SIDEBAR.map((item) => (
            <button key={item.id} onClick={() => setAdminDashTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap ${adminDashTab === item.id ? 'bg-teal/10 text-teal' : 'text-muted-foreground'}`}>
              <item.icon className="w-3.5 h-3.5" />{item.label}
            </button>
          ))}
        </div>
      </div>

      <main className={`flex-1 lg:ml-64 ${collapsed ? 'lg:ml-[70px]' : ''} transition-all duration-300 pt-14 lg:pt-0`}>
        <div className="p-4 sm:p-6 lg:p-8">
          {adminDashTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-2xl font-bold text-charcoal">Dashboard Admin</h1>
                <p className="text-sm text-muted-foreground mt-1">Kelola seluruh operasional Pena Elit Akademika.</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {STATS_ADMIN.map((stat) => (
                  <Card key={stat.label}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                          <stat.icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                        <Badge variant="secondary" className="text-emerald-600 bg-emerald-50 text-[10px]">{stat.change}</Badge>
                      </div>
                      <p className="text-2xl font-bold text-charcoal">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Pesanan Terbaru</CardTitle>
                      <Button variant="ghost" size="sm" className="text-teal text-xs" onClick={() => setAdminDashTab('orders-mgmt')}>Lihat Semua</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {RECENT_ORDERS.map((o) => (
                        <div key={o.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-cream/50 transition-colors">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-charcoal truncate">{o.item}</p>
                            <p className="text-xs text-muted-foreground">{o.user} &middot; {o.date}</p>
                          </div>
                          <div className="text-right shrink-0 ml-3">
                            <p className="text-sm font-semibold">Rp{(o.amount / 1000).toFixed(0)}k</p>
                            <Badge variant={o.status === 'completed' ? 'default' : 'secondary'} className="text-[10px]">
                              {o.status === 'completed' ? 'Selesai' : o.status === 'in_progress' ? 'Diproses' : o.status === 'scheduled' ? 'Terjadwal' : 'Menunggu'}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Users */}
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">User Terbaru</CardTitle>
                      <Button variant="ghost" size="sm" className="text-teal text-xs" onClick={() => setAdminDashTab('users-mgmt')}>Lihat Semua</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {RECENT_USERS.map((u) => (
                        <div key={u.email} className="flex items-center justify-between p-3 rounded-lg hover:bg-cream/50 transition-colors">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-teal/10 text-teal text-xs">{u.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium text-charcoal">{u.name}</p>
                              <p className="text-xs text-muted-foreground">{u.university} &middot; {u.orders} pesanan</p>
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
                <Button className="bg-teal hover:bg-teal-dark text-white"><FileText className="w-4 h-4 mr-2" />Tambah Templat</Button>
              </div>
              <Card>
                <CardContent className="p-0 overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-cream/50">
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Judul</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Jurusan</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Harga</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Downloads</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Status</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { title: 'Templat Skripsi Manajemen - UI', major: 'Manajemen', price: '149k', downloads: 234, active: true },
                        { title: 'Templat Skripsi TI - ITB', major: 'Teknik Informatika', price: '179k', downloads: 312, active: true },
                        { title: 'Templat Skripsi Hukum - UGM', major: 'Hukum', price: '149k', downloads: 189, active: true },
                        { title: 'Templat Tesis SDM - UI', major: 'Manajemen', price: '249k', downloads: 98, active: false },
                      ].map((t, i) => (
                        <tr key={i} className="border-b border-border/50 hover:bg-cream/30">
                          <td className="p-4 text-sm font-medium">{t.title}</td>
                          <td className="p-4 text-sm text-muted-foreground">{t.major}</td>
                          <td className="p-4 text-sm font-semibold">Rp {t.price}</td>
                          <td className="p-4 text-sm">{t.downloads}</td>
                          <td className="p-4"><Badge variant={t.active ? 'default' : 'outline'}>{t.active ? 'Aktif' : 'Nonaktif'}</Badge></td>
                          <td className="p-4"><Button variant="ghost" size="sm">Edit</Button></td>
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
              <Card>
                <CardContent className="p-0 overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-cream/50">
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">ID</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">User</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Item</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Jumlah</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Status</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_ORDERS.map((o) => (
                        <tr key={o.id} className="border-b border-border/50 hover:bg-cream/30">
                          <td className="p-4 text-sm font-mono text-teal">{o.id}</td>
                          <td className="p-4 text-sm">{o.user}</td>
                          <td className="p-4 text-sm">{o.item}</td>
                          <td className="p-4 text-sm font-semibold">Rp{(o.amount / 1000).toFixed(0)}k</td>
                          <td className="p-4"><Badge variant={o.status === 'completed' ? 'default' : 'secondary'}>{o.status}</Badge></td>
                          <td className="p-4"><Button variant="ghost" size="sm">Detail</Button></td>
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
              <Card>
                <CardContent className="p-0 overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-cream/50">
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">User</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Universitas</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Bergabung</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Pesanan</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_USERS.map((u) => (
                        <tr key={u.email} className="border-b border-border/50 hover:bg-cream/30">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8"><AvatarFallback className="bg-teal/10 text-teal text-xs">{u.name[0]}</AvatarFallback></Avatar>
                              <div>
                                <p className="text-sm font-medium">{u.name}</p>
                                <p className="text-xs text-muted-foreground">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-sm">{u.university}</td>
                          <td className="p-4 text-sm text-muted-foreground">{u.date}</td>
                          <td className="p-4 text-sm">{u.orders}</td>
                          <td className="p-4"><Badge variant="default">Aktif</Badge></td>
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
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Informasi Website</h3>
                  <div><label className="text-sm text-muted-foreground">Nama Website</label><Input defaultValue="PENA ELIT AKADEMIKA" className="mt-1" /></div>
                  <div><label className="text-sm text-muted-foreground">Email Kontak</label><Input defaultValue="info@penaelit.co.id" className="mt-1" /></div>
                  <div><label className="text-sm text-muted-foreground">No. WhatsApp</label><Input defaultValue="+62 812-3456-7890" className="mt-1" /></div>
                  <Button className="bg-teal hover:bg-teal-dark text-white">Simpan</Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}