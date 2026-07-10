'use client';

import { useAppStore } from '@/store/app-store';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, ArrowRight, FileCheck, PenTool, BookMarked } from 'lucide-react';

const JURNAL_SERVICES = [
  {
    icon: FileCheck,
    title: 'Penulisan Jurnal',
    desc: 'Bantuan menyusun artikel jurnal nasional dan internasional sesuai standar akademik.',
  },
  {
    icon: PenTool,
    title: 'Proofreading',
    desc: 'Penyuntingan bahasa dan format jurnal yang profesional oleh editor berpengalaman.',
  },
  {
    icon: BookMarked,
    title: 'Bantuan Tugas',
    desc: 'Dukungan mengerjakan tugas akademik dari makalah hingga presentasi akhir semester.',
  },
];

export function JurnalSection() {
  const { setView } = useAppStore();

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal section-divider pb-4">
            Jurnal & Tugas Akademik
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Layanan pendukung akademik lainnya untuk melengkapi perjalanan studi Anda
          </p>
        </div>

        <Card className="card-premium bg-cream/50 border border-border overflow-hidden">
          <CardContent className="p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
              <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0">
                <BookOpen className="w-8 h-8 text-teal" />
              </div>
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">
                    Layanan Jurnal & Tugas
                  </h3>
                  <p className="text-muted-foreground">
                    Selain skripsi, kami juga menyediakan layanan pendukung akademik lainnya.
                    Dari penulisan jurnal hingga bantuan tugas harian.
                  </p>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {JURNAL_SERVICES.map((service) => (
                    <div
                      key={service.title}
                      className="p-4 bg-white rounded-xl border border-border"
                    >
                      <service.icon className="w-5 h-5 text-teal mb-2" />
                      <h4 className="font-semibold text-charcoal text-sm mb-1">
                        {service.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">{service.desc}</p>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="border-teal text-teal hover:bg-teal hover:text-white"
                  onClick={() => setView('jurnal')}
                >
                  Lihat Detail Layanan <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}