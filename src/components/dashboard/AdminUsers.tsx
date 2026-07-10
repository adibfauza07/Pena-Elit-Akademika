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
import { Pencil, Eye, Shield, Users as UsersIcon, Mail } from 'lucide-react';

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal flex items-center gap-2">
            <UsersIcon className="w-6 h-6 text-teal" />
            Daftar Pengguna
          </h1>
          <p className="text-sm text-muted-foreground mt-1">{MOCK_USERS.length} pengguna terdaftar</p>
        </div>
      </div>

      <Card className="dash-card overflow-hidden">
        <CardContent className="p-0">
          {/* Mobile */}
          <div className="sm:hidden p-4 space-y-3">
            {MOCK_USERS.map((u) => (
              <div key={u.id} className="p-4 rounded-xl border border-border/60 bg-white hover:border-teal/20 hover:shadow-md transition-all duration-300 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="avatar-gradient-ring shrink-0">
                      <div className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-xs font-bold text-teal-dark">
                        {u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-charcoal">{u.name}</p>
                        {u.role === 'admin' && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-gradient-to-r from-gold/15 to-gold/5 text-gold-dark text-[10px] font-semibold border border-gold/20">
                            <Shield className="w-2.5 h-2.5" /> Admin
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{u.email}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground pl-12">
                  <span>{u.university} · {u.major}</span>
                  <span className="font-medium text-charcoal">{u.orders} pesanan</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow className="bg-cream/40 hover:bg-cream/40">
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ID</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Nama</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Email</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Universitas</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Prodi</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Role</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Pesanan</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_USERS.map((u) => (
                <TableRow key={u.id} className="dash-table-row border-b border-border/40">
                  <TableCell className="text-xs text-muted-foreground font-mono">{u.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="avatar-gradient-ring">
                        <div className="w-7 h-7 rounded-full bg-cream flex items-center justify-center text-[10px] font-bold text-teal-dark">
                          {u.name[0]}
                        </div>
                      </div>
                      <span className="font-medium text-sm text-charcoal">{u.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                  <TableCell className="text-sm text-charcoal-light max-w-[150px] truncate">{u.university}</TableCell>
                  <TableCell className="text-sm text-charcoal-light">{u.major}</TableCell>
                  <TableCell>
                    {u.role === 'admin' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-gold/15 to-gold/5 text-gold-dark text-[11px] font-semibold border border-gold/20">
                        <Shield className="w-3 h-3" /> Admin
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal/8 text-teal-dark text-[11px] font-medium border border-teal/10">
                        User
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-charcoal">{u.orders}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-teal hover:bg-teal/5 transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-cream transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                    </div>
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