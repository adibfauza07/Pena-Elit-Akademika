'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import { Separator } from '@/components/ui/separator';
import {
  FileText,
  Download,
  CheckCircle,
  Clock,
  Circle,
  ChevronRight,
  Calendar,
  CreditCard,
  ClipboardList,
  PackageCheck,
  RefreshCw,
  MessageSquare,
  FileDown,
  HardDrive,
  Loader2,
  ShoppingBag,
  AlertCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';
import { useMotionMounted } from '@/lib/motion-context';
import { toast } from 'sonner';

// ---------------------------------------------------------------------------
// Types & Helpers
// ---------------------------------------------------------------------------

interface ApiOrder {
  id: string;
  amount: number;
  status: string;
  paymentMethod: string | null;
  paymentCategory: string | null;
  vaNumber: string | null;
  itemName: string | null;
  itemType: string | null;
  itemDetails: string | null;
  createdAt: string;
  paidAt: string | null;
  completedAt: string | null;
  expiryAt: string | null;
  template: {
    id: string;
    title: string;
    category: string;
    major: string | null;
    university: string | null;
    price: number;
  } | null;
}

interface StatusInfo {
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: typeof Circle;
}

const STATUS_MAP: Record<string, StatusInfo> = {
  pending: {
    label: 'Menunggu Pembayaran',
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    icon: Clock,
  },
  paid: {
    label: 'Pembayaran Diterima',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    icon: CreditCard,
  },
  completed: {
    label: 'Selesai',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    icon: CheckCircle,
  },
  cancelled: {
    label: 'Dibatalkan',
    color: 'text-gray-500',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    icon: Circle,
  },
  expired: {
    label: 'Kadaluarsa',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    icon: AlertCircle,
  },
};

function formatPrice(amount: number): string {
  return `Rp ${new Intl.NumberFormat('id-ID').format(amount)}`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getItemTypeLabel(type: string | null): string {
  switch (type) {
    case 'template': return 'Templat';
    case 'consultation': return 'Konsultasi';
    case 'package': return 'Paket';
    default: return type || '-';
  }
}

function getPaymentMethodLabel(method: string | null, category: string | null): string {
  if (!method) return '-';
  const labels: Record<string, string> = {
    qris: 'QRIS', gopay: 'GoPay', ovo: 'OVO', dana: 'DANA',
    shopeepay: 'ShopeePay', linkaja: 'LinkAja', bca: 'BCA',
    bri: 'BRI', mandiri: 'Mandiri', bni: 'BNI', bsi: 'BSI',
    permata: 'Permata', btn: 'BTN', danamon: 'Danamon',
    cimb: 'CIMB Niaga', mega: 'Bank Mega', panin: 'Panin Bank',
    maybank: 'Maybank', bukopin: 'Bukopin',
  };
  return labels[method] || method.toUpperCase();
}

// ---------------------------------------------------------------------------
// Progress Tracker for real order statuses
// ---------------------------------------------------------------------------

const ORDER_STEPS = [
  { key: 'pending', label: 'Pesanan Dibuat', icon: ClipboardList },
  { key: 'paid', label: 'Pembayaran Diterima', icon: CreditCard },
  { key: 'completed', label: 'Selesai', icon: PackageCheck },
] as const;

const STATUS_ORDER = ['pending', 'paid', 'completed'];

function getStatusIndex(status: string): number {
  const idx = STATUS_ORDER.indexOf(status);
  if (status === 'expired' || status === 'cancelled') return -1;
  return idx;
}

function OrderProgressTracker({ status }: { status: string }) {
  const currentIdx = getStatusIndex(status);
  if (currentIdx === -1) {
    // For cancelled/expired, show a simplified view
    return (
      <div className="w-full flex items-center justify-center py-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Circle className="w-4 h-4" />
          <span className="text-sm">Pesanan {STATUS_MAP[status]?.label || status}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-5 left-5 right-5 h-0.5 bg-border/60 z-0" />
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
              <span
                className={cn(
                  'text-[9px] sm:text-[11px] mt-1 sm:mt-2 font-medium text-center leading-tight hidden sm:block',
                  isCompleted && 'text-teal',
                  isCurrent && 'text-gold font-semibold',
                  isFuture && 'text-muted-foreground/50'
                )}
              >
                {step.label}
              </span>
              <span
                className={cn(
                  'text-[9px] mt-1 font-medium text-center leading-tight sm:hidden',
                  isCompleted && 'text-teal',
                  isCurrent && 'text-gold font-semibold',
                  isFuture && 'text-muted-foreground/50'
                )}
              >
                {step.label.split(' ').slice(-1)[0]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Order Detail Dialog
// ---------------------------------------------------------------------------

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } },
};

function OrderDetailDialog({ order, open, onClose }: { order: ApiOrder | null; open: boolean; onClose: () => void }) {
  if (!order) return null;
  const statusInfo = STATUS_MAP[order.status] || STATUS_MAP.pending;
  const currentIdx = getStatusIndex(order.status);
  const isActive = currentIdx >= 0;
  const isCompleted = order.status === 'completed';
  const isPending = order.status === 'pending';

  const timelineSteps = [
    { label: 'Pesanan Dibuat', date: formatDateTime(order.createdAt), note: 'Pesanan berhasil dibuat di sistem' },
    { label: 'Pembayaran Diterima', date: order.paidAt ? formatDateTime(order.paidAt) : '-', note: order.paidAt ? 'Pembayaran telah diverifikasi' : 'Menunggu pembayaran' },
    { label: 'Pesanan Selesai', date: order.completedAt ? formatDateTime(order.completedAt) : '-', note: order.completedAt ? 'Pesanan telah diselesaikan' : 'Menunggu proses selanjutnya' },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <AnimatePresence>
        {open && (
          <DialogContent className="sm:max-w-lg p-0 gap-0 sm:rounded-2xl rounded-none border-border/40 shadow-2xl overflow-hidden max-h-[100dvh] sm:max-h-[90vh] overflow-y-auto sm:my-4 my-0">
            <motion.div variants={dialogVariants} initial="hidden" animate="visible" exit="exit">
              {/* Header */}
              <div className="bg-gradient-to-r from-teal to-teal-dark p-5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70 text-xs font-mono">{order.id.substring(0, 12)}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-white/20 backdrop-blur-sm text-white px-2 py-0.5 rounded-full">
                        {getItemTypeLabel(order.itemType)}
                      </span>
                    </div>
                  </div>
                  <DialogTitle className="font-serif text-lg text-white leading-tight">
                    {order.itemName || order.template?.title || 'Pesanan'}
                  </DialogTitle>
                  <DialogDescription className="text-white/70 text-xs mt-1">
                    Dipesan pada {formatDate(order.createdAt)}
                  </DialogDescription>
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* Price */}
                <div className="flex items-center justify-between p-3 bg-cream/80 rounded-xl border border-border/30">
                  <span className="text-sm text-muted-foreground">Total Harga</span>
                  <span className="font-serif text-lg font-bold text-charcoal">{formatPrice(order.amount)}</span>
                </div>

                {/* Payment Method */}
                <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-border/40">
                  <span className="text-sm text-muted-foreground">Metode Pembayaran</span>
                  <span className="text-sm font-medium text-charcoal">
                    {getPaymentMethodLabel(order.paymentMethod, order.paymentCategory)}
                  </span>
                </div>

                {/* Status Badge */}
                <div className="flex items-center gap-2">
                  <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full', statusInfo.bgColor, statusInfo.color, statusInfo.borderColor, 'border')}>
                    {(() => { const Icon = statusInfo.icon; return <Icon className="w-3 h-3" />; })()}
                    {statusInfo.label}
                  </span>
                </div>

                {/* Progress Tracker (for active orders) */}
                {isActive && (
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal mb-4">Status Pesanan</h4>
                    <OrderProgressTracker status={order.status} />
                  </div>
                )}

                <Separator />

                {/* Vertical Timeline */}
                <div>
                  <h4 className="text-sm font-semibold text-charcoal mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-teal" />
                    Timeline Pesanan
                  </h4>
                  <div className="relative space-y-0">
                    {timelineSteps.map((step, idx) => {
                      const stepStatus = idx < currentIdx ? 'completed' : idx === currentIdx ? 'current' : 'future';
                      const isLast = idx === timelineSteps.length - 1;
                      const stepOrderStatus = ORDER_STEPS[idx]?.key || '';

                      return (
                        <motion.div
                          key={idx}
                          initial={false}
                          animate={{ opacity: stepStatus === 'future' ? 0.4 : 1 }}
                          className="flex gap-4"
                        >
                          {/* Timeline line & dot */}
                          <div className="flex flex-col items-center">
                            <div className={cn(
                              'w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0 transition-colors duration-300',
                              stepStatus === 'completed' && 'bg-teal border-teal text-white',
                              stepStatus === 'current' && 'border-gold bg-gold/10 text-gold',
                              stepStatus === 'future' && 'bg-white border-border text-muted-foreground/40'
                            )}>
                              {stepStatus === 'completed' ? (
                                <CheckCircle className="w-4 h-4" />
                              ) : (
                                (() => { const StepIcon = ORDER_STEPS[idx]?.icon || ClipboardList; return <StepIcon className="w-3.5 h-3.5" />; })()
                              )}
                            </div>
                            {!isLast && (
                              <div className={cn(
                                'w-0.5 flex-1 min-h-[24px] transition-colors duration-300',
                                stepStatus === 'completed' ? 'bg-teal' : 'bg-border/50'
                              )} />
                            )}
                          </div>

                          {/* Content */}
                          <div className={cn('pb-5', isLast && 'pb-0')}>
                            <p className={cn(
                              'text-sm font-medium',
                              stepStatus === 'completed' && 'text-charcoal',
                              stepStatus === 'current' && 'text-gold-dark',
                              stepStatus === 'future' && 'text-muted-foreground'
                            )}>
                              {step.label}
                            </p>
                            <p className="text-[11px] text-muted-foreground mt-0.5">{step.date}</p>
                            <p className="text-xs text-muted-foreground/80 mt-0.5 italic">
                              {step.note}
                            </p>
                            {stepStatus === 'current' && (
                              <span className="inline-flex items-center gap-1.5 text-[10px] text-gold-dark bg-gold/5 border border-gold/15 px-2 py-0.5 rounded-full mt-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                                Sedang berlangsung
                              </span>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-1">
                  {isPending && (
                    <Button
                      className="w-full bg-teal-gradient hover:opacity-90 text-white py-5 rounded-xl shadow-lg shadow-teal/20 font-semibold min-h-[44px]"
                      onClick={() => {
                        onClose();
                        // Navigate to payment with this order's item
                        useAppStore.getState().setView('landing');
                        toast.info('Silakan pilih item kembali untuk melakukan pembayaran');
                      }}
                    >
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Bayar Sekarang
                    </Button>
                  )}
                  {isCompleted && (
                    <Button className="w-full bg-teal-gradient hover:opacity-90 text-white py-5 rounded-xl shadow-lg shadow-teal/20 font-semibold min-h-[44px]">
                      <Download className="w-4 h-4 mr-2" />Unduh File
                    </Button>
                  )}
                  {isActive && !isPending && (
                    <Button
                      variant="outline"
                      className="w-full border-border/60 hover:border-teal/30 hover:bg-teal/5 hover:text-teal py-5 rounded-xl transition-all duration-200 font-medium min-h-[44px]"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />Hubungi Konsultan
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function UserPesanan() {
  const user = useAppStore((s) => s.user);
  const mounted = useMotionMounted();
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<ApiOrder | null>(null);

  const fetchOrders = useCallback(async (showRefresh = false) => {
    if (!user?.id) return;
    if (showRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await fetch(`/api/orders?userId=${user.id}`);
      const data = await res.json();
      if (data.success && data.data?.orders) {
        setOrders(data.data.orders);
      }
    } catch {
      toast.error('Gagal memuat data pesanan');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleRefresh = () => {
    fetchOrders(true);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-teal animate-spin mb-3" />
        <p className="text-sm text-muted-foreground">Memuat pesanan...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Pesanan Saya</h1>
          <p className="text-sm text-muted-foreground mt-1">Riwayat semua pesanan Anda</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={refreshing}
          className="min-h-[44px] border-border/40 hover:border-teal/30 hover:text-teal transition-colors"
        >
          <RefreshCw className={cn('w-4 h-4 mr-2', refreshing && 'animate-spin')} />
          {refreshing ? 'Memuat...' : 'Refresh'}
        </Button>
      </div>

      {orders.length === 0 ? (
        <motion.div
          initial={mounted ? { opacity: 0, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mb-4">
            <ShoppingBag className="w-8 h-8 text-charcoal-light" />
          </div>
          <p className="font-serif text-lg font-semibold text-charcoal mb-1">Belum Ada Pesanan</p>
          <p className="text-sm text-muted-foreground max-w-xs">
            Pesanan Anda akan muncul di sini setelah Anda melakukan pembelian
          </p>
        </motion.div>
      ) : (
        <Card className="dash-card overflow-hidden">
          <CardContent className="p-0">
            {/* Mobile cards */}
            <div className="sm:hidden p-4 space-y-3">
              {orders.map((o) => {
                const statusInfo = STATUS_MAP[o.status] || STATUS_MAP.pending;
                const StatusIcon = statusInfo.icon;
                const isPending = o.status === 'pending';

                return (
                  <motion.div
                    key={o.id}
                    initial={mounted ? { opacity: 0, y: 10 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl border border-border/60 bg-white hover:border-teal/20 hover:shadow-md transition-all duration-300 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0 mt-0.5">
                          <FileText className="w-4 h-4 text-teal" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-charcoal">{o.itemName || o.template?.title || 'Pesanan'}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{o.id.substring(0, 10)}... · {formatDate(o.createdAt)}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className={cn('text-[10px] shrink-0', statusInfo.bgColor, statusInfo.color, statusInfo.borderColor)}>
                        {statusInfo.label}
                      </Badge>
                    </div>

                    {/* Mini progress for active orders */}
                    {(o.status === 'pending' || o.status === 'paid') && (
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
                      </div>
                    )}

                    <div className="flex items-center justify-between pl-12">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground bg-cream/60 px-2 py-0.5 rounded-md">{getItemTypeLabel(o.itemType)}</span>
                        <span className="text-[10px] text-muted-foreground">{getPaymentMethodLabel(o.paymentMethod, o.paymentCategory)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-charcoal">{formatPrice(o.amount)}</span>
                        <button
                          onClick={() => setSelectedOrder(o)}
                          className="text-teal hover:text-teal-dark transition-colors p-1 min-h-[44px] min-w-[44px] flex items-center justify-center"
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
                  <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Metode</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Harga</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((o) => {
                  const statusInfo = STATUS_MAP[o.status] || STATUS_MAP.pending;
                  const StatusIcon = statusInfo.icon;
                  const isPending = o.status === 'pending';
                  const isCompleted = o.status === 'completed';

                  return (
                    <TableRow
                      key={o.id}
                      className="dash-table-row border-border/40 cursor-pointer hover:bg-teal/[0.03]"
                      onClick={() => setSelectedOrder(o)}
                    >
                      <TableCell className="text-xs text-muted-foreground font-mono">{o.id.substring(0, 10)}...</TableCell>
                      <TableCell className="font-medium text-sm text-charcoal">{o.itemName || o.template?.title || '-'}</TableCell>
                      <TableCell>
                        <span className="text-xs text-muted-foreground bg-cream/60 px-2 py-0.5 rounded-md">{getItemTypeLabel(o.itemType)}</span>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{formatDate(o.createdAt)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{getPaymentMethodLabel(o.paymentMethod, o.paymentCategory)}</TableCell>
                      <TableCell className="text-sm font-semibold text-charcoal">{formatPrice(o.amount)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[10px]', statusInfo.bgColor, statusInfo.color, statusInfo.borderColor)}>
                          {statusInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          {isPending && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-teal text-xs h-auto p-1.5 hover:bg-teal/5 transition-colors min-h-[44px]"
                              onClick={(e) => {
                                e.stopPropagation();
                                toast.info('Silakan pilih item kembali untuk melakukan pembayaran');
                              }}
                            >
                              <CreditCard className="w-3.5 h-3.5 mr-1" /> Bayar
                            </Button>
                          )}
                          {isCompleted && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-teal text-xs h-auto p-1.5 hover:bg-teal/5 transition-colors min-h-[44px]"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Download className="w-3.5 h-3.5 mr-1" /> Unduh
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-muted-foreground text-xs h-auto p-1.5 hover:bg-cream hover:text-charcoal transition-colors min-h-[44px]"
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
      )}

      {/* Order Detail Dialog */}
      <OrderDetailDialog
        order={selectedOrder}
        open={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
}