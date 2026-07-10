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
import { Plus, Pencil, Trash2, Star, Eye, MoreHorizontal } from 'lucide-react';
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
        <Button className="bg-teal hover:bg-teal-dark text-white font-semibold text-sm shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200">
          <Plus className="w-4 h-4 mr-2" /> Tambah Templat
        </Button>
      </div>

      <Card className="dash-card overflow-hidden">
        <CardContent className="p-0">
          {/* Mobile */}
          <div className="sm:hidden p-4 space-y-3">
            {TEMPLATES_DATA.map((t) => (
              <div key={t.id} className="p-4 rounded-xl border border-border/60 bg-white hover:border-teal/20 hover:shadow-md transition-all duration-300 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0 mt-0.5">
                      <Star className="w-4 h-4 text-teal" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-charcoal leading-snug">{t.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{t.university}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pl-12">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs border-teal/15 text-teal-dark bg-teal/5">{t.major}</Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-gold text-gold" /> {t.rating}
                    </span>
                    <span className="text-xs text-muted-foreground">{t.downloads} unduh</span>
                  </div>
                  <span className="text-sm font-semibold text-charcoal">{formatRupiah(t.price)}</span>
                </div>
                <div className="flex gap-1 pl-12">
                  <Button variant="ghost" size="sm" className="h-8 text-xs text-teal hover:bg-teal/5 transition-colors">
                    <Eye className="w-3 h-3 mr-1" /> Lihat
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 text-xs hover:bg-cream transition-colors">
                    <Pencil className="w-3 h-3 mr-1" /> Edit
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 text-xs text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors">
                    <Trash2 className="w-3 h-3 mr-1" /> Hapus
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow className="bg-cream/40 hover:bg-cream/40">
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Judul</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Kategori</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Prodi</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Universitas</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Rating</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Harga</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Unduh</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TEMPLATES_DATA.map((t) => (
                <TableRow key={t.id} className="dash-table-row border-b border-border/40">
                  <TableCell className="font-medium text-sm max-w-[200px] truncate text-charcoal">
                    {t.title}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs border-teal/15 text-teal-dark bg-teal/5">{t.category}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-charcoal-light">{t.major}</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-[150px] truncate">
                    {t.university}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1 text-sm">
                      <Star className="w-3.5 h-3.5 fill-gold text-gold" /> {t.rating}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm font-semibold text-charcoal">{formatRupiah(t.price)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{t.downloads}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-teal hover:bg-teal/5 transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-cream transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors">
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