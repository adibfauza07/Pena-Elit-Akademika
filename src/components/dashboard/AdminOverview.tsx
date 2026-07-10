'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, ShoppingCart, Users, MessageSquare, TrendingUp, DollarSign } from 'lucide-react';

const STATS = [
  { label: 'Total Templat', value: '24', icon: FileText, color: 'text-teal', bg: 'bg-teal-50' },
  { label: 'Total Pesanan', value: '156', icon: ShoppingCart, color: 'text-gold-dark', bg: 'bg-gold/10' },
  { label: 'Total User', value: '523', icon: Users, color: 'text-teal', bg: 'bg-teal-50' },
  { label: 'Konsultasi Aktif', value: '18', icon: MessageSquare, color: 'text-teal', bg: 'bg-teal-50' },
  { label: 'Pendapatan Bulan Ini', value: 'Rp 45.2jt', icon: DollarSign, color: 'text-teal', bg: 'bg-teal-50' },
  { label: 'Pertumbuhan', value: '+12.5%', icon: TrendingUp, color: 'text-teal', bg: 'bg-teal-50' },
];

const RECENT_ORDERS = [
  { id: 'ORD-156', user: 'Anisa Rahma', item: 'Templat Skripsi Manajemen', amount: 'Rp 149.000', status: 'Selesai' },
  { id: 'ORD-155', user: 'Budi Santoso', item: 'Paket Skripsi Lengkap', amount: 'Rp 4.500.000', status: 'Proses' },
  { id: 'ORD-154', user: 'Cindy Wijaya', item: 'Konsultasi Proposal', amount: 'Rp 1.500.000', status: 'Proses' },
  { id: 'ORD-153', user: 'Dimas Pratama', item: 'Proofreading Bab 4-5', amount: 'Rp 500.000', status: 'Menunggu' },
];

export function AdminOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Ringkasan bisnis Pena Elit Akademika</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {STATS.map((s) => (
          <Card key={s.label} className="card-premium">
            <CardContent className="p-4 sm:p-5">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <p className="font-serif text-2xl font-bold text-charcoal">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Pesanan Terbaru</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-3">
            {RECENT_ORDERS.map((o) => (
              <div key={o.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-charcoal truncate">{o.item}</p>
                  <p className="text-xs text-muted-foreground">{o.id} · {o.user}</p>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <p className="text-sm font-semibold text-charcoal">{o.amount}</p>
                  <p className="text-xs text-muted-foreground">{o.status}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}