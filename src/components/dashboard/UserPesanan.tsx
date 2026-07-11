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
import { Separator } from '@/components/ui/separator';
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
  RefreshCw,
  MessageSquare,
  FileDown,
  HardDrive,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Types & Data
// ---------------------------------------------------------------------------

type OrderStatus = 'Menunggu' | 'Pembayaran' | 'Proses' | 'Selesai';

interface OrderItem {
  name: string;
  format: string;
  university: string;
}

interface OrderFile {
  name: string;
  size: string;
  type: string;
}

interface Order {
  id: string;
  title: string;
  type: string;
  price: string;
  status: OrderStatus;
  date: string;
  estimatedDelivery?: string;
  items?: OrderItem[];
  files?: OrderFile[];
  timelineNotes?: string[];
}

const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    title: 'Templat Skripsi Manajemen Keuangan',
    type: 'Templat',
    price: 'Rp 149.000',
    status: 'Selesai',
    date: '2025-01-10',
    items: [{ name: 'Templat Skripsi Manajemen Keuangan - Format UI', format: 'DOCX', university: 'Universitas Indonesia' }],
    files: [
      { name: 'Templat_Skripsi_Manajemen_Keuangan_UI.docx', size: '2.4 MB', type: 'docx' },
      { name: 'Panduan_Pengisian_Templat.pdf', size: '856 KB', type: 'pdf' },
    ],
    timelineNotes: ['Pesanan diterima sistem', 'Pembayaran verified otomatis', 'File templat dikirim via email', 'Pesanan diselesaikan'],
  },
  { id: 'ORD-002', title: 'Konsultasi Proposal Skripsi', type: 'Konsultasi', price: 'Rp 1.500.000', status: 'Proses', date: '2025-01-12', estimatedDelivery: '2025-01-25', items: [{ name: 'Konsultasi Proposal Skripsi - 3 Sesi', format: '-', university: 'Universitas Indonesia' }], timelineNotes: ['Pesanan dibuat', 'Menunggu pembayaran', 'Konsultan assigned: Dr. Sari Dewi', 'Sedang berjalan'] },
  { id: 'ORD-003', title: 'Proofreading Bab 1-3', type: 'Proofreading', price: 'Rp 500.000', status: 'Selesai', date: '2024-12-28', items: [{ name: 'Proofreading Bab 1-3 Skripsi', format: 'DOCX', university: 'Universitas Gadjah Mada' }], files: [{ name: 'Bab1-3_Revised.docx', size: '1.8 MB', type: 'docx' }], timelineNotes: ['Pesanan diterima', 'Pembayaran dikonfirmasi', 'Proofreading selesai dalam 2 hari', 'File revisi dikirim'] },
  { id: 'ORD-004', title: 'Simulasi Sidang', type: 'Konsultasi', price: 'Rp 750.000', status: 'Menunggu', date: '2025-01-15', estimatedDelivery: '2025-02-01', items: [{ name: 'Simulasi Sidang Skripsi - 2 Sesi', format: '-', university: 'Universitas Airlangga' }], timelineNotes: ['Pesanan dibuat', 'Menunggu pembayaran', 'Menunggu tahap sebelumnya', 'Menunggu tahap sebelumnya'] },
  { id: 'ORD-005', title: 'Templat Tesis Psikologi Klinis', type: 'Templat', price: 'Rp 199.000', status: 'Pembayaran', date: '2025-01-14', estimatedDelivery: '2025-01-30', items: [{ name: 'Templat Tesis Psikologi Klinis - Format UGM', format: 'DOCX', university: 'Universitas Gadjah Mada' }], timelineNotes: ['Pesanan dibuat', 'Pembayaran sedang diverifikasi', 'Menunggu tahap sebelumnya', 'Menunggu tahap sebelumnya'] },
];

// ---------------------------------------------------------------------------
// Step definitions for the progress tracker
// ---------------------------------------------------------------------------

const ORDER_STEPS = [
  { key: 'Menunggu', label: 'Pesanan Dibuat', icon: ClipboardList },
  { key: 'Pembayaran', label: 'Pembayaran Dikonfirmasi', icon: CreditCard },
  { key: 'Proses', label: 'Sedang Dikerjakan', icon: Truck },
  { key: 'Selesai', label: 'Selesai', icon: PackageCheck },
] as const;

const TIMELINE_DATES = [
  '10 Jan 2025, 14:30',
  '10 Jan 2025, 14:35',
  '12 Jan 2025, 09:00',
  '15 Jan 2025, 16:45',
];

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
// File Icon
// ---------------------------------------------------------------------------

function FileIcon({ type }: { type: string }) {
  return (
    <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
      <FileDown className="w-4.5 h-4.5 text-red-500" />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Enhanced Order Detail Dialog with Vertical Timeline, Files & Actions
// ---------------------------------------------------------------------------

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } },
};

function OrderDetailDialog({ order, open, onClose }: { order: Order | null; open: boolean; onClose: () => void }) {
  if (!order) return null;
  const currentIdx = getStatusIndex(order.status);
  const isInProgress = order.status === 'Proses' || order.status === 'Pembayaran' || order.status === 'Menunggu';
  const isCompleted = order.status === 'Selesai';

  // Generate dynamic timeline dates based on order date
  const orderDate = new Date(order.date);
  const timelineDates = ORDER_STEPS.map((_, idx) => {
    const d = new Date(orderDate);
    d.setDate(d.getDate() + idx * 3);
    d.setHours(14 + idx * 2, 30 + idx * 15);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  });

  const notes = order.timelineNotes || [
    'Pesanan diterima sistem',
    'Menunggu pembayaran',
    'Menunggu tahap sebelumnya',
    'Menunggu tahap sebelumnya',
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
                    <span className="text-white/70 text-xs font-mono">{order.id}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-white/20 backdrop-blur-sm text-white px-2 py-0.5 rounded-full">
                        {order.type}
                      </span>
                      <span className={cn(
                        'text-[10px] px-2 py-0.5 rounded-full font-medium',
                        isCompleted ? 'bg-emerald-400/20 text-emerald-100' :
                        isInProgress ? 'bg-gold/20 text-gold-light' :
                        'bg-white/15 text-white/80'
                      )}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <DialogTitle className="font-serif text-lg text-white leading-tight">{order.title}</DialogTitle>
                  <DialogDescription className="text-white/70 text-xs mt-1">
                    Dipesan pada {new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </DialogDescription>
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* Price */}
                <div className="flex items-center justify-between p-3 bg-cream/80 rounded-xl border border-border/30">
                  <span className="text-sm text-muted-foreground">Total Harga</span>
                  <span className="font-serif text-lg font-bold text-charcoal">{order.price}</span>
                </div>

                {/* Order Items */}
                {order.items && order.items.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-teal" />
                      Detail Item
                    </h4>
                    {order.items.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-white border border-border/40 space-y-2">
                        <p className="text-sm font-medium text-charcoal">{item.name}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="bg-cream/80 px-2 py-0.5 rounded-md">Format: {item.format}</span>
                          <span className="bg-cream/80 px-2 py-0.5 rounded-md">{item.university}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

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

                {/* Progress Tracker (horizontal) */}
                <div>
                  <h4 className="text-sm font-semibold text-charcoal mb-4">Status Pesanan</h4>
                  <OrderProgressTracker status={order.status} />
                </div>

                <Separator />

                {/* Vertical Timeline */}
                <div>
                  <h4 className="text-sm font-semibold text-charcoal mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-teal" />
                    Timeline Pesanan
                  </h4>
                  <div className="relative space-y-0">
                    {ORDER_STEPS.map((step, idx) => {
                      const isCompleted = idx < currentIdx;
                      const isCurrent = idx === currentIdx;
                      const isFuture = idx > currentIdx;
                      const StepIcon = step.icon;
                      const isLast = idx === ORDER_STEPS.length - 1;

                      return (
                        <motion.div
                          key={step.key}
                          initial={false}
                          animate={{ opacity: isFuture ? 0.4 : 1 }}
                          className="flex gap-4"
                        >
                          {/* Timeline line & dot */}
                          <div className="flex flex-col items-center">
                            <div className={cn(
                              'w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0 transition-colors duration-300',
                              isCompleted && 'bg-teal border-teal text-white',
                              isCurrent && 'border-gold bg-gold/10 text-gold',
                              isFuture && 'bg-white border-border text-muted-foreground/40'
                            )}>
                              {isCompleted ? (
                                <CheckCircle className="w-4 h-4" />
                              ) : (
                                <StepIcon className="w-3.5 h-3.5" />
                              )}
                            </div>
                            {!isLast && (
                              <div className={cn(
                                'w-0.5 flex-1 min-h-[24px] transition-colors duration-300',
                                isCompleted ? 'bg-teal' : 'bg-border/50'
                              )} />
                            )}
                          </div>

                          {/* Content */}
                          <div className={cn('pb-5', isLast && 'pb-0')}>
                            <p className={cn(
                              'text-sm font-medium',
                              isCompleted && 'text-charcoal',
                              isCurrent && 'text-gold-dark',
                              isFuture && 'text-muted-foreground'
                            )}>
                              {step.label}
                            </p>
                            <p className="text-[11px] text-muted-foreground mt-0.5">{timelineDates[idx]}</p>
                            <p className="text-xs text-muted-foreground/80 mt-0.5 italic">
                              {notes[idx]}
                            </p>
                            {isCurrent && (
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

                {/* File Attachments */}
                {order.files && order.files.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal mb-3 flex items-center gap-2">
                      <HardDrive className="w-4 h-4 text-teal" />
                      File Terlampir
                    </h4>
                    <div className="space-y-2">
                      {order.files.map((file, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-3 rounded-xl bg-white border border-border/40 hover:border-teal/20 hover:shadow-sm transition-all duration-200 group cursor-pointer"
                        >
                          <FileIcon type={file.type} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-charcoal truncate">{file.name}</p>
                            <p className="text-[11px] text-muted-foreground">{file.size}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-teal sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 hover:bg-teal/5"
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-2 pt-1">
                  {isCompleted && (
                    <Button className="w-full bg-teal-gradient hover:opacity-90 text-white py-5 rounded-xl shadow-lg shadow-teal/20 font-semibold">
                      <Download className="w-4 h-4 mr-2" />Unduh File
                    </Button>
                  )}
                  {isCompleted && (
                    <Button
                      variant="outline"
                      className="w-full border-border/60 hover:border-gold/30 hover:bg-gold/5 hover:text-gold-dark py-5 rounded-xl transition-all duration-200 font-medium"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />Minta Revisi
                    </Button>
                  )}
                  {isInProgress && (
                    <Button
                      variant="outline"
                      className="w-full border-border/60 hover:border-teal/30 hover:bg-teal/5 hover:text-teal py-5 rounded-xl transition-all duration-200 font-medium"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />Hubungi Konsultan
                    </Button>
                  )}
                  {!isCompleted && (
                    <Button
                      variant="outline"
                      className="w-full border-border/60 hover:border-teal/30 hover:bg-teal/5 hover:text-teal py-5 rounded-xl transition-all duration-200 font-medium"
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
              {MOCK_ORDERS.map((o) => {
                const isTracking = o.status !== 'Selesai';
                return (
                  <TableRow
                    key={o.id}
                    className="dash-table-row border-border/40 cursor-pointer hover:bg-teal/[0.03]"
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