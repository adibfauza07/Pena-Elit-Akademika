'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Eye, FileText, ArrowRight, CheckCircle, Clock, Circle } from 'lucide-react';

const MOCK_ADMIN_ORDERS = [
  { id: 'ORD-156', user: 'Anisa Rahma', email: 'anisa@ui.ac.id', item: 'Templat Skripsi Manajemen Keuangan', amount: 'Rp 149.000', status: 'Selesai', date: '2025-01-12' },
  { id: 'ORD-155', user: 'Budi Santoso', email: 'budi@itb.ac.id', item: 'Paket Skripsi Lengkap', amount: 'Rp 4.500.000', status: 'Proses', date: '2025-01-12' },
  { id: 'ORD-154', user: 'Cindy Wijaya', email: 'cindy@ugm.ac.id', item: 'Konsultasi Proposal', amount: 'Rp 1.500.000', status: 'Proses', date: '2025-01-11' },
  { id: 'ORD-153', user: 'Dimas Pratama', email: 'dimas@unair.ac.id', item: 'Proofreading Bab 4-5', amount: 'Rp 500.000', status: 'Menunggu', date: '2025-01-10' },
  { id: 'ORD-152', user: 'Eva Melinda', email: 'eva@ub.ac.id', item: 'Templat Skripsi Akuntansi', amount: 'Rp 149.000', status: 'Selesai', date: '2025-01-09' },
];

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'Selesai': return 'status-badge status-badge-completed';
    case 'Proses': return 'status-badge status-badge-progress';
    default: return 'status-badge status-badge-pending';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Selesai': return <CheckCircle className="w-3 h-3" />;
    case 'Proses': return <Clock className="w-3 h-3" />;
    default: return <Circle className="w-3 h-3" />;
  }
};

const STATUS_WORKFLOW = ['Menunggu', 'Proses', 'Selesai'];

const getWorkflowStep = (status: string) => {
  const idx = STATUS_WORKFLOW.indexOf(status);
  return idx >= 0 ? idx : 0;
};

export function AdminPesanan() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Kelola Pesanan</h1>
        <p className="text-sm text-muted-foreground mt-1">{MOCK_ADMIN_ORDERS.length} pesanan total</p>
      </div>

      {/* Status workflow summary */}
      <div className="grid grid-cols-3 gap-3">
        {STATUS_WORKFLOW.map((status, idx) => {
          const count = MOCK_ADMIN_ORDERS.filter(o => o.status === status).length;
          return (
            <div key={status} className="dash-card rounded-xl p-4 bg-white">
              <div className="flex items-center justify-between mb-1">
                <span className={`inline-flex items-center gap-1.5 text-[10px] ${getStatusStyle(status)}`}>
                  {getStatusIcon(status)}
                  {status}
                </span>
                <span className="text-lg font-bold text-charcoal">{count}</span>
              </div>
              {idx < STATUS_WORKFLOW.length - 1 && (
                <div className="hidden lg:flex items-center gap-1 mt-1">
                  <div className="flex-1 h-0.5 bg-border/40 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal/40 to-teal/10 rounded-full" style={{ width: '100%' }} />
                  </div>
                  <ArrowRight className="w-3 h-3 text-muted-foreground/30 -mx-1" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Card className="dash-card overflow-hidden">
        <CardContent className="p-0">
          {/* Mobile */}
          <div className="sm:hidden p-4 space-y-3">
            {MOCK_ADMIN_ORDERS.map((o) => (
              <div key={o.id} className="p-4 rounded-xl border border-border/60 bg-white hover:border-teal/20 hover:shadow-md transition-all duration-300 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0 mt-0.5">
                      <FileText className="w-4 h-4 text-teal" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-charcoal leading-snug">{o.item}</p>
                      <p className="text-xs text-muted-foreground mt-1">{o.user} · {o.email}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 shrink-0 ${getStatusStyle(o.status)}`}>
                    {getStatusIcon(o.status)}
                    {o.status}
                  </span>
                </div>
                <div className="flex items-center justify-between pl-12">
                  <span className="text-xs text-muted-foreground">{o.id} · {o.date}</span>
                  <span className="text-sm font-semibold text-charcoal">{o.amount}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow className="bg-cream/40 hover:bg-cream/40">
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ID</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Pelanggan</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Pesanan</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Tanggal</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Jumlah</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_ADMIN_ORDERS.map((o) => (
                <TableRow key={o.id} className="dash-table-row border-b border-border/40">
                  <TableCell className="text-xs text-muted-foreground font-mono">{o.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium text-charcoal">{o.user}</p>
                      <p className="text-xs text-muted-foreground">{o.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-charcoal-light max-w-[200px] truncate">{o.item}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
                  <TableCell className="text-sm font-semibold text-charcoal">{o.amount}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1.5 ${getStatusStyle(o.status)}`}>
                      {getStatusIcon(o.status)}
                      {o.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-teal hover:bg-teal/5 transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}