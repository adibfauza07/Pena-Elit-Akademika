'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import { FileText, ShoppingCart, Users, MessageSquare, TrendingUp, DollarSign, ArrowUpRight, Clock, Package, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Stats Data
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// Revenue Chart Data
// ---------------------------------------------------------------------------

const REVENUE_DATA = [
  { month: 'Agu', value: 28.5, orders: 98 },
  { month: 'Sep', value: 32.1, orders: 112 },
  { month: 'Okt', value: 35.8, orders: 128 },
  { month: 'Nov', value: 30.2, orders: 105 },
  { month: 'Des', value: 40.1, orders: 145 },
  { month: 'Jan', value: 45.2, orders: 156 },
];

const MAX_REVENUE = Math.max(...REVENUE_DATA.map((d) => d.value));

// ---------------------------------------------------------------------------
// Revenue Bar Chart Component
// ---------------------------------------------------------------------------

function RevenueChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <Card className="dash-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-teal" />
            Pendapatan 6 Bulan Terakhir
          </CardTitle>
          <span className="text-xs text-muted-foreground bg-cream/80 px-2.5 py-1 rounded-full">
            dalam juta Rupiah
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        {/* Chart area */}
        <div className="flex items-end gap-2 sm:gap-3 h-48 sm:h-56 mb-3">
          {REVENUE_DATA.map((d, idx) => {
            const heightPercent = (d.value / MAX_REVENUE) * 100;
            const isHovered = hoveredIdx === idx;
            const isLatest = idx === REVENUE_DATA.length - 1;

            return (
              <div
                key={d.month}
                className="flex-1 flex flex-col items-center gap-1.5"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Value label */}
                <div className="h-5 flex items-center">
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.15 }}
                        className="text-xs font-bold text-charcoal whitespace-nowrap"
                      >
                        Rp {d.value}jt
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bar */}
                <div className="w-full relative flex-1 flex items-end">
                  <motion.div
                    className={cn(
                      'w-full rounded-t-lg cursor-pointer transition-all duration-200 relative overflow-hidden',
                      'bg-gradient-to-t from-teal to-teal-light',
                      isLatest && 'from-gold-dark to-gold',
                      isHovered && 'brightness-110 shadow-lg'
                    )}
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPercent}%` }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: 'easeOut' }}
                    style={{
                      minHeight: '4px',
                      boxShadow: isHovered
                        ? isLatest
                          ? '0 4px 12px rgba(212, 168, 83, 0.3)'
                          : '0 4px 12px rgba(13, 148, 136, 0.3)'
                        : undefined,
                    }}
                  >
                    {/* Shimmer effect on hover */}
                    {isHovered && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 0.3 }}
                      />
                    )}
                  </motion.div>
                </div>

                {/* Month label */}
                <span
                  className={cn(
                    'text-[10px] sm:text-[11px] transition-colors',
                    isHovered ? 'text-charcoal font-semibold' : 'text-muted-foreground',
                    isLatest && 'text-gold-dark font-semibold'
                  )}
                >
                  {d.month}
                </span>
              </div>
            );
          })}
        </div>

        {/* Summary row */}
        <div className="flex items-center justify-between pt-3 border-t border-border/40">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-[10px] text-muted-foreground">Total</p>
              <p className="text-sm font-bold text-charcoal">
                Rp {REVENUE_DATA.reduce((sum, d) => sum + d.value, 0).toFixed(1)}jt
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">Rata-rata</p>
              <p className="text-sm font-bold text-charcoal">
                Rp {(REVENUE_DATA.reduce((sum, d) => sum + d.value, 0) / REVENUE_DATA.length).toFixed(1)}jt
              </p>
            </div>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium cursor-default">
                <ArrowUpRight className="w-3.5 h-3.5" />
                +12.7%
              </div>
            </TooltipTrigger>
            <TooltipContent side="top" className="bg-charcoal text-white border-0">
              <p>Pertumbuhan vs 6 bulan lalu</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </CardContent>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function AdminOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Ringkasan bisnis Pena Elit Akademika</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4 stagger-children">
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
              <p className="text-[10px] text-muted-foreground/50 mt-1">Diperbarui 5 menit lalu</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <RevenueChart />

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
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{o.id} · {o.user}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-3 sm:ml-4">
                  <p className="text-sm font-semibold text-charcoal whitespace-nowrap">{o.amount}</p>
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