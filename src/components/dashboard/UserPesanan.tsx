'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  FileText,
  Download,
  CheckCircle,
  Clock,
  Circle,
  ChevronRight,
  Calendar,
  Truck,
  CreditCard,
  ClipboardList,
  PackageCheck,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ---------------------------------------------------------------------------
// Types & Data
// ---------------------------------------------------------------------------

type OrderStatus = 'Menunggu' | 'Pembayaran' | 'Proses' | 'Selesai';

interface Order {
  id: string;
  title: string;
  type: string;
  price: string;
  status: OrderStatus;
  date: string;
  estimatedDelivery?: string;
}

const MOCK_ORDERS: Order[] = [
  { id: 'ORD-001', title: 'Templat Skripsi Manajemen Keuangan', type: 'Templat', price: 'Rp 149.000', status: 'Selesai', date: '2025-01-10' },
  { id: 'ORD-002', title: 'Konsultasi Proposal Skripsi', type: 'Konsultasi', price: 'Rp 1.500.000', status: 'Proses', date: '2025-01-12', estimatedDelivery: '2025-01-25' },
  { id: 'ORD-003', title: 'Proofreading Bab 1-3', type: 'Proofreading', price: 'Rp 500.000', status: 'Selesai', date: '2024-12-28' },
  { id: 'ORD-004', title: 'Simulasi Sidang', type: 'Konsultasi', price: 'Rp 750.000', status: 'Menunggu', date: '2025-01-15', estimatedDelivery: '2025-02-01' },
  { id: 'ORD-005', title: 'Templat Tesis Psikologi Klinis', type: 'Templat', price: 'Rp 199.000', status: 'Pembayaran', date: '2025-01-14', estimatedDelivery: '2025-01-30' },
];

// ---------------------------------------------------------------------------
// Step definitions for the progress tracker
// ---------------------------------------------------------------------------

const ORDER_STEPS = [
  { key: 'Menunggu', label: 'Pesanan', icon: ClipboardList },
  { key: 'Pembayaran', label: 'Pembayaran', icon: CreditCard },
  { key: 'Proses', label: 'Proses', icon: Truck },
  { key: 'Selesai', label: 'Selesai', icon: PackageCheck },
] as const;

const STATUS_ORDER: OrderStatus[] = ['Menunggu', 'Pembayaran', 'Proses', 'Selesai'];

function getStatusIndex(status: OrderStatus): number {
  return STATUS_ORDER.indexOf(status);
}

// ---------------------------------------------------------------------------
// Progress Tracker Component
// ---------------------------------------------------------------------------

function OrderProgressTracker({ status }: { status: OrderStatus }) {
  const currentIdx = getStatusIndex(status);

  return (
    <div className="w-full">
      {/* Step indicators */}
      <div className="flex items-center justify-between relative">
        {/* Background line */}
        <div className="absolute top-5 left-5 right-5 h-0.5 bg-border/60 z-0" />
        {/* Progress line */}
        <motion.div
          className="absolute top-5 left-5 h-0.5 bg-teal z-0"
          initial={false}
          animate={{ width: `${(currentIdx / (ORDER_STEPS.length - 1)) * (100 - 10)}%` }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />

        {ORDER_STEPS.map((step, idx) => {
          const isCompleted = idx < currentIdx;
          const isCurrent = idx === currentIdx;
          const isFuture = idx > currentIdx;
          const StepIcon = step.icon;

          return (
            <div key={step.key} className="flex flex-col items-center relative z-10 flex-1">
              {/* Circle */}
              <motion.div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300',
                  isCompleted && 'bg-teal border-teal text-white',
                  isCurrent && 'border-gold bg-gold/10 text-gold',
                  isFuture && 'bg-white border-border text-muted-foreground/40'
                )}
                animate={isCurrent ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={isCurrent ? { repeat: Infinity, duration: 2, ease: 'easeInOut' } : { duration: 0.3 }}
              >
                {isCompleted ? (
                  <CheckCircle className="w-4.5 h-4.5" />
                ) : (
                  <StepIcon className="w-4 h-4" />
                )}
              </motion.div>
              {/* Label */}
              <span
                className={cn(
                  'text-[10px] sm:text-[11px] mt-2 font-medium text-center leading-tight',
                  isCompleted && 'text-teal',
                  isCurrent && 'text-gold font-semibold',
                  isFuture && 'text-muted-foreground/50'
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Status badge helpers
// ---------------------------------------------------------------------------

function getStatusStyle(status: string) {
  switch (status) {
    case 'Selesai': return 'status-badge status-badge-completed';
    case 'Proses': return 'status-badge status-badge-progress';
    case 'Pembayaran': return 'status-badge status-badge-progress';
    default: return 'status-badge status-badge-pending';
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'Selesai': return <CheckCircle className="w-3 h-3" />;
    case 'Proses': return <Clock className="w-3 h-3" />;
    case 'Pembayaran': return <CreditCard className="w-3 h-3" />;
    default: return <Circle className="w-3 h-3" />;
  }
}

// ---------------------------------------------------------------------------
// Order Detail Dialog with Timeline
// ---------------------------------------------------------------------------

function OrderDetailDialog({ order, open, onClose }: { order: Order | null; open: boolean; onClose: () => void }) {
  if (!order) return null;
  const currentIdx = getStatusIndex(order.status);
  const isInProgress = order.status === 'Proses' || order.status === 'Pembayaran' || order.status === 'Menunggu';

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md p-0 gap-0 rounded-2xl border-border/40 shadow-2xl overflow-hidden">
        <DialogHeader className="bg-gradient-to-r from-teal to-teal-dark p-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/70 text-xs font-mono">{order.id}</span>
              <span className="text-[10px] bg-white/20 backdrop-blur-sm text-white px-2 py-0.5 rounded-full">
                {order.type}
              </span>
            </div>
            <DialogTitle className="font-serif text-lg text-white leading-tight">{order.title}</DialogTitle>
            <DialogDescription className="text-white/70 text-xs mt-1">
              Dipesan pada {new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="p-5 space-y-5">
          {/* Price */}
          <div className="flex items-center justify-between p-3 bg-cream/80 rounded-xl border border-border/30">
            <span className="text-sm text-muted-foreground">Total Harga</span>
            <span className="font-serif text-lg font-bold text-charcoal">{order.price}</span>
          </div>

          {/* Estimated delivery */}
          {isInProgress && order.estimatedDelivery && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-3 bg-gold/5 rounded-xl border border-gold/20"
            >
              <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 text-gold" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Estimasi Selesai</p>
                <p className="text-sm font-semibold text-gold-dark">
                  {new Date(order.estimatedDelivery).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            </motion.div>
          )}

          {/* Progress Tracker */}
          <div>
            <h4 className="text-sm font-semibold text-charcoal mb-4">Status Pesanan</h4>
            <OrderProgressTracker status={order.status} />
          </div>

          {/* Step details */}
          <div className="space-y-3 pt-2">
            {ORDER_STEPS.map((step, idx) => {
              const isCompleted = idx < currentIdx;
              const isCurrent = idx === currentIdx;
              const isFuture = idx > currentIdx;
              const StepIcon = step.icon;

              return (
                <motion.div
                  key={step.key}
                  initial={false}
                  animate={{ opacity: isFuture ? 0.4 : 1 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className={cn(
                      'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                      isCompleted && 'bg-teal/10 text-teal',
                      isCurrent && 'bg-gold/10 text-gold',
                      isFuture && 'bg-cream text-muted-foreground/40'
                    )}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-3.5 h-3.5" />
                    ) : (
                      <StepIcon className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      'text-sm font-medium',
                      isCompleted && 'text-charcoal',
                      isCurrent && 'text-gold-dark',
                      isFuture && 'text-muted-foreground'
                    )}>
                      {step.label}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {isCompleted && 'Telah selesai'}
                      {isCurrent && 'Sedang berlangsung…'}
                      {isFuture && 'Menunggu tahap sebelumnya'}
                    </p>
                  </div>
                  {isCurrent && (
                    <div className="w-2 h-2 rounded-full bg-gold animate-pulse shrink-0" />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Action */}
          {order.status === 'Selesai' && (
            <Button className="w-full bg-teal-gradient hover:opacity-90 text-white py-5 rounded-xl shadow-lg shadow-teal/20">
              <Download className="w-4 h-4 mr-2" />Unduh File
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function UserPesanan() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Pesanan Saya</h1>
        <p className="text-sm text-muted-foreground mt-1">Riwayat semua pesanan Anda</p>
      </div>

      <Card className="dash-card overflow-hidden">
        <CardContent className="p-0">
          {/* Mobile cards */}
          <div className="sm:hidden p-4 space-y-3">
            {MOCK_ORDERS.map((o) => {
              const isTracking = o.status !== 'Selesai';
              return (
                <motion.div
                  key={o.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl border border-border/60 bg-white hover:border-teal/20 hover:shadow-md transition-all duration-300 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0 mt-0.5">
                        <FileText className="w-4 h-4 text-teal" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-charcoal">{o.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{o.id} · {o.date}</p>
                      </div>
                    </div>
                    <span className={getStatusStyle(o.status)}>
                      {o.status}
                    </span>
                  </div>

                  {/* Mini progress bar for non-completed orders */}
                  {isTracking && (
                    <div className="pl-12">
                      <div className="flex items-center gap-1">
                        {ORDER_STEPS.map((step, idx) => {
                          const stepIdx = getStatusIndex(o.status);
                          const isCompleted = idx < stepIdx;
                          const isCurrent = idx === stepIdx;
                          return (
                            <div
                              key={step.key}
                              className={cn(
                                'h-1.5 flex-1 rounded-full transition-colors',
                                isCompleted && 'bg-teal',
                                isCurrent && 'bg-gold',
                                idx > stepIdx && 'bg-border/60'
                              )}
                            />
                          );
                        })}
                      </div>
                      {o.estimatedDelivery && (
                        <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Est. {new Date(o.estimatedDelivery).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pl-12">
                    <span className="text-xs text-muted-foreground bg-cream/60 px-2 py-0.5 rounded-md">{o.type}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-charcoal">{o.price}</span>
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="text-teal hover:text-teal-dark transition-colors p-1"
                        aria-label="Lihat detail pesanan"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Desktop table */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow className="bg-cream/40 hover:bg-cream/40">
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ID</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Pesanan</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Tipe</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Tanggal</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Harga</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_ORDERS.map((o, idx) => {
                const isTracking = o.status !== 'Selesai';
                return (
                  <TableRow
                    key={o.id}
                    className={`dash-table-row border-border/40 cursor-pointer hover:bg-teal/[0.03]`}
                    onClick={() => setSelectedOrder(o)}
                  >
                    <TableCell className="text-xs text-muted-foreground font-mono">{o.id}</TableCell>
                    <TableCell className="font-medium text-sm text-charcoal">{o.title}</TableCell>
                    <TableCell>
                      <span className="text-xs text-muted-foreground bg-cream/60 px-2 py-0.5 rounded-md">{o.type}</span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
                    <TableCell className="text-sm font-semibold text-charcoal">{o.price}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 ${getStatusStyle(o.status)}`}>
                          {getStatusIcon(o.status)}
                          {o.status}
                        </span>
                        {isTracking && o.estimatedDelivery && (
                          <span className="text-[10px] text-muted-foreground hidden lg:inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(o.estimatedDelivery).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {o.status === 'Selesai' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-teal text-xs h-auto p-1.5 hover:bg-teal/5 transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Download className="w-3.5 h-3.5 mr-1" /> Unduh
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground text-xs h-auto p-1.5 hover:bg-cream hover:text-charcoal transition-colors"
                          onClick={(e) => { e.stopPropagation(); setSelectedOrder(o); }}
                        >
                          Detail
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <OrderDetailDialog
        order={selectedOrder}
        open={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
}