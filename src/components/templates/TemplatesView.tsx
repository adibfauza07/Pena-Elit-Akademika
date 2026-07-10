'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { TEMPLATES_DATA, MAJORS_DATA, UNIVERSITIES } from '@/data/mock-data';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, FileText, Download, Star, BookOpen, GraduationCap, X, Sparkles, Flame, Eye } from 'lucide-react';

const CATEGORIES = ['Semua', 'Skripsi', 'Tesis', 'Disertasi'];

function getTemplateBadge(t: typeof TEMPLATES_DATA[0]) {
  if (t.downloads >= 250) return { label: 'Terlaris', icon: Flame, variant: 'bg-gradient-to-r from-gold to-gold-light text-white shadow-md shadow-gold/20' as const };
  if (t.rating >= 4.8) return { label: 'Baru', icon: Sparkles, variant: 'bg-gradient-to-r from-teal to-teal-light text-white shadow-md shadow-teal/20' as const };
  return null;
}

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
        {/* Header with texture */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 texture-overlay rounded-2xl bg-gradient-to-br from-cream to-white p-8 lg:p-10 border border-border/30 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-teal-gradient flex items-center justify-center shadow-lg shadow-teal/20">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Templat Skripsi</h1>
            </div>
          </div>
          <p className="text-muted-foreground text-sm lg:text-base max-w-2xl">Temukan templat skripsi siap pakai untuk jurusan Anda. Format Sempurna, Tinggal Ganti Nama.</p>
          {/* Subtle decorative elements */}
          <div className="absolute top-4 right-6 w-24 h-24 rounded-full bg-teal/5 blur-2xl" />
          <div className="absolute bottom-4 right-20 w-16 h-16 rounded-full bg-gold/5 blur-xl" />
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="flex items-center gap-2 mb-4 overflow-x-auto pb-2 scrollbar-none">
          <Filter className="w-4 h-4 text-teal shrink-0" />
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`filter-pill rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-all ${
                category === c
                  ? 'filter-pill-active'
                  : 'bg-white text-charcoal-light hover:bg-cream border border-border/60 hover:border-teal/30'
              }`}
            >
              {c}
              {category === c && <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-white/80" />}
            </button>
          ))}
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-border/40 p-4 lg:p-5 mb-8 shadow-sm">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Cari templat..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 rounded-xl border-border/60 focus:border-teal focus:ring-teal/20" />
            </div>
            {/*
              Select filters removed in favor of pills for categories.
              Still keeping major & university selects below for granular filtering.
            */}
            <div className="relative">
              <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none z-10" />
              <select
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="w-full h-9 pl-9 pr-8 rounded-xl border border-border/60 bg-white text-sm text-charcoal appearance-none cursor-pointer focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition-all"
              >
                <option value="all">Semua Jurusan</option>
                {allMajors.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-3.5 h-3.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full h-9 pl-9 pr-8 rounded-xl border border-border/60 bg-white text-sm text-charcoal appearance-none cursor-pointer focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition-all"
              >
                <option value="all">Semua Universitas</option>
                {allUnis.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-3.5 h-3.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
            <div className="flex items-center justify-center h-9">
              <span className="text-xs text-muted-foreground bg-cream/80 px-3 py-1 rounded-full">{filtered.length} templat ditemukan</span>
            </div>
          </div>
        </motion.div>

        {/* Template Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((t, i) => {
              const badge = getTemplateBadge(t);
              return (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04, duration: 0.35 }}
                >
                  <Card
                    className="template-card cursor-pointer group h-full flex flex-col bg-white"
                    onClick={() => setSelectedTemplate(t)}
                  >
                    {/* Cover with improved gradient */}
                    <div className="relative h-44 rounded-t-xl flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-teal/8 via-teal/4 to-gold/8 group-hover:from-teal/15 group-hover:via-teal/8 group-hover:to-gold/12 transition-all duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                      <FileText className="w-14 h-14 text-teal/20 group-hover:text-teal/35 group-hover:scale-110 transition-all duration-500 relative z-10" />
                      <Badge className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-charcoal text-[10px] shadow-sm border border-border/30 z-10">
                        {t.format}
                      </Badge>
                      <Badge className="absolute top-3 left-3 bg-teal/90 backdrop-blur-sm text-white text-[10px] z-10">
                        {t.category}
                      </Badge>
                      {badge && (
                        <motion.div
                          initial={{ scale: 0, x: -10 }}
                          animate={{ scale: 1, x: 0 }}
                          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                          className="absolute bottom-3 left-3 z-10"
                        >
                          <Badge className={`${badge.variant} text-[10px] gap-1 px-2.5 py-0.5`}>
                            <badge.icon className="w-3 h-3" />
                            {badge.label}
                          </Badge>
                        </motion.div>
                      )}
                    </div>
                    <CardContent className="p-4 flex-1 flex flex-col">
                      <h3 className="font-semibold text-sm text-charcoal line-clamp-2 mb-2 group-hover:text-teal-dark transition-colors duration-300 leading-snug">
                        {t.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <Badge variant="secondary" className="text-[10px] bg-teal/5 text-teal-dark border-teal/10">{t.major}</Badge>
                        <Badge variant="outline" className="text-[10px] border-border/60">{t.specialization}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-1 leading-relaxed">{t.description}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-border/30">
                        <div>
                          <span className="text-lg font-bold text-charcoal">Rp{(t.price / 1000).toFixed(0)}k</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <div className="flex items-center gap-0.5">
                            <Star className="w-3 h-3 text-gold fill-gold" />
                            <span className="font-medium text-charcoal-light">{t.rating}</span>
                          </div>
                          <span className="text-border">|</span>
                          <div className="flex items-center gap-0.5">
                            <Download className="w-3 h-3" />
                            <span>{t.downloads}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-24"
            >
              <div className="w-20 h-20 rounded-full bg-cream mx-auto mb-6 flex items-center justify-center border border-border/40">
                <div className="w-14 h-14 rounded-full bg-cream-dark flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-teal/30" />
                </div>
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">Tidak Ada Templat Ditemukan</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-6">Coba ubah filter pencarian Anda untuk menemukan templat yang lebih sesuai.</p>
              <Button
                variant="outline"
                onClick={() => { setSearch(''); setCategory('Semua'); setMajor('all'); setUniversity('all'); }}
                className="rounded-xl border-teal/30 text-teal hover:bg-teal/5"
              >
                Reset Filter
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Template Detail Dialog */}
      <Dialog open={!!selectedTemplate} onOpenChange={() => setSelectedTemplate(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-2xl border-border/40 shadow-2xl">
          {selectedTemplate && (
            <>
              {/* Gradient Header */}
              <div className="bg-gradient-to-br from-teal via-teal-dark to-teal-dark/90 p-6 lg:p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <DialogHeader className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-white/20 backdrop-blur-sm text-white text-[10px] border-0">{selectedTemplate.category}</Badge>
                    <Badge className="bg-white/20 backdrop-blur-sm text-white text-[10px] border-0">{selectedTemplate.format}</Badge>
                  </div>
                  <DialogTitle className="font-serif text-xl lg:text-2xl text-white leading-tight">{selectedTemplate.title}</DialogTitle>
                  <DialogDescription className="text-white/70 mt-1">{selectedTemplate.university}</DialogDescription>
                </DialogHeader>
              </div>

              <div className="p-6 lg:p-8 space-y-6">
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-teal/10 text-teal-dark border-teal/20 hover:bg-teal/15">{selectedTemplate.major}</Badge>
                  <Badge variant="outline" className="border-border/50">{selectedTemplate.specialization}</Badge>
                </div>
                <p className="text-sm text-charcoal-light leading-relaxed">{selectedTemplate.description}</p>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-4 bg-cream/80 rounded-xl border border-border/30">
                    <p className="text-xl font-bold text-teal">{selectedTemplate.samplePages}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Halaman</p>
                  </div>
                  <div className="text-center p-4 bg-cream/80 rounded-xl border border-border/30">
                    <p className="text-xl font-bold text-gold flex items-center justify-center gap-1.5">
                      <Star className="w-4 h-4 fill-gold" />{selectedTemplate.rating}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">Rating</p>
                  </div>
                  <div className="text-center p-4 bg-cream/80 rounded-xl border border-border/30">
                    <p className="text-xl font-bold text-charcoal">{selectedTemplate.downloads}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Downloads</p>
                  </div>
                </div>

                {/* What You Get */}
                <div className="bg-gradient-to-br from-teal/5 to-cream rounded-xl p-5 border border-teal/10">
                  <h4 className="font-semibold text-sm text-charcoal mb-3 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-teal/10 flex items-center justify-center">
                      <FileText className="w-3.5 h-3.5 text-teal" />
                    </div>
                    Yang Anda Dapatkan:
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2 text-sm text-charcoal-light">
                    {['Cover & Lembar Pengesahan', 'Abstrak (ID & EN)', 'Bab 1 - Pendahuluan', 'Bab 2 - Tinjauan Pustaka', 'Bab 3 - Metodologi', 'Bab 4 - Hasil & Pembahasan', 'Bab 5 - Penutup', 'Daftar Pustaka', 'Lampiran'].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-teal to-teal-light shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <Button className="flex-1 bg-teal-gradient hover:opacity-90 text-white py-5 rounded-xl shadow-lg shadow-teal/20 transition-all hover:shadow-xl hover:shadow-teal/25">
                    <Download className="w-4 h-4 mr-2" />Pesan Sekarang - Rp{(selectedTemplate.price / 1000).toFixed(0)}k
                  </Button>
                  <Button variant="outline" className="rounded-xl border-border/50 hover:border-gold hover:text-gold px-5 transition-all">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}