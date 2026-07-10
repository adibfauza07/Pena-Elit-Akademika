'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Calendar, Clock } from 'lucide-react';

const MOCK_CONSULTATIONS = [
  {
    id: 'CNS-001',
    type: 'Proposal Skripsi',
    consultant: 'Dr. Ahmad Fauzi',
    date: '15 Jan 2025',
    time: '14:00 - 16:00',
    status: 'Dijadwalkan',
    topic: 'Pemilihan judul dan penyusunan rumusan masalah',
  },
  {
    id: 'CNS-002',
    type: 'Analisis Data',
    consultant: 'Dr. Siti Nurhaliza',
    date: '20 Jan 2025',
    time: '10:00 - 12:00',
    status: 'Menunggu Konfirmasi',
    topic: 'Olah data SPSS regresi linear berganda',
  },
  {
    id: 'CNS-003',
    type: 'Simulasi Sidang',
    consultant: 'Prof. Budi Hartono',
    date: '5 Des 2024',
    time: '09:00 - 11:00',
    status: 'Selesai',
    topic: 'Simulasi pertanyaan sidang skripsi',
  },
];

const STATUS_MAP: Record<string, string> = {
  Dijadwalkan: 'bg-teal-50 text-teal',
  'Menunggu Konfirmasi': 'bg-gold/10 text-gold-dark',
  Selesai: 'bg-cream-dark text-muted-foreground',
};

export function UserKonsultasi() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Konsultasi Saya</h1>
        <p className="text-sm text-muted-foreground mt-1">Daftar sesi konsultasi Anda</p>
      </div>

      <div className="space-y-4">
        {MOCK_CONSULTATIONS.map((c) => (
          <Card key={c.id} className="card-premium">
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-charcoal text-sm">{c.type}</h3>
                    <Badge variant="secondary" className={STATUS_MAP[c.status]}>
                      {c.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{c.id} · {c.consultant}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {c.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {c.time}
                  </span>
                </div>
              </div>
              <p className="text-sm text-charcoal-light">{c.topic}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}