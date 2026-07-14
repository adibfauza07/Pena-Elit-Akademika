'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MAJORS_DATA } from '@/data/mock-data';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Copy, CheckCircle, BookmarkPlus, Lightbulb, Brain, Zap, History } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

interface GeneratedTitle {
  title: string;
  description: string;
  difficulty: string;
}

export function AIGeneratorView() {
  const { user, setView } = useAppStore();
  const [major, setMajor] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<GeneratedTitle[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [history, setHistory] = useState<{ major: string; spec: string; titles: GeneratedTitle[] }[]>([]);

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
      const titles = data.success ? (data.data.titles || data.data || []) : [];
      if (titles.length > 0) {
        setResults(titles);
        setHistory((prev) => [{ major, spec: specialization, titles }, ...prev].slice(0, 10));
      }
    } catch {
      const demoTitles = [
        { title: `Pengaruh ${specialization} terhadap Kinerja ${major} di Era Digital`, description: 'Penelitian kuantitatif dengan pendekatan survei', difficulty: 'sedang' },
        { title: `Analisis Strategi ${specialization} pada Mahasiswa ${major} Universitas Negeri Jakarta`, description: 'Studi kasus dengan analisis SWOT', difficulty: 'mudah' },
        { title: `Implementasi Teknologi AI dalam Meningkatkan Efektivitas ${specialization}`, description: 'Penelitian eksperimental dengan metode quasi-experiment', difficulty: 'sulit' },
        { title: `Hubungan Motivasi Belajar dengan Prestasi Akademik Mahasiswa ${major}`, description: 'Korelasional dengan analisis regresi', difficulty: 'mudah' },
        { title: `Model Pembelajaran Berbasis ${specialization} untuk Meningkatkan Kompetensi ${major}`, description: 'Research and Development (R&D)', difficulty: 'sedang' },
        { title: `Peran Digitalisasi dalam Transformasi ${specialization}: Studi Multi-Situs`, description: 'Kualitatif dengan metode etnografi', difficulty: 'sulit' },
        { title: `Evaluasi Kebijakan ${specialization} di Era Ekonomi Digital Indonesia`, description: 'Mixed method sequential explanatory', difficulty: 'sedang' },
      ];
      setResults(demoTitles);
      setHistory((prev) => [{ major, spec: specialization, titles: demoTitles }, ...prev].slice(0, 10));
    }
    setLoading(false);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const difficultyColor = (d: string) => {
    if (d === 'mudah') return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    if (d === 'sedang') return 'bg-amber-100 text-amber-700 border-amber-200';
    return 'bg-rose-100 text-rose-700 border-rose-200';
  };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-teal/5 border border-teal/20 rounded-full px-4 py-1.5 mb-4">
            <Brain className="w-4 h-4 text-teal" />
            <span className="text-sm font-medium text-teal">AI-Powered Generator</span>
          </div>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-2">Generator Judul Skripsi AI</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Temukan judul skripsi yang kreatif, orisinal, dan feasible dengan bantuan kecerdasan buatan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left: Generator */}
          <div className="lg:col-span-2">
            <Card className="border-2 border-teal/20 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-teal to-teal-dark p-6">
                <div className="flex items-center gap-3 text-white">
                  <Lightbulb className="w-6 h-6" />
                  <div>
                    <h2 className="font-serif text-lg font-bold">Buat Judul Baru</h2>
                    <p className="text-sm text-white/80">Pilih jurusan dan keminatan Anda</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="text-sm font-medium text-charcoal mb-1.5 block">Program Studi</label>
                    <Select value={major} onValueChange={(v) => { setMajor(v); setSpecialization(''); }}>
                      <SelectTrigger><SelectValue placeholder="Pilih jurusan..." /></SelectTrigger>
                      <SelectContent>
                        {MAJORS_DATA.map((m) => <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-charcoal mb-1.5 block">Keminatan</label>
                    <Select value={specialization} onValueChange={setSpecialization} disabled={!major}>
                      <SelectTrigger><SelectValue placeholder={major ? 'Pilih keminatan...' : 'Pilih jurusan dulu'} /></SelectTrigger>
                      <SelectContent>
                        {specializations.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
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

                <AnimatePresence>
                  {results.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 space-y-3"
                    >
                      <p className="text-sm font-medium text-charcoal flex items-center gap-2">
                        <Zap className="w-4 h-4 text-gold" />
                        {results.length} judul ditemukan untuk {major} - {specialization}
                      </p>
                      {results.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          className="p-4 rounded-xl border border-border/50 hover:border-teal/30 bg-cream/50 transition-all group"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1.5">
                                <span className="text-xs font-bold text-teal bg-teal/10 px-2 py-0.5 rounded">#{i + 1}</span>
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${difficultyColor(item.difficulty)}`}>
                                  {item.difficulty}
                                </span>
                              </div>
                              <p className="font-medium text-sm text-charcoal leading-relaxed">{item.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                            </div>
                            <div className="flex gap-1 shrink-0">
                              <button
                                onClick={() => handleCopy(item.title, `full-${i}`)}
                                className="w-11 h-11 rounded-lg border border-border hover:border-teal hover:bg-teal/5 flex items-center justify-center transition-colors"
                                title="Salin judul"
                              >
                                {copied === `full-${i}` ? <CheckCircle className="w-3.5 h-3.5 text-teal" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
                              </button>
                              <button className="w-11 h-11 rounded-lg border border-border hover:border-gold hover:bg-gold/5 flex items-center justify-center transition-colors" title="Simpan">
                                <BookmarkPlus className="w-3.5 h-3.5 text-muted-foreground" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>

          {/* Right: History & Info - hidden on mobile */}
          <div className="hidden lg:block space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-charcoal mb-3 flex items-center gap-2">
                  <History className="w-4 h-4 text-teal" />Riwayat Generate
                </h3>
                {history.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Belum ada riwayat. Mulai generate judul!</p>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {history.map((h, i) => (
                      <button
                        key={i}
                        onClick={() => { setMajor(h.major); setSpecialization(h.spec); setResults(h.titles); }}
                        className="w-full text-left p-3 rounded-lg border border-border/50 hover:border-teal/30 hover:bg-teal/5 transition-all"
                      >
                        <p className="text-xs font-medium text-charcoal">{h.major} - {h.spec}</p>
                        <p className="text-[10px] text-muted-foreground">{h.titles.length} judul</p>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gold/5 to-cream border-gold/20">
              <CardContent className="p-6">
                <h3 className="font-serif font-bold text-charcoal mb-2">Butuh Bantuan Lebih?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Konsultasikan judul yang Anda pilih dengan ahli kami untuk memastikan kelayakan penelitian.
                </p>
                <Button
                  onClick={() => { setView('consultation'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  variant="outline"
                  className="w-full border-gold text-gold hover:bg-gold hover:text-white"
                >
                  Konsultasi Judul
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Mobile-only: History & Info */}
        <div className="lg:hidden mt-8 space-y-6">
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold text-charcoal mb-3 flex items-center gap-2">
                <History className="w-4 h-4 text-teal" />Riwayat Generate
              </h3>
              {history.length === 0 ? (
                <p className="text-sm text-muted-foreground">Belum ada riwayat. Mulai generate judul!</p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {history.map((h, i) => (
                    <button
                      key={i}
                      onClick={() => { setMajor(h.major); setSpecialization(h.spec); setResults(h.titles); }}
                      className="w-full text-left p-3 rounded-lg border border-border/50 hover:border-teal/30 hover:bg-teal/5 transition-all"
                    >
                      <p className="text-xs font-medium text-charcoal">{h.major} - {h.spec}</p>
                      <p className="text-[10px] text-muted-foreground">{h.titles.length} judul</p>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gold/5 to-cream border-gold/20">
            <CardContent className="p-5">
              <h3 className="font-serif font-bold text-charcoal mb-2">Butuh Bantuan Lebih?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Konsultasikan judul yang Anda pilih dengan ahli kami.
              </p>
              <Button
                onClick={() => { setView('consultation'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                variant="outline"
                className="w-full border-gold text-gold hover:bg-gold hover:text-white min-h-[44px]"
              >
                Konsultasi Judul
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}