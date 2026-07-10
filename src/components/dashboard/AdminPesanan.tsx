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
import { Eye } from 'lucide-react';

const MOCK_ADMIN_ORDERS = [
  { id: 'ORD-156', user: 'Anisa Rahma', email: 'anisa@ui.ac.id', item: 'Templat Skripsi Manajemen Keuangan', amount: 'Rp 149.000', status: 'Selesai', date: '2025-01-12' },
  { id: 'ORD-155', user: 'Budi Santoso', email: 'budi@itb.ac.id', item: 'Paket Skripsi Lengkap', amount: 'Rp 4.500.000', status: 'Proses', date: '2025-01-12' },
  { id: 'ORD-154', user: 'Cindy Wijaya', email: 'cindy@ugm.ac.id', item: 'Konsultasi Proposal', amount: 'Rp 1.500.000', status: 'Proses', date: '2025-01-11' },
  { id: 'ORD-153', user: 'Dimas Pratama', email: 'dimas@unair.ac.id', item: 'Proofreading Bab 4-5', amount: 'Rp 500.000', status: 'Menunggu', date: '2025-01-10' },
  { id: 'ORD-152', user: 'Eva Melinda', email: 'eva@ub.ac.id', item: 'Templat Skripsi Akuntansi', amount: 'Rp 149.000', status: 'Selesai', date: '2025-01-09' },
];

const STATUS_MAP: Record<string, string> = {
  Selesai: 'bg-teal-50 text-teal',
  Proses: 'bg-gold/10 text-gold-dark',
  Menunggu: 'bg-cream-dark text-muted-foreground',
};

export function AdminPesanan() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Kelola Pesanan</h1>
        <p className="text-sm text-muted-foreground mt-1">{MOCK_ADMIN_ORDERS.length} pesanan total</p>
      </div>

      <Card>
        <CardContent className="p-0">
          {/* Mobile */}
          <div className="sm:hidden p-4 space-y-3">
            {MOCK_ADMIN_ORDERS.map((o) => (
              <div key={o.id} className="p-3 rounded-xl border border-border space-y-2">
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-charcoal">{o.item}</p>
                  <Badge variant="secondary" className={STATUS_MAP[o.status]}>{o.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{o.user} · {o.email}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{o.id} · {o.date}</span>
                  <span className="text-sm font-semibold">{o.amount}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Pesanan</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Jumlah</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_ADMIN_ORDERS.map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="text-xs text-muted-foreground">{o.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{o.user}</p>
                      <p className="text-xs text-muted-foreground">{o.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm max-w-[200px] truncate">{o.item}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
                  <TableCell className="text-sm font-semibold">{o.amount}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={STATUS_MAP[o.status]}>{o.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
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