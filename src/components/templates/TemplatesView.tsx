'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { TEMPLATES_DATA, MAJORS_DATA, UNIVERSITIES } from '@/data/mock-data';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, FileText, Download, Star, BookOpen, GraduationCap, Sparkles, Flame, Eye, ListTree, ChevronRight, Type, AlignLeft, Image as ImageIcon, Table, Hash, FileCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';
import { toast } from 'sonner';

const CATEGORIES = ['Semua', 'Skripsi', 'Tesis', 'Disertasi'];

function getTemplateBadge(t: typeof TEMPLATES_DATA[0]) {
  if (t.downloads >= 250) return { label: 'Terlaris', icon: Flame, variant: 'bg-gradient-to-r from-gold to-gold-light text-white shadow-md shadow-gold/20' as const };
  if (t.rating >= 4.8) return { label: 'Baru', icon: Sparkles, variant: 'bg-gradient-to-r from-teal to-teal-light text-white shadow-md shadow-teal/20' as const };
  return null;
}

// ---------------------------------------------------------------------------
// Template Preview Data
// ---------------------------------------------------------------------------

interface ChapterPreview {
  id: string;
  number: string;
  title: string;
  sections: { title: string; lines: string[] }[];
}

function getChapterPreviews(title: string): ChapterPreview[] {
  // Generate context-aware chapter previews based on template title
  const isManajemen = title.toLowerCase().includes('manajemen');
  const isTeknik = title.toLowerCase().includes('teknik');
  const isPsikologi = title.toLowerCase().includes('psikologi');

  const bab1Subtitle = isTeknik
    ? 'Latar Belakang Masalah, Rumusan Masalah, Tujuan & Manfaat Penelitian'
    : isPsikologi
      ? 'Latar Belakang, Rumusan Masalah, Tujuan Penelitian, Manfaat & Batasan'
      : 'Latar Belakang Masalah, Rumusan Masalah, Tujuan & Manfaat Penelitian';

  const bab2Subtitle = isTeknik
    ? 'Kajian Pustaka, Kerangka Teori, Kerangka Konseptual, Hipotesis'
    : isPsikologi
      ? 'Kajian Teori, Kajian Empiris, Kerangka Pemikiran, Hipotesis'
      : 'Kajian Pustaka, Kerangka Teori, Kerangka Konseptual, Hipotesis Penelitian';

  const bab3Subtitle = isTeknik
    ? 'Jenis & Desain Penelitian, Populasi & Sampel, Teknik Pengumpulan Data'
    : isPsikologi
      ? 'Jenis Penelitian, Subjek & Populasi, Teknik Sampling, Instrumen Penelitian'
      : 'Jenis & Pendekatan Penelitian, Populasi & Sampel, Teknik Pengumpulan Data';

  return [
    {
      id: 'ch1',
      number: 'I',
      title: 'Pendahuluan',
      sections: [
        {
          title: '1.1 Latar Belakang Masalah',
          lines: [
            'Penelitian ini dilatarbelakangi oleh kebutuhan akan…',
            'Berdasarkan data dari [sumber], terdapat permasalahan yang…',
            'Oleh karena itu, peneliti tertarik untuk mengkaji lebih lanjut…',
            '[Placeholder untuk paragraf latar belakang Anda]',
          ],
        },
        {
          title: '1.2 Rumusan Masalah',
          lines: [
            '1. Bagaimana pengaruh … terhadap … ?',
            '2. Apakah terdapat perbedaan … antara … ?',
            '3. Faktor-faktor apa saja yang mempengaruhi … ?',
          ],
        },
        {
          title: '1.3 Tujuan Penelitian',
          lines: [
            '1. Menganalisis pengaruh … terhadap …',
            '2. Mengidentifikasi perbedaan … antara …',
            '3. Menentukan faktor-faktor yang mempengaruhi …',
          ],
        },
        {
          title: '1.4 Manfaat Penelitian',
          lines: [
            'Secara teoritis, penelitian ini diharapkan dapat…',
            'Secara praktis, hasil penelitian ini dapat memberikan…',
          ],
        },
      ],
    },
    {
      id: 'ch2',
      number: 'II',
      title: 'Tinjauan Pustaka',
      sections: [
        {
          title: '2.1 Landasan Teori',
          lines: [
            '2.1.1 Teori [Nama Teori Pertama]',
            '   Menurut [Penulis, Tahun], teori ini menjelaskan bahwa…',
            '',
            '2.1.2 Teori [Nama Teori Kedua]',
            '   [Penulis, Tahun] mendefinisikan konsep ini sebagai…',
            '',
            '2.1.3 Penelitian Terdahulu',
            '   Berbagai penelitian sebelumnya telah membahas…',
          ],
        },
        {
          title: '2.2 Kerangka Pemikiran',
          lines: [
            'Berdasarkan teori dan penelitian terdahulu, kerangka pemikiran penelitian ini dapat digambarkan sebagai berikut…',
            '[Diagram kerangka pemikiran — lihat Gambar 2.1]',
          ],
        },
        {
          title: '2.3 Hipotesis Penelitian',
          lines: [
            'H1: Terdapat pengaruh positif dan signifikan … terhadap …',
            'H2: Terdapat perbedaan yang signifikan … antara …',
            'H3: … berpengaruh terhadap …',
          ],
        },
      ],
    },
    {
      id: 'ch3',
      number: 'III',
      title: 'Metodologi Penelitian',
      sections: [
        {
          title: '3.1 Jenis dan Pendekatan Penelitian',
          lines: [
            'Penelitian ini menggunakan pendekatan [kuantitatif/kualitatif/mixed-method] dengan jenis penelitian [deskriptif/eksploratif/eksplanatif]…',
          ],
        },
        {
          title: '3.2 Populasi dan Sampel',
          lines: [
            'Populasi dalam penelitian ini adalah…',
            'Teknik pengambilan sampel menggunakan [purposive/sampel acak/kluster]…',
            'Berdasarkan perhitungan [formula], diperoleh sampel sebanyak … responden.',
          ],
        },
        {
          title: '3.3 Teknik Pengumpulan Data',
          lines: [
            'Data primer dikumpulkan melalui: kuesioner, wawancara, observasi.',
            'Data sekunder diperoleh dari: dokumen, laporan, publikasi.',
          ],
        },
        {
          title: '3.4 Teknik Analisis Data',
          lines: [
            'Data yang telah terkumpul dianalisis menggunakan…',
            'Uji validitas dan reliabilitas instrumen dilakukan terlebih dahulu…',
            'Analisis [regresi/korelasi/uji-t/ANOVA] digunakan untuk menguji hipotesis.',
          ],
        },
      ],
    },
    {
      id: 'ch4',
      number: 'IV',
      title: 'Hasil dan Pembahasan',
      sections: [
        {
          title: '4.1 Deskripsi Responden',
          lines: [
            'Responden penelitian ini berjumlah … orang yang terdiri dari…',
            '[Tabel 4.1 — Karakteristik Responden]',
            'Berdasarkan tabel di atas, mayoritas responden berjenis kelamin…',
          ],
        },
        {
          title: '4.2 Hasil Penelitian',
          lines: [
            '4.2.1 Uji Validitas dan Reliabilitas',
            '   Seluruh item instrumen dinyatakan valid dengan r hitung > r tabel…',
            '',
            '4.2.2 Hasil Analisis Utama',
            '   [Tabel 4.2 — Hasil Analisis Regresi/Korelasi]',
            '   Berdasarkan hasil analisis, diperoleh nilai…',
          ],
        },
        {
          title: '4.3 Pembahasan',
          lines: [
            'Hasil penelitian menunjukkan bahwa …',
            'Temuan ini sejalan dengan penelitian [Penulis, Tahun] yang menyatakan…',
            'Namun berbeda dengan [Penulis, Tahun] yang menemukan…',
            '[Analisis dan interpretasi mendalam]',
          ],
        },
      ],
    },
    {
      id: 'ch5',
      number: 'V',
      title: 'Penutup',
      sections: [
        {
          title: '5.1 Kesimpulan',
          lines: [
            'Berdasarkan hasil penelitian dan pembahasan, dapat disimpulkan bahwa:',
            '1. … memiliki pengaruh yang signifikan terhadap …',
            '2. Terdapat perbedaan yang … antara kelompok …',
            '3. Faktor utama yang mempengaruhi … adalah …',
          ],
        },
        {
          title: '5.2 Saran',
          lines: [
            'Berdasarkan kesimpulan di atas, peneliti menyarankan:',
            '1. Bagi pihak … : disarankan untuk …',
            '2. Bagi peneliti selanjutnya: dapat memperdalam …',
            '3. Bagi institusi … : perlu mempertimbangkan …',
          ],
        },
      ],
    },
  ];
}

// ---------------------------------------------------------------------------
// Template Preview Component
// ---------------------------------------------------------------------------

function TemplatePreview({ templateTitle }: { templateTitle: string }) {
  const chapters = getChapterPreviews(templateTitle);
  const [activeChapter, setActiveChapter] = useState('ch1');
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Scroll active chapter into view
  const scrollToChapter = (id: string) => {
    setActiveChapter(id);
    const el = contentRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Track which chapter is visible via IntersectionObserver
  useEffect(() => {
    const ids = chapters.map((c) => c.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = contentRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [chapters]);

  return (
    <div className="flex gap-0 h-[50vh] sm:h-[60vh] min-h-[300px] sm:min-h-[400px] max-h-[600px]">
      {/* TOC Sidebar */}
      <div className="hidden sm:flex w-56 shrink-0 border-r border-border/60 bg-cream/40 flex-col">
        <div className="p-3 border-b border-border/40">
          <div className="flex items-center gap-2 text-xs font-semibold text-charcoal">
            <ListTree className="w-3.5 h-3.5 text-teal" />
            Daftar Isi
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-0.5">
            {/* Front matter items */}
            {[
              { id: 'cover', label: 'Cover', icon: FileText },
              { id: 'abstrak', label: 'Abstrak', icon: Type },
              { id: 'daftarisi', label: 'Daftar Isi', icon: ListTree },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveChapter(item.id)}
                className={cn(
                  'flex items-center gap-2 w-full text-left text-[11px] px-2.5 py-1.5 rounded-lg transition-colors',
                  activeChapter === item.id
                    ? 'bg-teal/10 text-teal font-medium'
                    : 'text-muted-foreground hover:text-charcoal hover:bg-cream'
                )}
              >
                <item.icon className="w-3 h-3 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            ))}

            <Separator className="my-2" />

            {/* Chapters */}
            {chapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => scrollToChapter(ch.id)}
                className={cn(
                  'flex items-center gap-2 w-full text-left text-[11px] px-2.5 py-1.5 rounded-lg transition-colors',
                  activeChapter === ch.id
                    ? 'bg-teal/10 text-teal font-medium'
                    : 'text-charcoal-light hover:text-charcoal hover:bg-cream'
                )}
              >
                <span className="w-5 h-5 rounded-md bg-cream flex items-center justify-center text-[10px] font-bold shrink-0 border border-border/40">
                  {ch.number}
                </span>
                <span className="truncate">{ch.title}</span>
              </button>
            ))}

            <Separator className="my-2" />

            {/* Back matter */}
            {[
              { id: 'daftar-pustaka', label: 'Daftar Pustaka', icon: BookOpen },
              { id: 'lampiran', label: 'Lampiran', icon: FileCheck },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveChapter(item.id)}
                className={cn(
                  'flex items-center gap-2 w-full text-left text-[11px] px-2.5 py-1.5 rounded-lg transition-colors',
                  activeChapter === item.id
                    ? 'bg-teal/10 text-teal font-medium'
                    : 'text-muted-foreground hover:text-charcoal hover:bg-cream'
                )}
              >
                <item.icon className="w-3 h-3 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto">
        <ScrollArea className="h-full">
          <div className="p-4 sm:p-6 space-y-6 max-w-2xl mx-auto">
            {/* Cover mock */}
            <div ref={(el) => { contentRefs.current['cover'] = el; }} id="cover">
              <div className="border border-border/40 rounded-xl p-8 sm:p-12 bg-white text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-teal/10 flex items-center justify-center mx-auto">
                  <GraduationCap className="w-8 h-8 text-teal" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Skripsi</p>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-charcoal leading-tight">
                    {templateTitle}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-3">
                    [Nama Penulis]<br />
                    Program Studi [Nama Prodi]<br />
                    [Nama Universitas]<br />
                    2025
                  </p>
                </div>
                <div className="pt-4 border-t border-dashed border-border/60">
                  <p className="text-[10px] text-muted-foreground italic">Halaman sampul templat — ganti dengan informasi Anda</p>
                </div>
              </div>
            </div>

            {/* Abstrak mock */}
            <div ref={(el) => { contentRefs.current['abstrak'] = el; }} id="abstrak">
              <div className="border border-border/40 rounded-xl p-6 bg-white space-y-3">
                <h3 className="font-serif text-base font-bold text-charcoal flex items-center gap-2">
                  <Type className="w-4 h-4 text-teal" />
                  Abstrak
                </h3>
                <div className="space-y-2 text-sm text-charcoal-light leading-relaxed">
                  <p>
                    <span className="font-medium text-muted-foreground text-xs uppercase tracking-wider">ID:</span>{' '}
                    Penelitian ini bertujuan untuk menganalisis [topik penelitian] dalam konteks [konteks]. Metode yang digunakan adalah [metode] dengan sampel sebanyak [n] responden.
                  </p>
                  <p>
                    <span className="font-medium text-muted-foreground text-xs uppercase tracking-wider">EN:</span>{' '}
                    This study aims to analyze [research topic] in the context of [context]. The method used is [method] with a sample of [n] respondents.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="text-[10px] bg-cream px-2 py-0.5 rounded-md text-muted-foreground">Kata Kunci: placeholder, penelitian, analisis</span>
                </div>
              </div>
            </div>

            {/* Chapters with Accordion */}
            {chapters.map((chapter, chIdx) => (
              <motion.div
                key={chapter.id}
                ref={(el) => { contentRefs.current[chapter.id] = el; }}
                id={chapter.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: chIdx * 0.05, duration: 0.3 }}
              >
                <Accordion type="multiple" defaultValue={['ch1']} className="border border-border/40 rounded-xl overflow-hidden bg-white">
                  <AccordionItem value={chapter.id} className="border-0">
                    <AccordionTrigger className="px-4 sm:px-5 py-3.5 hover:no-underline hover:bg-cream/50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-teal/10 text-teal flex items-center justify-center text-xs font-bold shrink-0 group-hover:bg-teal/15 transition-colors">
                          {chapter.number}
                        </span>
                        <div className="text-left">
                          <p className="text-sm font-semibold text-charcoal">Bab {chapter.number} — {chapter.title}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{chapter.sections.length} sub-bab</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 sm:px-5 pb-4">
                      <div className="space-y-3 pl-11">
                        {chapter.sections.map((section, sIdx) => (
                          <motion.div
                            key={sIdx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: sIdx * 0.06 }}
                            className="space-y-1.5"
                          >
                            <h4 className="text-xs font-semibold text-charcoal flex items-center gap-2">
                              <ChevronRight className="w-3 h-3 text-teal" />
                              {section.title}
                            </h4>
                            <div className="ml-5 pl-3 border-l-2 border-teal/10 space-y-0.5">
                              {section.lines.map((line, lIdx) => (
                                <p
                                  key={lIdx}
                                  className={cn(
                                    'text-[11px] leading-relaxed',
                                    line === '' ? 'h-2' : 'text-charcoal-light'
                                  )}
                                >
                                  {line || '\u00A0'}
                                </p>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                        <div className="pt-2 flex items-center gap-3 text-[10px] text-muted-foreground">
                          <span className="flex items-center gap-1"><AlignLeft className="w-3 h-3" /> {Math.floor(Math.random() * 5 + 3)} halaman</span>
                          <span className="flex items-center gap-1"><Table className="w-3 h-3" /> {Math.floor(Math.random() * 2 + 1)} tabel</span>
                          <span className="flex items-center gap-1"><ImageIcon className="w-3 h-3" /> {Math.floor(Math.random() * 2)} gambar</span>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </motion.div>
            ))}

            {/* Daftar Pustaka mock */}
            <div ref={(el) => { contentRefs.current['daftar-pustaka'] = el; }} id="daftar-pustaka">
              <div className="border border-border/40 rounded-xl p-6 bg-white space-y-3">
                <h3 className="font-serif text-base font-bold text-charcoal flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-teal" />
                  Daftar Pustaka
                </h3>
                <div className="space-y-2 pl-2">
                  {[
                    'Sugiyono. (2022). Metode Penelitian Kuantitatif, Kualitatif, dan R&D. Bandung: Alfabeta.',
                    '[Penulis]. (2023). [Judul Artikel]. [Nama Jurnal], [Volume]([Nomor]), [Halaman].',
                    '[Penulis]. (2022). [Judul Buku]. [Kota]: [Penerbit].',
                    '…dan referensi lainnya sesuai gaya sitasi APA / IEEE / yang ditentukan universitas.',
                  ].map((ref, idx) => (
                    <p key={idx} className="text-[11px] text-charcoal-light leading-relaxed flex gap-2">
                      <span className="text-muted-foreground shrink-0">{idx + 1}.</span>
                      {ref}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Lampiran mock */}
            <div ref={(el) => { contentRefs.current['lampiran'] = el; }} id="lampiran">
              <div className="border border-border/40 rounded-xl p-6 bg-white space-y-3">
                <h3 className="font-serif text-base font-bold text-charcoal flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-teal" />
                  Lampiran
                </h3>
                <div className="space-y-2">
                  {[
                    'Lampiran 1: Kuesioner Penelitian',
                    'Lampiran 2: Data Mentah Responden',
                    'Lampiran 3: Hasil Uji Validitas & Reliabilitas',
                    'Lampiran 4: Output Analisis [SPSS / Software]',
                    'Lampiran 5: Dokumentasi Pendukung',
                  ].map((lamp, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-charcoal-light py-1.5 px-3 rounded-lg hover:bg-cream transition-colors">
                      <Hash className="w-3 h-3 text-teal shrink-0" />
                      {lamp}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function TemplatesView() {
  const { user, startCheckout, setView } = useAppStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [major, setMajor] = useState('all');
  const [university, setUniversity] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState<typeof TEMPLATES_DATA[0] | null>(null);
  const [detailTab, setDetailTab] = useState('detail');

  const handlePurchase = (template: typeof TEMPLATES_DATA[0]) => {
    if (!user) {
      toast.error('Silakan login terlebih dahulu untuk melakukan pemesanan.');
      setView('login');
      return;
    }
    startCheckout({
      type: 'template',
      id: template.id,
      name: template.title,
      price: template.price,
      details: { category: template.category, major: template.major, university: template.university, format: template.format },
    });
  };

  const filtered = TEMPLATES_DATA.filter((t) => {
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== 'Semua' && t.category !== category) return false;
    if (major !== 'all' && t.major !== major) return false;
    if (university !== 'all' && t.university !== university) return false;
    return true;
  });

  const allMajors = [...new Set(TEMPLATES_DATA.map((t) => t.major))];
  const allUnis = [...new Set(TEMPLATES_DATA.map((t) => t.university))];

  // No effect needed — tab resets when selecting a template via onClick

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with texture */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 texture-overlay rounded-2xl bg-gradient-to-br from-cream to-white p-5 sm:p-8 lg:p-10 border border-border/30 shadow-sm relative overflow-hidden">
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
          <div className="hidden sm:block absolute top-4 right-6 w-24 h-24 rounded-full bg-teal/5 blur-2xl" />
          <div className="hidden sm:block absolute bottom-4 right-20 w-16 h-16 rounded-full bg-gold/5 blur-xl" />
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="flex items-center gap-2 mb-4 overflow-x-auto pb-2 scrollbar-none after:content-[''] after:shrink-0 after:w-4 after:bg-gradient-to-r after:from-transparent after:to-white after:sticky after:right-0"
        >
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
                    onClick={() => { setSelectedTemplate(t); setDetailTab('detail'); }}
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
        <DialogContent className="w-full h-full sm:max-w-3xl sm:max-h-[85vh] sm:rounded-2xl overflow-hidden p-0 gap-0 rounded-none sm:rounded-2xl border-border/40 shadow-2xl flex flex-col">
          {selectedTemplate && (
            <>
              {/* Gradient Header */}
              <div className="bg-gradient-to-br from-teal via-teal-dark to-teal-dark/90 p-4 sm:p-6 lg:p-8 relative overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <DialogHeader className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-white/20 backdrop-blur-sm text-white text-[10px] border-0">{selectedTemplate.category}</Badge>
                    <Badge className="bg-white/20 backdrop-blur-sm text-white text-[10px] border-0">{selectedTemplate.format}</Badge>
                  </div>
                  <DialogTitle className="font-serif text-base sm:text-xl lg:text-2xl text-white leading-tight">{selectedTemplate.title}</DialogTitle>
                  <DialogDescription className="text-white/70 mt-1">{selectedTemplate.university}</DialogDescription>
                </DialogHeader>
              </div>

              {/* Tabs */}
              <Tabs value={detailTab} onValueChange={setDetailTab} className="flex-1 flex flex-col min-h-0">
                <div className="px-4 sm:px-6 pt-4 pb-0 shrink-0 border-b border-border/40">
                  <TabsList className="bg-cream/80 h-9">
                    <TabsTrigger value="detail" className="text-xs gap-1.5 px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                      <FileText className="w-3.5 h-3.5" />
                      Detail
                    </TabsTrigger>
                    <TabsTrigger value="preview" className="text-xs gap-1.5 px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Detail Tab */}
                <TabsContent value="detail" className="flex-1 overflow-y-auto mt-0">
                  <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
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
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <Button onClick={() => { handlePurchase(selectedTemplate); setSelectedTemplate(null); }} className="flex-1 bg-teal-gradient hover:opacity-90 text-white py-5 rounded-xl shadow-lg shadow-teal/20 transition-all hover:shadow-xl hover:shadow-teal/25 min-h-[44px]">
                        <Download className="w-4 h-4 mr-2" />Pesan Sekarang - Rp{(selectedTemplate.price / 1000).toFixed(0)}k
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-xl border-border/50 hover:border-gold hover:text-gold px-5 transition-all min-h-[44px] min-w-[44px]"
                        onClick={() => setDetailTab('preview')}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                {/* Preview Tab */}
                <TabsContent value="preview" className="flex-1 min-h-0 mt-0">
                  <div className="flex flex-col h-full">
                    {/* Preview toolbar */}
                    <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-cream/60 border-b border-border/30 shrink-0 gap-2">
                      <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-muted-foreground min-w-0">
                        <Eye className="w-3.5 h-3.5 text-teal shrink-0" />
                        <span className="truncate hidden sm:inline">Preview Templat</span>
                        <span className="truncate sm:hidden">Preview</span>
                        <Badge variant="secondary" className="text-[9px] bg-white border-border/50 hidden sm:inline-flex">{selectedTemplate.category}</Badge>
                      </div>
                      <Button
                        size="sm"
                        className="h-7 sm:h-8 text-[11px] bg-teal-gradient hover:opacity-90 text-white rounded-lg px-2.5 sm:px-3 shadow-sm shrink-0"
                        onClick={() => { handlePurchase(selectedTemplate); setSelectedTemplate(null); }}
                      >
                        <Download className="w-3 h-3 mr-1 sm:mr-1.5" />
                        <span className="hidden sm:inline">Pesan - Rp{(selectedTemplate.price / 1000).toFixed(0)}k</span>
                        <span className="sm:hidden">Pesan</span>
                      </Button>
                    </div>
                    {/* Preview content */}
                    <div className="flex-1 min-h-0">
                      <TemplatePreview templateTitle={selectedTemplate.title} />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}