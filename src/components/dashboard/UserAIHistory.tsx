'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Copy, Sparkles, Check, FileText, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const MOCK_AI_HISTORY = [
  {
    id: 'AI-001',
    date: '12 Jan 2025',
    major: 'Teknik Informatika',
    specialization: 'Data Science',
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
    titles: [
      'Pengaruh Digital Banking terhadap Inklusi Keuangan di Kalangan UMKM',
      'Analisis Risiko Kredit Menggunakan Metode Scoring pada Lembaga Keuangan Non-Bank',
    ],
  },
];

export function UserAIHistory() {
  const [copied, setCopied] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal flex items-center gap-2">
          <Wand2 className="w-6 h-6 text-teal" />
          Riwayat AI Generator
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Judul yang pernah Anda hasilkan</p>
      </div>

      {MOCK_AI_HISTORY.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-teal/40" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-charcoal mb-1">Belum Ada Riwayat</h3>
          <p className="text-sm text-muted-foreground max-w-sm">Judul skripsi yang Anda hasilkan dengan AI akan muncul di sini.</p>
        </div>
      ) : (
        <div className="space-y-5 stagger-children">
          {MOCK_AI_HISTORY.map((h) => (
            <Card key={h.id} className="ai-history-card group">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal/12 to-teal/5 flex items-center justify-center shrink-0 group-hover:from-teal/20 group-hover:to-teal/10 transition-colors duration-300">
                      <Sparkles className="w-5 h-5 text-teal" />
                    </div>
                    <div>
                      <CardTitle className="text-sm font-semibold">
                        {h.major} — {h.specialization}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground mt-0.5">{h.id} · {h.date}</p>
                    </div>
                  </div>
                  <Badge className="bg-teal/8 text-teal border-teal/10 text-xs w-fit hover:bg-teal/15 transition-colors">
                    <FileText className="w-3 h-3 mr-1" /> {h.titles.length} judul
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {h.titles.map((title, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-cream/40 group/title hover:bg-cream/80 transition-all duration-200 border border-transparent hover:border-border/40"
                    >
                      <span className="w-6 h-6 rounded-full bg-gradient-to-br from-teal/15 to-teal/5 text-teal text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="flex-1 text-sm text-charcoal-light leading-relaxed">{title}</p>
                      <button
                        onClick={() => handleCopy(title, `${h.id}-${idx}`)}
                        className="opacity-0 group-hover/title:opacity-100 p-1.5 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-border/40 transition-all duration-200 shrink-0"
                      >
                        {copied === `${h.id}-${idx}` ? (
                          <Check className="w-3.5 h-3.5 text-teal" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-teal transition-colors" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}