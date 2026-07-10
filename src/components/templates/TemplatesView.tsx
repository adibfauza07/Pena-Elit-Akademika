'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { TEMPLATES_DATA, MAJORS_DATA, UNIVERSITIES } from '@/data/mock-data';
import { motion } from 'framer-motion';
import { Search, Filter, FileText, Download, Star, BookOpen, GraduationCap, X } from 'lucide-react';

const CATEGORIES = ['Semua', 'Skripsi', 'Tesis', 'Disertasi'];

export function TemplatesView() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [major, setMajor] = useState('all');
  const [university, setUniversity] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState<typeof TEMPLATES_DATA[0] | null>(null);

  const filtered = TEMPLATES_DATA.filter((t) => {
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== 'Semua' && t.category !== category) return false;
    if (major !== 'all' && t.major !== major) return false;
    if (university !== 'all' && t.university !== university) return false;
    return true;
  });

  const allMajors = [...new Set(TEMPLATES_DATA.map((t) => t.major))];
  const allUnis = [...new Set(TEMPLATES_DATA.map((t) => t.university))];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-2">Templat Skripsi</h1>
          <p className="text-muted-foreground">Temukan templat skripsi siap pakai untuk jurusan Anda. Format Sempurna, Tinggal Ganti Nama.</p>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-border/50 p-4 lg:p-6 mb-8 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-teal" />
            <span className="text-sm font-medium text-charcoal">Filter & Pencarian</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Cari templat..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={major} onValueChange={setMajor}>
              <SelectTrigger><SelectValue placeholder="Jurusan" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Jurusan</SelectItem>
                {allMajors.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={university} onValueChange={setUniversity}>
              <SelectTrigger><SelectValue placeholder="Universitas" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Universitas</SelectItem>
                {allUnis.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="mt-3 text-xs text-muted-foreground">{filtered.length} templat ditemukan</div>
        </motion.div>

        {/* Template Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card
                className="card-premium cursor-pointer group h-full flex flex-col"
                onClick={() => setSelectedTemplate(t)}
              >
                {/* Cover placeholder */}
                <div className="relative h-40 bg-gradient-to-br from-teal/10 to-cream rounded-t-xl flex items-center justify-center overflow-hidden">
                  <FileText className="w-12 h-12 text-teal/30 group-hover:scale-110 transition-transform" />
                  <Badge className="absolute top-3 right-3 bg-white/90 text-charcoal text-[10px] shadow-sm">
                    {t.format}
                  </Badge>
                  <Badge className="absolute top-3 left-3 bg-teal text-white text-[10px]">
                    {t.category}
                  </Badge>
                </div>
                <CardContent className="p-4 flex-1 flex flex-col">
                  <h3 className="font-semibold text-sm text-charcoal line-clamp-2 mb-2 group-hover:text-teal transition-colors">
                    {t.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-[10px]">{t.major}</Badge>
                    <Badge variant="outline" className="text-[10px]">{t.specialization}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-1">{t.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <div>
                      <span className="text-lg font-bold text-charcoal">Rp{(t.price / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="w-3 h-3 text-gold fill-gold" />
                      {t.rating}
                      <span className="mx-1">&middot;</span>
                      <Download className="w-3 h-3" />
                      {t.downloads}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">Tidak ada templat yang cocok dengan filter Anda.</p>
          </div>
        )}
      </div>

      {/* Template Detail Dialog */}
      <Dialog open={!!selectedTemplate} onOpenChange={() => setSelectedTemplate(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedTemplate && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-xl">{selectedTemplate.title}</DialogTitle>
                <DialogDescription>{selectedTemplate.university}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="flex flex-wrap gap-2">
                  <Badge>{selectedTemplate.category}</Badge>
                  <Badge variant="secondary">{selectedTemplate.major}</Badge>
                  <Badge variant="outline">{selectedTemplate.specialization}</Badge>
                </div>
                <p className="text-sm text-charcoal-light leading-relaxed">{selectedTemplate.description}</p>
                <div className="grid grid-cols-3 gap-4 p-4 bg-cream rounded-xl">
                  <div className="text-center">
                    <p className="text-lg font-bold text-teal">{selectedTemplate.samplePages}</p>
                    <p className="text-xs text-muted-foreground">Halaman</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-gold flex items-center justify-center gap-1">
                      <Star className="w-4 h-4 fill-gold" />{selectedTemplate.rating}
                    </p>
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-charcoal">{selectedTemplate.downloads}</p>
                    <p className="text-xs text-muted-foreground">Downloads</p>
                  </div>
                </div>
                <div className="bg-teal/5 rounded-xl p-4">
                  <h4 className="font-semibold text-sm text-charcoal mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-teal" />Yang Anda Dapatkan:
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-1.5 text-sm text-charcoal-light">
                    {['Cover & Lembar Pengesahan', 'Abstrak (ID & EN)', 'Bab 1 - Pendahuluan', 'Bab 2 - Tinjauan Pustaka', 'Bab 3 - Metodologi', 'Bab 4 - Hasil & Pembahasan', 'Bab 5 - Penutup', 'Daftar Pustaka', 'Lampiran'].map((item) => (
                      <li key={item} className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-teal" />{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button className="flex-1 bg-teal hover:bg-teal-dark text-white">
                    <Download className="w-4 h-4 mr-2" />Pesan Sekarang - Rp{(selectedTemplate.price / 1000).toFixed(0)}k
                  </Button>
                  <Button variant="outline">Simpan</Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}