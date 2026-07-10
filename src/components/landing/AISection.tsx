'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MAJORS_DATA } from '@/data/mock-data';
import { motion } from 'framer-motion';
import { Sparkles, Loader2, Copy, BookmarkPlus, Lightbulb, CheckCircle } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

interface GeneratedTitle {
  title: string;
  description: string;
  difficulty: string;
}

export function AISection() {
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
    if (d === 'mudah') return 'bg-emerald-100 text-emerald-700';
    if (d === 'sedang') return 'bg-amber-100 text-amber-700';
    return 'bg-rose-100 text-rose-700';
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-teal/5 border border-teal/20 rounded-full px-4 py-1.5 mb-4">
              <Sparkles className="w-4 h-4 text-teal" />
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="max-w-3xl mx-auto border-2 border-teal/20 shadow-xl shadow-teal/5 overflow-hidden">
            <div className="bg-gradient-to-r from-teal to-teal-dark p-6">
              <div className="flex items-center gap-3 text-white">
                <Lightbulb className="w-6 h-6" />
                <div>
                  <h3 className="font-serif text-lg font-bold">Generator Judul Skripsi AI</h3>
                  <p className="text-sm text-white/80">Dapatkan 5-10 judul kreatif & orisinal secara instan</p>
                </div>
              </div>
            </div>
            <CardContent className="p-6 lg:p-8">
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-medium text-charcoal mb-1.5 block">Program Studi (Jurusan)</label>
                  <Select value={major} onValueChange={(v) => { setMajor(v); setSpecialization(''); }}>
                    <SelectTrigger><SelectValue placeholder="Pilih Jurusan..." /></SelectTrigger>
                    <SelectContent>
                      {MAJORS_DATA.map((m) => (
                        <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal mb-1.5 block">Keminatan</label>
                  <Select value={specialization} onValueChange={setSpecialization} disabled={!major}>
                    <SelectTrigger><SelectValue placeholder={major ? 'Pilih Keminatan...' : 'Pilih jurusan dulu'} /></SelectTrigger>
                    <SelectContent>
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
                className="w-full bg-teal hover:bg-teal-dark text-white py-6 text-base font-semibold"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Menghasilkan Judul...</>
                ) : (
                  <><Sparkles className="w-5 h-5 mr-2" />Generate Judul Skripsi</>
                )}
              </Button>

              {results.length > 0 && (
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-charcoal">{results.length} judul ditemukan</p>
                    <Button
                      variant="link"
                      size="sm"
                      className="text-teal p-0 h-auto"
                      onClick={() => { setView('ai-generator'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    >
                      Lihat lebih banyak &rarr;
                    </Button>
                  </div>
                  {results.slice(0, 3).map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-4 rounded-xl border border-border/50 hover:border-teal/30 bg-cream/50 transition-all"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-teal">#{i + 1}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${difficultyColor(item.difficulty)}`}>
                              {item.difficulty}
                            </span>
                          </div>
                          <p className="font-medium text-sm text-charcoal leading-relaxed">{item.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <button
                            onClick={() => handleCopy(item.title, `copy-${i}`)}
                            className="w-8 h-8 rounded-lg border border-border hover:border-teal hover:bg-teal/5 flex items-center justify-center transition-colors"
                          >
                            {copied === `copy-${i}` ? <CheckCircle className="w-3.5 h-3.5 text-teal" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
                          </button>
                          <button className="w-8 h-8 rounded-lg border border-border hover:border-gold hover:bg-gold/5 flex items-center justify-center transition-colors">
                            <BookmarkPlus className="w-3.5 h-3.5 text-muted-foreground" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}