'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Copy, Sparkles, Check } from 'lucide-react';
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
        <h1 className="font-serif text-2xl font-bold text-charcoal">Riwayat AI Generator</h1>
        <p className="text-sm text-muted-foreground mt-1">Judul yang pernah Anda hasilkan</p>
      </div>

      <div className="space-y-6">
        {MOCK_AI_HISTORY.map((h) => (
          <Card key={h.id} className="card-premium">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <CardTitle className="text-sm font-semibold">
                    {h.major} — {h.specialization}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">{h.id} · {h.date}</p>
                </div>
                <Badge variant="secondary" className="bg-teal-50 text-teal text-xs w-fit">
                  {h.titles.length} judul
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {h.titles.map((title, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 p-2.5 rounded-lg bg-cream/50 group hover:bg-cream transition-colors"
                  >
                    <span className="w-5 h-5 rounded-full bg-teal/10 text-teal text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="flex-1 text-sm text-charcoal-light leading-relaxed">{title}</p>
                    <button
                      onClick={() => handleCopy(title, `${h.id}-${idx}`)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white transition-all shrink-0"
                    >
                      {copied === `${h.id}-${idx}` ? (
                        <Check className="w-3.5 h-3.5 text-teal" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}