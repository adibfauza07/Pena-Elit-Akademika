'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, ShoppingCart, Users, MessageSquare, TrendingUp, DollarSign, ArrowUpRight, Clock, Package } from 'lucide-react';

const STATS = [
  { label: 'Total Templat', value: '24', icon: FileText, bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: '+3', up: true },
  { label: 'Total Pesanan', value: '156', icon: ShoppingCart, bg: 'bg-gradient-to-br from-gold/15 to-gold/5', trend: '+12', up: true },
  { label: 'Total User', value: '523', icon: Users, bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: '+28', up: true },
  { label: 'Konsultasi Aktif', value: '18', icon: MessageSquare, bg: 'bg-gradient-to-br from-gold/15 to-gold/5', trend: '+5', up: true },
  { label: 'Pendapatan Bulan Ini', value: 'Rp 45.2jt', icon: DollarSign, bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: '+12.5%', up: true },
  { label: 'Pertumbuhan', value: '+12.5%', icon: TrendingUp, bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: 'vs bln lalu', up: true },
];

const RECENT_ORDERS = [
  { id: 'ORD-156', user: 'Anisa Rahma', item: 'Templat Skripsi Manajemen', amount: 'Rp 149.000', status: 'Selesai' },
  { id: 'ORD-155', user: 'Budi Santoso', item: 'Paket Skripsi Lengkap', amount: 'Rp 4.500.000', status: 'Proses' },
  { id: 'ORD-154', user: 'Cindy Wijaya', item: 'Konsultasi Proposal', amount: 'Rp 1.500.000', status: 'Proses' },
  { id: 'ORD-153', user: 'Dimas Pratama', item: 'Proofreading Bab 4-5', amount: 'Rp 500.000', status: 'Menunggu' },
];

const getOrderStatusStyle = (status: string) => {
  switch (status) {
    case 'Selesai': return 'status-badge status-badge-completed';
    case 'Proses': return 'status-badge status-badge-progress';
    default: return 'status-badge status-badge-pending';
  }
};

export function AdminOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Ringkasan bisnis Pena Elit Akademika</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
        {STATS.map((s) => (
          <Card key={s.label} className="dash-card stat-card-shimmer group">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`admin-stat-icon w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center`}>
                  <s.icon className="w-5 h-5 text-teal" />
                </div>
                {s.up && (
                  <div className="flex items-center gap-0.5 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-medium">{s.trend}</span>
                  </div>
                )}
              </div>
              <p className="font-serif text-2xl font-bold text-charcoal">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card className="dash-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal" />
            Pesanan Terbaru
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-1">
            {RECENT_ORDERS.map((o) => (
              <div key={o.id} className="flex items-center justify-between py-3 px-2 -mx-2 rounded-lg border-b border-border/40 last:border-0 hover:bg-cream/60 transition-colors duration-200 group">
                <div className="min-w-0 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cream flex items-center justify-center shrink-0 group-hover:bg-teal/10 transition-colors duration-200">
                    <Package className="w-4 h-4 text-muted-foreground group-hover:text-teal transition-colors duration-200" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-charcoal truncate">{o.item}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{o.id} · {o.user}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <p className="text-sm font-semibold text-charcoal">{o.amount}</p>
                  <span className={`inline-block mt-0.5 text-[10px] ${getOrderStatusStyle(o.status)}`}>
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}