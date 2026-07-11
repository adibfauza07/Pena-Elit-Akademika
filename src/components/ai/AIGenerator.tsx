'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sparkles, Copy, Bookmark, Check, Loader2 } from 'lucide-react';
import { MAJORS_DATA } from '@/data/mock-data';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

interface AIGeneratorProps {
  fullPage?: boolean;
}

export function AIGenerator({ fullPage = false }: AIGeneratorProps) {
  const [major, setMajor] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const { toast } = useToast();

  const selectedMajor = MAJORS_DATA.find((m) => m.name === major);
  const specs = selectedMajor?.specializations || [];

  const handleGenerate = async () => {
    if (!major || !specialization) {
      toast({ title: 'Pilih program studi dan keminatan terlebih dahulu.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setResults([]);
    try {
      const res = await fetch('/api/ai/generate-titles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ major, specialization }),
      });
      if (!res.ok) throw new Error('Gagal menghasilkan judul');
      const data = await res.json();
      setResults(data.titles || []);
    } catch {
      // Fallback mock data if API fails
      setResults([
        `Analisis Pengaruh ${specialization} terhadap Kinerja ${major} di Era Digital`,
        `Strategi Pengembangan ${specialization} Berbasis Teknologi dalam Konteks ${major}`,
        `Pengaruh Transformasi Digital terhadap Praktik ${specialization} pada ${major}`,
        `Model Implementasi ${specialization} yang Berkelanjutan di Bidang ${major}`,
        `Evaluasi Efektivitas Kebijakan ${specialization} dalam Lingkup ${major}`,
        `Peran Inovasi Teknologi dalam Meningkatkan Kualitas ${specialization} (${major})`,
        `Analisis Komparatif Metode ${specialization} pada Berbagai Institusi ${major}`,
        `Dampak Globalisasi terhadap Pengembangan Kurikulum ${specialization} di ${major}`,
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className={fullPage ? 'py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto' : ''}>
      <Card
        className={`overflow-hidden ${
          fullPage
            ? 'bg-white border border-border'
            : 'bg-white border-2 border-transparent bg-gradient-to-br from-teal/5 via-white to-gold/5 bg-clip-padding'
        }`}
        style={
          !fullPage
            ? {
                borderImage: 'linear-gradient(135deg, #0D9488, #D4A853) 1',
              }
            : undefined
        }
      >
        <CardContent className={`p-6 sm:p-8 lg:p-10 ${fullPage ? '' : ''}`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Powered by AI
            </div>
            <h3 className={`font-serif font-bold text-charcoal ${fullPage ? 'text-3xl' : 'text-2xl'} mb-2`}>
              Generator Judul Skripsi AI
            </h3>
            <p className="text-muted-foreground text-sm">
              Dapatkan 5-10 judul skripsi unik dan relevan dalam hitungan detik
            </p>
          </div>

          {/* Selectors */}
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">
                Program Studi
              </label>
              <Select value={major} onValueChange={(v) => { setMajor(v); setSpecialization(''); }}>
                <SelectTrigger className="bg-cream/50 border-border">
                  <SelectValue placeholder="Pilih program studi" />
                </SelectTrigger>
                <SelectContent>
                  {MAJORS_DATA.map((m) => (
                    <SelectItem key={m.name} value={m.name}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">
                Keminatan
              </label>
              <Select value={specialization} onValueChange={setSpecialization} disabled={!major}>
                <SelectTrigger className="bg-cream/50 border-border">
                  <SelectValue placeholder={major ? 'Pilih keminatan' : 'Pilih program studi dulu'} />
                </SelectTrigger>
                <SelectContent>
                  {specs.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Generate Button */}
          <Button
            className="w-full bg-teal hover:bg-teal-dark text-white font-semibold py-6 text-base"
            onClick={handleGenerate}
            disabled={loading || !major || !specialization}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Membangkitkan Judul...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 w-4 h-4" />
                Generate Judul Skripsi
              </>
            )}
          </Button>

          {/* Results */}
          <AnimatePresence>
            {results.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 space-y-2"
              >
                <p className="text-sm font-medium text-charcoal">
                  {results.length} judul dihasilkan:
                </p>
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {results.map((title, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-cream/50 border border-border group hover:border-teal/30 transition-colors"
                    >
                      <span className="w-6 h-6 rounded-full bg-teal/10 text-teal text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="flex-1 text-sm text-charcoal leading-relaxed">{title}</p>
                      <div className="flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
                        <button
                          onClick={() => handleCopy(title, idx)}
                          className="w-11 h-11 rounded-lg border border-border hover:bg-white text-muted-foreground hover:text-teal transition-colors flex items-center justify-center"
                          title="Salin"
                        >
                          {copiedIdx === idx ? (
                            <Check className="w-3.5 h-3.5 text-teal" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          className="w-11 h-11 rounded-lg border border-border hover:bg-white text-muted-foreground hover:text-gold transition-colors flex items-center justify-center"
                          title="Simpan"
                          onClick={() =>
                            toast({ title: 'Judul disimpan!', description: title.slice(0, 50) + '...' })
                          }
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}