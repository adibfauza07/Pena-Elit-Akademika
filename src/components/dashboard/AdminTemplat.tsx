'use client';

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
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import { TEMPLATES_DATA } from '@/data/mock-data';

function formatRupiah(n: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
}

export function AdminTemplat() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Kelola Templat</h1>
          <p className="text-sm text-muted-foreground mt-1">{TEMPLATES_DATA.length} templat tersedia</p>
        </div>
        <Button className="bg-teal hover:bg-teal-dark text-white font-semibold text-sm">
          <Plus className="w-4 h-4 mr-2" /> Tambah Templat
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {/* Mobile */}
          <div className="sm:hidden p-4 space-y-3">
            {TEMPLATES_DATA.map((t) => (
              <div key={t.id} className="p-3 rounded-xl border border-border space-y-2">
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-charcoal leading-snug">{t.title}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">{t.major}</Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-gold text-gold" /> {t.rating}
                    </span>
                  </div>
                  <span className="text-sm font-semibold">{formatRupiah(t.price)}</span>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="h-8 text-xs">
                    <Pencil className="w-3 h-3 mr-1" /> Edit
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 text-xs text-red-500">
                    <Trash2 className="w-3 h-3 mr-1" /> Hapus
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow>
                <TableHead>Judul</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Prodi</TableHead>
                <TableHead>Universitas</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Harga</TableHead>
                <TableHead>Unduh</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TEMPLATES_DATA.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="font-medium text-sm max-w-[200px] truncate">
                    {t.title}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">{t.category}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{t.major}</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-[150px] truncate">
                    {t.university}
                  </TableCell>
                  <TableCell className="text-sm">{t.rating}</TableCell>
                  <TableCell className="text-sm font-semibold">{formatRupiah(t.price)}</TableCell>
                  <TableCell className="text-sm">{t.downloads}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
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