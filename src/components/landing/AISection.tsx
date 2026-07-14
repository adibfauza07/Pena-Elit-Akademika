'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MAJORS_DATA } from '@/data/mock-data';
import { motion, AnimatePresence } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { Sparkles, Loader2, Copy, BookmarkPlus, Lightbulb, CheckCircle, Wand2 } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

interface GeneratedTitle {
  title: string;
  description: string;
  difficulty: string;
}

export function AISection() {
  const mounted = useMotionMounted();
  const { setView, user } = useAppStore();
  const [major, setMajor] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<GeneratedTitle[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const selectedMajor = MAJORS_DATA.find((m) => m.name === major);
  const specializations = selectedMajor?.specializations || [];

  const handleGenerate = async () => {
    if (!major || !specialization) return;
    setLoading(true);
    setResults([]);
    try {
      const res = await fetch('/api/ai/generate-titles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ major, specialization }),
      });
      const data = await res.json();
      if (data.success) {
        setResults(data.data.titles || data.data || []);
      }
    } catch {
      // Demo fallback
      setResults([
        { title: `Pengaruh ${specialization} terhadap Kinerja ${major} di Era Digital`, description: 'Penelitian kuantitatif dengan pendekatan survei', difficulty: 'sedang' },
        { title: `Analisis Strategi ${specialization} pada Mahasiswa ${major} Universitas Negeri Jakarta`, description: 'Studi kasus dengan analisis SWOT', difficulty: 'mudah' },
        { title: `Implementasi Teknologi AI dalam Meningkatkan Efektivitas ${specialization}`, description: 'Penelitian eksperimental dengan metode quasi-experiment', difficulty: 'sulit' },
        { title: `Hubungan Motivasi Belajar dengan Prestasi Akademik Mahasiswa ${major}`, description: 'Korelasional dengan analisis regresi', difficulty: 'mudah' },
        { title: `Model Pembelajaran Berbasis ${specialization} untuk Meningkatkan Kompetensi ${major}`, description: 'Research and Development (R&D)', difficulty: 'sedang' },
      ]);
    }
    setLoading(false);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const difficultyColor = (d: string) => {
    if (d === 'mudah') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (d === 'sedang') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-rose-50 text-rose-700 border-rose-200';
  };

  return (
    <section className="py-12 lg:py-28 bg-white relative overflow-hidden">
      {/* Subtle dot pattern background */}
      <div className="absolute inset-0 bg-dots-pattern opacity-[0.4]" />
      {/* Decorative gradient orbs */}
      <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-teal/[0.03] blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gold/[0.03] blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={mounted ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-teal/5 border border-teal/15 rounded-full px-5 py-2 mb-4 backdrop-blur-sm">
              <Wand2 className="w-4 h-4 text-teal" />
              <span className="text-sm font-medium text-teal">Fitur AI-Powered</span>
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider">
              Masih Bingung Judul?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Temukan Inspirasi Melalui Fitur AI Kami. Dapatkan referensi judul skripsi terbaik yang siap Anda kembangkan.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={mounted ? { opacity: 0, y: 30 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Generator Card with Gradient Border */}
          <div className="gradient-border-teal max-w-3xl mx-auto shadow-xl shadow-teal/5">
            <Card className="border-0 shadow-none overflow-hidden bg-white">
              <div className="bg-gradient-to-r from-teal via-teal-dark to-teal-dark/95 p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_50%)]" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="flex items-center gap-3 text-white relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold">Generator Judul Skripsi AI</h3>
                    <p className="text-sm text-white/70">Dapatkan 5-10 judul kreatif & orisinal secara instan</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6 lg:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="text-sm font-medium text-charcoal mb-1.5 block">Program Studi (Jurusan)</label>
                    <Select value={major} onValueChange={(v) => { setMajor(v); setSpecialization(''); }}>
                      <SelectTrigger className="rounded-xl border-border/60 focus:border-teal focus:ring-teal/20 transition-all hover:border-teal/40">
                        <SelectValue placeholder="Pilih Jurusan..." />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {MAJORS_DATA.map((m) => (
                          <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-charcoal mb-1.5 block">Keminatan</label>
                    <Select value={specialization} onValueChange={setSpecialization} disabled={!major}>
                      <SelectTrigger className={`rounded-xl border-border/60 transition-all ${major ? 'focus:border-teal focus:ring-teal/20 hover:border-teal/40' : ''}`}>
                        <SelectValue placeholder={major ? 'Pilih Keminatan...' : 'Pilih jurusan dulu'} />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {specializations.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!major || !specialization || loading}
                  className="w-full bg-teal-gradient hover:opacity-90 text-white py-6 text-base font-semibold rounded-xl shadow-lg shadow-teal/20 transition-all hover:shadow-xl hover:shadow-teal/25 relative overflow-hidden group"
                >
                  {/* Shimmer overlay on button */}
                  <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
                  {loading ? (
                    <span className="relative z-10 flex items-center">
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />Menghasilkan Judul...
                    </span>
                  ) : (
                    <span className="relative z-10 flex items-center">
                      <Sparkles className="w-5 h-5 mr-2" />Generate Judul Skripsi
                    </span>
                  )}
                </Button>

                {/* Sparkle Animation during loading */}
                <AnimatePresence>
                  {loading && (
                    <motion.div
                      initial={mounted ? { opacity: 0 } : false}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-3 mt-4"
                    >
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Sparkles
                          key={i}
                          className={`w-3.5 h-3.5 text-teal/40 sparkle-anim ${i === 1 ? 'sparkle-anim-delay-1' : i === 2 ? 'sparkle-anim-delay-2' : i === 3 ? 'sparkle-anim-delay-3' : ''}`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">AI sedang berpikir...</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {results.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                        <p className="text-sm font-medium text-charcoal">{results.length} judul ditemukan</p>
                      </div>
                      <Button
                        variant="link"
                        size="sm"
                        className="text-teal p-0 h-auto hover:text-teal-dark transition-colors"
                        onClick={() => { setView('ai-generator'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      >
                        Lihat lebih banyak &rarr;
                      </Button>
                    </div>
                    {results.slice(0, 3).map((item, i) => (
                      <motion.div
                        key={i}
                        initial={mounted ? { opacity: 0, x: -20 } : false}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1, type: 'spring', stiffness: 120, damping: 20 }}
                        className="result-card p-4 rounded-xl bg-white/80 backdrop-blur-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="w-5 h-5 rounded-md bg-teal/10 flex items-center justify-center text-[10px] font-bold text-teal">#{i + 1}</span>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${difficultyColor(item.difficulty)}`}>
                                {item.difficulty}
                              </span>
                            </div>
                            <p className="font-medium text-sm text-charcoal leading-relaxed">{item.title}</p>
                            <p className="text-xs text-muted-foreground mt-1.5">{item.description}</p>
                          </div>
                          <div className="flex gap-1.5 shrink-0 pt-1">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleCopy(item.title, `copy-${i}`)}
                              className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-200 ${
                                copied === `copy-${i}`
                                  ? 'border-teal bg-teal/10'
                                  : 'border-border/60 hover:border-teal hover:bg-teal/5'
                              }`}
                            >
                              {copied === `copy-${i}` ? <CheckCircle className="w-3.5 h-3.5 text-teal" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="w-8 h-8 rounded-lg border border-border/60 hover:border-gold hover:bg-gold/5 flex items-center justify-center transition-all duration-200"
                            >
                              <BookmarkPlus className="w-3.5 h-3.5 text-muted-foreground" />
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}