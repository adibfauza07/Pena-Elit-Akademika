'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { FileText, Download, CheckCircle, Clock, Circle } from 'lucide-react';

const MOCK_ORDERS = [
  { id: 'ORD-001', title: 'Templat Skripsi Manajemen Keuangan', type: 'Templat', price: 'Rp 149.000', status: 'Selesai', date: '2025-01-10' },
  { id: 'ORD-002', title: 'Konsultasi Proposal Skripsi', type: 'Konsultasi', price: 'Rp 1.500.000', status: 'Proses', date: '2025-01-12' },
  { id: 'ORD-003', title: 'Proofreading Bab 1-3', type: 'Proofreading', price: 'Rp 500.000', status: 'Selesai', date: '2024-12-28' },
  { id: 'ORD-004', title: 'Simulasi Sidang', type: 'Konsultasi', price: 'Rp 750.000', status: 'Menunggu', date: '2025-01-15' },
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

export function UserPesanan() {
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
            {MOCK_ORDERS.map((o) => (
              <div key={o.id} className="p-4 rounded-xl border border-border/60 bg-white hover:border-teal/20 hover:shadow-md transition-all duration-300 space-y-3">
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
                <div className="flex items-center justify-between pl-12">
                  <span className="text-xs text-muted-foreground bg-cream/60 px-2 py-0.5 rounded-md">{o.type}</span>
                  <span className="text-sm font-semibold text-charcoal">{o.price}</span>
                </div>
                {o.status === 'Selesai' && (
                  <div className="pl-12">
                    <Button variant="outline" size="sm" className="h-8 text-xs border-teal/30 text-teal hover:bg-teal/5 hover:text-teal transition-colors">
                      <Download className="w-3.5 h-3.5 mr-1.5" /> Unduh
                    </Button>
                  </div>
                )}
              </div>
            ))}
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
              {MOCK_ORDERS.map((o, idx) => (
                <TableRow key={o.id} className={`dash-table-row ${idx % 2 === 0 ? '' : ''} border-border/40`}>
                  <TableCell className="text-xs text-muted-foreground font-mono">{o.id}</TableCell>
                  <TableCell className="font-medium text-sm text-charcoal">{o.title}</TableCell>
                  <TableCell>
                    <span className="text-xs text-muted-foreground bg-cream/60 px-2 py-0.5 rounded-md">{o.type}</span>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
                  <TableCell className="text-sm font-semibold text-charcoal">{o.price}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1.5 ${getStatusStyle(o.status)}`}>
                      {getStatusIcon(o.status)}
                      {o.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    {o.status === 'Selesai' && (
                      <Button variant="ghost" size="sm" className="text-teal text-xs h-auto p-1.5 hover:bg-teal/5 transition-colors">
                        <Download className="w-3.5 h-3.5 mr-1" /> Unduh
                      </Button>
                    )}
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