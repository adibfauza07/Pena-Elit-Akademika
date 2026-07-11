'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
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
import {
  Plus, Pencil, Trash2, Star, Eye, MoreHorizontal, Upload, FileText,
  X, Sparkles, Check, DollarSign,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEMPLATES_DATA } from '@/data/mock-data';
import { MAJORS_DATA } from '@/data/mock-data';
import { UNIVERSITIES } from '@/data/mock-data';

function formatRupiah(n: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
}

// ---------------------------------------------------------------------------
// Form State for Add Template
// ---------------------------------------------------------------------------

const CATEGORIES = ['Skripsi', 'Tesis', 'Disertasi'];
const FORMATS = ['DOCX', 'PDF', 'DOCX + PDF'];

interface TemplateFormState {
  title: string;
  category: string;
  major: string;
  format: string;
  price: string;
  university: string;
  description: string;
}

const initialForm: TemplateFormState = {
  title: '',
  category: 'Skripsi',
  major: MAJORS_DATA[0]?.name || 'Manajemen',
  format: 'DOCX',
  price: '',
  university: UNIVERSITIES[0] || 'Universitas Indonesia',
  description: '',
};

// ---------------------------------------------------------------------------
// Upload Zone Component
// ---------------------------------------------------------------------------

function UploadZone() {
  const [isDragOver, setIsDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <div
      className={`
        relative rounded-xl border-2 border-dashed p-6 text-center transition-all duration-200 cursor-pointer
        ${isDragOver
          ? 'border-teal bg-teal/5'
          : fileName
            ? 'border-emerald-300 bg-emerald-50/50'
            : 'border-border/60 bg-cream/30 hover:border-teal/40 hover:bg-cream/50'
        }
      `}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setIsDragOver(false); setFileName('Templat_Skripsi.docx'); }}
      onClick={() => setFileName('Templat_Skripsi.docx')}
    >
      {fileName ? (
        <div className="flex items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
            <Check className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-charcoal">{fileName}</p>
            <p className="text-xs text-muted-foreground">Klik atau seret untuk mengganti file</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setFileName(null); }}
            className="p-1.5 rounded-lg hover:bg-white transition-colors ml-2"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      ) : (
        <>
          <motion.div
            className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mx-auto mb-3"
            animate={isDragOver ? { scale: 1.1 } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Upload className="w-5 h-5 text-teal" />
          </motion.div>
          <p className="text-sm font-medium text-charcoal">
            Seret file ke sini atau <span className="text-teal">klik untuk upload</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">DOCX, PDF — Maks 25 MB</p>
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Template Preview Card (in-dialog)
// ---------------------------------------------------------------------------

function TemplatePreview({ form }: { form: TemplateFormState }) {
  const priceNum = parseInt(form.price) || 0;
  return (
    <div className="rounded-xl border border-border/40 bg-cream/40 p-4 space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <Sparkles className="w-3.5 h-3.5 text-gold" />
        Preview Tampilan Kartu
      </div>
      <Card className="dash-card overflow-hidden">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-teal" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-charcoal line-clamp-2">
                {form.title || 'Judul Templat...'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {form.university}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <Badge variant="outline" className="text-xs border-teal/15 text-teal-dark bg-teal/5">
              {form.category}
            </Badge>
            <Badge variant="outline" className="text-xs border-teal/15 text-teal-dark bg-teal/5">
              {form.major}
            </Badge>
            <span className="text-xs text-muted-foreground bg-cream/60 px-2 py-0.5 rounded-md">
              {form.format}
            </span>
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/40">
            <span className="text-xs text-muted-foreground flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-gold text-gold" /> 0.0
            </span>
            <span className="text-sm font-bold text-charcoal">
              {priceNum > 0 ? formatRupiah(priceNum) : 'Rp 0'}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Add Template Dialog
// ---------------------------------------------------------------------------

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } },
};

function AddTemplateDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<TemplateFormState>(initialForm);

  const updateField = <K extends keyof TemplateFormState>(key: K, value: TemplateFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <AnimatePresence>
        {open && (
          <DialogContent className="sm:max-w-2xl p-0 gap-0 sm:rounded-2xl rounded-none border-border/40 shadow-2xl overflow-hidden max-h-[100dvh] sm:max-h-[90vh] overflow-y-auto sm:my-4 my-0">
            <motion.div variants={dialogVariants} initial="hidden" animate="visible" exit="exit">
              {/* Header */}
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-teal/5 via-transparent to-gold/5" />
                <div className="relative p-4 sm:p-5 border-b border-border/40">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-xl text-charcoal flex items-center gap-2">
                      <Plus className="w-5 h-5 text-teal" />
                      Tambah Templat Baru
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                      Isi detail templat yang ingin ditambahkan ke platform.
                    </DialogDescription>
                  </DialogHeader>
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Title */}
                  <div className="sm:col-span-2 space-y-2">
                    <Label className="text-sm font-medium">Judul Templat</Label>
                    <Input
                      value={form.title}
                      onChange={(e) => updateField('title', e.target.value)}
                      placeholder="Contoh: Templat Skripsi Manajemen - Format UI"
                      className="premium-input"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Kategori</Label>
                    <div className="flex gap-1.5 bg-cream/60 p-1 rounded-xl">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => updateField('category', cat)}
                          className={`
                            flex-1 py-2 rounded-lg text-xs font-medium transition-all duration-200
                            ${form.category === cat
                              ? 'bg-white text-teal shadow-sm'
                              : 'text-muted-foreground hover:text-charcoal hover:bg-white/50'
                            }
                          `}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Major */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Jurusan</Label>
                    <select
                      value={form.major}
                      onChange={(e) => updateField('major', e.target.value)}
                      className="premium-input w-full h-9 rounded-md px-3 text-sm bg-white appearance-none cursor-pointer"
                    >
                      {MAJORS_DATA.map((m) => (
                        <option key={m.name} value={m.name}>{m.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Format */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Format</Label>
                    <div className="flex gap-1.5 bg-cream/60 p-1 rounded-xl">
                      {FORMATS.map((fmt) => (
                        <button
                          key={fmt}
                          onClick={() => updateField('format', fmt)}
                          className={`
                            flex-1 py-2 rounded-lg text-xs font-medium transition-all duration-200
                            ${form.format === fmt
                              ? 'bg-white text-teal shadow-sm'
                              : 'text-muted-foreground hover:text-charcoal hover:bg-white/50'
                            }
                          `}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* University */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Universitas</Label>
                    <select
                      value={form.university}
                      onChange={(e) => updateField('university', e.target.value)}
                      className="premium-input w-full h-9 rounded-md px-3 text-sm bg-white appearance-none cursor-pointer"
                    >
                      {UNIVERSITIES.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Harga (Rp)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">Rp</span>
                      <Input
                        type="number"
                        value={form.price}
                        onChange={(e) => updateField('price', e.target.value)}
                        placeholder="149000"
                        className="premium-input pl-10"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="sm:col-span-2 space-y-2">
                    <Label className="text-sm font-medium">Deskripsi</Label>
                    <Textarea
                      value={form.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      placeholder="Jelaskan isi dan keunggulan templat ini..."
                      className="premium-input min-h-[80px] resize-none"
                    />
                  </div>

                  {/* File Upload */}
                  <div className="sm:col-span-2 space-y-2">
                    <Label className="text-sm font-medium">File Templat</Label>
                    <UploadZone />
                  </div>
                </div>

                {/* Preview */}
                <TemplatePreview form={form} />

                {/* Submit */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    className="flex-1 border-border/60 hover:bg-cream transition-colors"
                    onClick={onClose}
                  >
                    Batal
                  </Button>
                  <Button className="flex-1 bg-teal hover:bg-teal-dark text-white font-semibold shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200">
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Templat
                  </Button>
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

export function AdminTemplat() {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Kelola Templat</h1>
          <p className="text-sm text-muted-foreground mt-1">{TEMPLATES_DATA.length} templat tersedia</p>
        </div>
        <Button
          className="bg-teal hover:bg-teal-dark text-white font-semibold text-sm shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200"
          onClick={() => setAddOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" /> Tambah Templat
        </Button>
      </div>

      <Card className="dash-card overflow-hidden">
        <CardContent className="p-0">
          {/* Mobile & Tablet cards */}
          <div className="lg:hidden p-4 space-y-3">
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

          {/* Desktop table */}
          <Table className="hidden lg:table">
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

      {/* Add Template Dialog */}
      <AddTemplateDialog open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}