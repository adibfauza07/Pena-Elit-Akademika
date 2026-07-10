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
import { Pencil, Eye } from 'lucide-react';

const MOCK_USERS = [
  { id: 'USR-001', name: 'Anisa Rahma', email: 'anisa@ui.ac.id', university: 'Universitas Indonesia', major: 'Manajemen', role: 'user', orders: 3 },
  { id: 'USR-002', name: 'Budi Santoso', email: 'budi@itb.ac.id', university: 'Institut Teknologi Bandung', major: 'Teknik Informatika', role: 'user', orders: 2 },
  { id: 'USR-003', name: 'Cindy Wijaya', email: 'cindy@ugm.ac.id', university: 'Universitas Gadjah Mada', major: 'Psikologi', role: 'user', orders: 5 },
  { id: 'USR-004', name: 'Dimas Pratama', email: 'dimas@unair.ac.id', university: 'Universitas Airlangga', major: 'Hukum', role: 'user', orders: 1 },
  { id: 'USR-005', name: 'Eva Melinda', email: 'eva@ub.ac.id', university: 'Universitas Brawijaya', major: 'Akuntansi', role: 'user', orders: 4 },
  { id: 'USR-006', name: 'Admin Utama', email: 'admin@penaelit.co.id', university: '-', major: '-', role: 'admin', orders: 0 },
];

export function AdminUsers() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Daftar Pengguna</h1>
        <p className="text-sm text-muted-foreground mt-1">{MOCK_USERS.length} pengguna terdaftar</p>
      </div>

      <Card>
        <CardContent className="p-0">
          {/* Mobile */}
          <div className="sm:hidden p-4 space-y-3">
            {MOCK_USERS.map((u) => (
              <div key={u.id} className="p-3 rounded-xl border border-border space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-charcoal">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </div>
                  <Badge variant="secondary" className={u.role === 'admin' ? 'bg-gold/10 text-gold-dark' : ''}>
                    {u.role}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{u.university} · {u.major}</span>
                  <span>{u.orders} pesanan</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Universitas</TableHead>
                <TableHead>Prodi</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Pesanan</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_USERS.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="text-xs text-muted-foreground">{u.id}</TableCell>
                  <TableCell className="font-medium text-sm">{u.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                  <TableCell className="text-sm max-w-[150px] truncate">{u.university}</TableCell>
                  <TableCell className="text-sm">{u.major}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={u.role === 'admin' ? 'bg-gold/10 text-gold-dark' : ''}>
                      {u.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{u.orders}</TableCell>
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