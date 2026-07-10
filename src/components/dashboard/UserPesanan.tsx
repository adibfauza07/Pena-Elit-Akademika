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
import { FileText, Download } from 'lucide-react';

const MOCK_ORDERS = [
  { id: 'ORD-001', title: 'Templat Skripsi Manajemen Keuangan', type: 'Templat', price: 'Rp 149.000', status: 'Selesai', date: '2025-01-10' },
  { id: 'ORD-002', title: 'Konsultasi Proposal Skripsi', type: 'Konsultasi', price: 'Rp 1.500.000', status: 'Proses', date: '2025-01-12' },
  { id: 'ORD-003', title: 'Proofreading Bab 1-3', type: 'Proofreading', price: 'Rp 500.000', status: 'Selesai', date: '2024-12-28' },
  { id: 'ORD-004', title: 'Simulasi Sidang', type: 'Konsultasi', price: 'Rp 750.000', status: 'Menunggu', date: '2025-01-15' },
];

const STATUS_MAP: Record<string, { variant: 'default' | 'secondary' | 'outline' | 'destructive'; className: string }> = {
  Selesai: { variant: 'secondary', className: 'bg-teal-50 text-teal' },
  Proses: { variant: 'default', className: 'bg-gold/10 text-gold-dark' },
  Menunggu: { variant: 'outline', className: 'text-muted-foreground' },
};

export function UserPesanan() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Pesanan Saya</h1>
        <p className="text-sm text-muted-foreground mt-1">Riwayat semua pesanan Anda</p>
      </div>

      <Card>
        <CardContent className="p-0">
          {/* Mobile cards */}
          <div className="sm:hidden p-4 space-y-3">
            {MOCK_ORDERS.map((o) => (
              <div key={o.id} className="p-4 rounded-xl border border-border space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-charcoal">{o.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{o.id} · {o.date}</p>
                  </div>
                  <Badge variant="secondary" className={STATUS_MAP[o.status]?.className}>
                    {o.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{o.type}</span>
                  <span className="text-sm font-semibold text-charcoal">{o.price}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Pesanan</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Harga</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_ORDERS.map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="text-xs text-muted-foreground">{o.id}</TableCell>
                  <TableCell className="font-medium text-sm">{o.title}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.type}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
                  <TableCell className="text-sm font-semibold">{o.price}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={STATUS_MAP[o.status]?.className}>
                      {o.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {o.status === 'Selesai' && (
                      <Button variant="ghost" size="sm" className="text-teal text-xs h-auto p-1">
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