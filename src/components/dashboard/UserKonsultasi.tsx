'use client';

import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare, Calendar, Clock, CheckCircle, Hourglass, Video } from 'lucide-react';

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

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'Dijadwalkan':
      return {
        className: 'status-badge status-badge-completed',
        icon: <Calendar className="w-3.5 h-3.5" />,
        dotColor: 'bg-teal',
      };
    case 'Menunggu Konfirmasi':
      return {
        className: 'status-badge status-badge-progress',
        icon: <Hourglass className="w-3.5 h-3.5" />,
        dotColor: 'bg-gold',
      };
    case 'Selesai':
      return {
        className: 'status-badge status-badge-pending',
        icon: <CheckCircle className="w-3.5 h-3.5" />,
        dotColor: 'bg-muted-foreground',
      };
    default:
      return { className: '', icon: null, dotColor: '' };
  }
};

export function UserKonsultasi() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Konsultasi Saya</h1>
        <p className="text-sm text-muted-foreground mt-1">Daftar sesi konsultasi Anda</p>
      </div>

      <div className="space-y-4 stagger-children">
        {MOCK_CONSULTATIONS.map((c) => {
          const statusCfg = getStatusConfig(c.status);
          return (
            <Card key={c.id} className="consult-card group">
              <CardContent className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold/15 to-gold/5 flex items-center justify-center shrink-0 group-hover:from-gold/25 group-hover:to-gold/10 transition-colors duration-300">
                      <MessageSquare className="w-5 h-5 text-gold-dark" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-charcoal text-sm">{c.type}</h3>
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] ${statusCfg.className}`}>
                          {statusCfg.icon}
                          {c.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{c.id} · {c.consultant}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground sm:ml-auto">
                    <span className="flex items-center gap-1.5 bg-cream/60 px-2.5 py-1 rounded-md">
                      <Calendar className="w-3.5 h-3.5" /> {c.date}
                    </span>
                    <span className="flex items-center gap-1.5 bg-cream/60 px-2.5 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5" /> {c.time}
                    </span>
                  </div>
                </div>
                <div className="pl-[52px] sm:pl-0 sm:ml-[52px]">
                  <p className="text-sm text-charcoal-light leading-relaxed">{c.topic}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}