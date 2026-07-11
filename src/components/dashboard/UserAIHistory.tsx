'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Copy, Sparkles, Check, FileText, Wand2, RotateCcw, Type, Hash } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { useAppStore } from '@/store/app-store';

// ---------------------------------------------------------------------------
// Types & Data
// ---------------------------------------------------------------------------

type CategoryFilter = 'Semua' | 'Skripsi' | 'Tesis' | 'Disertasi';

interface AIHistoryItem {
  id: string;
  date: string;
  major: string;
  specialization: string;
  category: CategoryFilter;
  titles: string[];
}

const MOCK_AI_HISTORY: AIHistoryItem[] = [
  {
    id: 'AI-001',
    date: '12 Jan 2025',
    major: 'Teknik Informatika',
    specialization: 'Data Science',
    category: 'Skripsi',
    titles: [
      'Analisis Pengaruh Big Data Analytics terhadap Keputusan Bisnis di Startup Indonesia',
      'Implementasi Machine Learning untuk Prediksi Churn Pelanggan pada Platform E-Commerce',
      'Pengembangan Model NLP untuk Analisis Sentimen Review Produk di Marketplace',
    ],
  },
  {
    id: 'AI-002',
    date: '8 Jan 2025',
    major: 'Manajemen',
    specialization: 'Manajemen Keuangan',
    category: 'Skripsi',
    titles: [
      'Pengaruh Digital Banking terhadap Inklusi Keuangan di Kalangan UMKM',
      'Analisis Risiko Kredit Menggunakan Metode Scoring pada Lembaga Keuangan Non-Bank',
    ],
  },
  {
    id: 'AI-003',
    date: '5 Jan 2025',
    major: 'Psikologi',
    specialization: 'Psikologi Klinis',
    category: 'Tesis',
    titles: [
      'Efektivitas Terapi Kognitif Perilaku terhadap Penurunan Gejala Depresi pada Remaja Pasca Pandemi',
      'Hubungan Regulasi Emosi dengan Kecanduan Smartphone pada Mahasiswa di Jakarta',
      'Pengembangan Skala Resiliensi Akademik untuk Mahasiswa Tingkat Akhir',
    ],
  },
  {
    id: 'AI-004',
    date: '28 Des 2024',
    major: 'Hukum',
    specialization: 'Hukum Internasional',
    category: 'Disertasi',
    titles: [
      'Analisis Yuridis Perlindungan Data Pribadi dalam Kerangka Kerja Sama ASEAN',
      'Reformasi Hukum Lingkungan Internasional: Studi Kasus Kebijakan Emisi Karbon',
    ],
  },
  {
    id: 'AI-005',
    date: '20 Des 2024',
    major: 'Akuntansi',
    specialization: 'Akuntansi Keuangan',
    category: 'Skripsi',
    titles: [
      'Pengaruh Implementasi IFRS 16 terhadap Laporan Keuangan Perusahaan Manufaktur',
      'Analisis Deteksi Fraud Laporan Keuangan Menggunakan Beneish M-Score Model',
    ],
  },
];

const FILTER_TABS: CategoryFilter[] = ['Semua', 'Skripsi', 'Tesis', 'Disertasi'];

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

function getWordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function getCharCount(text: string): number {
  return text.length;
}

// ---------------------------------------------------------------------------
// Filter Tabs
// ---------------------------------------------------------------------------

function FilterTabs({ active, onChange }: { active: CategoryFilter; onChange: (f: CategoryFilter) => void }) {
  return (
    <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible">
      <div className="flex gap-1.5 bg-cream/60 p-1 rounded-xl w-fit min-w-max sm:min-w-0">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={`
              relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap
              ${active === tab
                ? 'bg-white text-teal shadow-sm'
                : 'text-muted-foreground hover:text-charcoal hover:bg-white/50'
              }
            `}
          >
            {tab}
            {active === tab && (
              <motion.div
                layoutId="ai-filter-active"
                className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// History Card with Glassmorphism
// ---------------------------------------------------------------------------

function AIHistoryCard({ item, onReuse }: { item: AIHistoryItem; onReuse: (item: AIHistoryItem) => void }) {
  const [copied, setCopied] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    toast({ description: 'Judul disalin ke clipboard' });
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl p-0.5 sm:p-0.5 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-md border border-white/40 shadow-lg shadow-black/[0.03] hover-lift"
    >
      <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-none overflow-hidden rounded-xl">
        <CardHeader className="pb-3 bg-gradient-to-r from-transparent to-cream/30">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal/12 to-teal/5 flex items-center justify-center shrink-0"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <Sparkles className="w-5 h-5 text-teal" />
              </motion.div>
              <div>
                <CardTitle className="text-sm font-semibold">
                  {item.major} — {item.specialization}
                </CardTitle>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-xs text-muted-foreground">{item.id} · {item.date}</p>
                  <Badge
                    className="text-[9px] px-1.5 py-0 h-4 bg-teal/8 text-teal border-teal/10 hover:bg-teal/15 transition-colors"
                  >
                    {item.category}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-teal/8 text-teal border-teal/10 text-xs w-fit hover:bg-teal/15 transition-colors">
                <FileText className="w-3 h-3 mr-1" /> {item.titles.length} judul
              </Badge>
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs border-teal/20 text-teal hover:bg-teal/5 hover:border-teal/30 transition-all duration-200 gap-1.5"
                onClick={() => onReuse(item)}
              >
                <RotateCcw className="w-3 h-3" />
                Gunakan Ulang
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {item.titles.map((title, idx) => {
              const words = getWordCount(title);
              const chars = getCharCount(title);

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-white/60 group/title hover:bg-cream/80 transition-all duration-200 border border-transparent hover:border-border/30 backdrop-blur-sm"
                >
                  <span className="w-6 h-6 rounded-full bg-gradient-to-br from-teal/15 to-teal/5 text-teal text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-charcoal-light leading-relaxed">{title}</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground/70">
                        <Type className="w-2.5 h-2.5" />
                        {words} kata
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground/70">
                        <Hash className="w-2.5 h-2.5" />
                        {chars} karakter
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(title, `${item.id}-${idx}`)}
                    className="opacity-100 sm:opacity-0 sm:group-hover/title:opacity-100 p-1.5 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-border/40 transition-all duration-200 shrink-0"
                  >
                    {copied === `${item.id}-${idx}` ? (
                      <Check className="w-3.5 h-3.5 text-teal" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-teal transition-colors" />
                    )}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function UserAIHistory() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('Semua');
  const { setView, setUserDashTab } = useAppStore();
  const { toast } = useToast();

  const filtered = activeFilter === 'Semua'
    ? MOCK_AI_HISTORY
    : MOCK_AI_HISTORY.filter((h) => h.category === activeFilter);

  const handleReuse = (item: AIHistoryItem) => {
    toast({
      title: 'Parameter Disalin',
      description: `Parameter "${item.major} - ${item.specialization}" telah disalin. Silakan buka AI Generator.`,
    });
    setView('ai-generator');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal flex items-center gap-2">
            <Wand2 className="w-6 h-6 text-teal" />
            Riwayat AI Generator
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Judul yang pernah Anda hasilkan</p>
        </div>
        <FilterTabs active={activeFilter} onChange={setActiveFilter} />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-teal/40" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-charcoal mb-1">Belum Ada Riwayat</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Tidak ada riwayat untuk kategori &quot;{activeFilter}&quot;. Coba pilih kategori lain.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((h) => (
              <AIHistoryCard key={h.id} item={h} onReuse={handleReuse} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}