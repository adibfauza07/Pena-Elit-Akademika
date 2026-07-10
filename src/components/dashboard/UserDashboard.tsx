'use client';

import { useState } from 'react';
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
  BookOpen, BarChart3, User, Mail, Phone, Building2, ChevronRight, Star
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

export function UserDashboard() {
  const { user, setUser, setView, userDashTab, setUserDashTab } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) {
    setView('login');
    return null;
  }

  const handleLogout = () => {
    setUser(null);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-16 min-h-screen flex bg-cream">
      {/* Sidebar */}
      <aside className={`fixed top-16 left-0 bottom-0 bg-white border-r border-border z-40 transition-all duration-300 hidden lg:flex flex-col ${collapsed ? 'w-[70px]' : 'w-64'}`}>
        {/* User info */}
        <div className={`p-4 border-b border-border ${collapsed ? 'text-center' : ''}`}>
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10 border-2 border-teal/20 shrink-0">
              <AvatarFallback className="bg-teal/10 text-teal font-semibold">
                {user.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
              </AvatarFallback>
            </Avatar>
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
          <nav className="space-y-1 px-3">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setUserDashTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  userDashTab === item.id
                    ? 'bg-teal/10 text-teal'
                    : 'text-charcoal-light hover:bg-cream hover:text-charcoal'
                } ${collapsed ? 'justify-center' : ''}`}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </ScrollArea>

        {/* Bottom */}
        <div className="p-3 border-t border-border">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-cream transition-all ${collapsed ? 'justify-center' : ''}`}
          >
            <ChevronRight className={`w-4 h-4 transition-transform ${collapsed ? '' : 'rotate-180'}`} />
            {!collapsed && <span>Tutup Sidebar</span>}
          </button>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-rose-500 hover:bg-rose-50 transition-all mt-1 ${collapsed ? 'justify-center' : ''}`}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {!collapsed && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Mobile tabs */}
      <div className="lg:hidden fixed top-16 left-0 right-0 bg-white border-b border-border z-40 overflow-x-auto">
        <div className="flex min-w-max px-2 py-1">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setUserDashTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap ${
                userDashTab === item.id ? 'bg-teal/10 text-teal' : 'text-muted-foreground'
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className={`flex-1 lg:ml-64 ${collapsed ? 'lg:ml-[70px]' : ''} transition-all duration-300 pt-14 lg:pt-0`}>
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Overview */}
          {userDashTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-2xl font-bold text-charcoal">
                  Selamat Datang, {user.name?.split(' ')[0]}! 👋
                </h1>
                <p className="text-sm text-muted-foreground mt-1">Kelola pesanan dan konsultasi akademik Anda.</p>
              </div>

              {!user.isOnboarded && (
                <Card className="bg-gradient-to-r from-teal to-teal-dark text-white border-0">
                  <CardContent className="p-6 flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h3 className="font-bold mb-1">Lengkapi Profil Anda</h3>
                      <p className="text-sm text-white/80">Lengkapi profil untuk pengalaman yang lebih personal</p>
                    </div>
                    <Button variant="outline" className="border-white text-white hover:bg-white/10" onClick={() => setUserDashTab('settings')}>
                      Lengkapi Sekarang
                    </Button>
                  </CardContent>
                </Card>
              )}

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Pesanan', value: '3', icon: Package, color: 'text-teal', bg: 'bg-teal/10' },
                  { label: 'Konsultasi Aktif', value: '1', icon: MessageSquare, color: 'text-gold', bg: 'bg-gold/10' },
                  { label: 'AI Generate', value: '12', icon: Sparkles, color: 'text-purple-500', bg: 'bg-purple-50' },
                  { label: 'Skor Kepuasan', value: '4.8', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
                ].map((stat) => (
                  <Card key={stat.label}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-charcoal">{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recent Orders */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Pesanan Terbaru</CardTitle>
                    <Button variant="ghost" size="sm" className="text-teal text-xs" onClick={() => setUserDashTab('orders')}>Lihat Semua</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {MOCK_ORDERS.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-cream/50 hover:bg-cream transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-teal" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-charcoal">{order.template}</p>
                            <p className="text-xs text-muted-foreground">{order.id} &middot; {order.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-charcoal">Rp{(order.amount / 1000).toFixed(0)}k</p>
                          <Badge variant={
                            order.status === 'completed' ? 'default' :
                            order.status === 'in_progress' ? 'secondary' : 'outline'
                          } className="text-[10px]">
                            {order.status === 'completed' ? 'Selesai' : order.status === 'in_progress' ? 'Diproses' : 'Menunggu'}
                          </Badge>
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
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border bg-cream/50">
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">ID</th>
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">Item</th>
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">Tanggal</th>
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">Jumlah</th>
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MOCK_ORDERS.map((o) => (
                          <tr key={o.id} className="border-b border-border/50 hover:bg-cream/30 transition-colors">
                            <td className="p-4 text-sm font-mono text-teal">{o.id}</td>
                            <td className="p-4 text-sm text-charcoal">{o.template}</td>
                            <td className="p-4 text-sm text-muted-foreground">{o.date}</td>
                            <td className="p-4 text-sm font-semibold">Rp{(o.amount / 1000).toFixed(0)}k</td>
                            <td className="p-4">
                              <Badge variant={o.status === 'completed' ? 'default' : o.status === 'in_progress' ? 'secondary' : 'outline'}>
                                {o.status === 'completed' ? '✓ Selesai' : o.status === 'in_progress' ? '⟳ Diproses' : '○ Menunggu'}
                              </Badge>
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
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_ORDERS.filter(o => o.status === 'completed').map((o) => (
                  <Card key={o.id} className="card-premium">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                          <FileText className="w-6 h-6 text-teal" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-charcoal line-clamp-2">{o.template}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{o.date}</p>
                        </div>
                      </div>
                      <Button size="sm" className="w-full bg-teal hover:bg-teal-dark text-white">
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
              <div className="space-y-4">
                {MOCK_CONSULTATIONS.map((c) => (
                  <Card key={c.id} className="card-premium">
                    <CardContent className="p-5 flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                          <MessageSquare className="w-6 h-6 text-gold" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-charcoal">{c.type}</p>
                          <p className="text-xs text-muted-foreground">Konsultan: {c.consultant}</p>
                          <p className="text-xs text-muted-foreground">{c.date}</p>
                        </div>
                      </div>
                      <Badge variant={c.status === 'completed' ? 'default' : 'secondary'}>
                        {c.status === 'completed' ? '✓ Selesai' : '📅 Terjadwal'}
                      </Badge>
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
              <div className="space-y-3">
                {MOCK_AI_HISTORY.map((h) => (
                  <Card key={h.id} className="card-premium">
                    <CardContent className="p-5 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                          <Sparkles className="w-5 h-5 text-purple-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-charcoal">{h.major} - {h.spec}</p>
                          <p className="text-xs text-muted-foreground">{h.titles} judul &middot; {h.date}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="text-teal border-teal/30 hover:bg-teal/5">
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
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="w-16 h-16 border-2 border-teal/20">
                      <AvatarFallback className="bg-teal/10 text-teal text-xl font-bold">
                        {user.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-charcoal">{user.name}</h3>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><Label>Nama Lengkap</Label><Input defaultValue={user.name} className="mt-1.5" /></div>
                    <div><Label>Email</Label><Input defaultValue={user.email} className="mt-1.5" disabled /></div>
                    <div><Label>Universitas</Label><Input placeholder="Masukkan universitas" className="mt-1.5" /></div>
                    <div><Label>Jurusan</Label><Input placeholder="Masukkan jurusan" className="mt-1.5" /></div>
                    <div><Label>No. WhatsApp</Label><Input placeholder="+62 xxx" className="mt-1.5" /></div>
                  </div>
                  <Button className="bg-teal hover:bg-teal-dark text-white">Simpan Perubahan</Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}