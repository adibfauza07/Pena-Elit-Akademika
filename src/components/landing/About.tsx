'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Award, Users } from 'lucide-react';

export function About() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal section-divider pb-4">
            Tentang Pena Elit Akademika
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Story */}
          <div>
            <h3 className="font-serif text-xl font-bold text-charcoal mb-4">Cerita Kami</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Pena Elit Akademika lahir dari keprihatinan terhadap banyaknya mahasiswa
              yang kesulitan dalam menyelesaikan skripsi akibat kurangnya panduan dan
              referensi yang berkualitas.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Didirikan oleh tim akademisi dan teknolog berpengalaman, kami berkomitmen
              menyediakan solusi premium yang membantu mahasiswa Indonesia lulus tepat
              waktu dengan kualitas terbaik. Dari templat skripsi hingga konsultasi
              eksklusif, semua dirancang untuk memenuhi standar akademik tertinggi.
            </p>
          </div>

          {/* Mission / Vision */}
          <div className="space-y-4">
            <Card className="card-premium bg-white">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-charcoal mb-1">Misi Kami</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Menyediakan layanan akademik berkualitas premium yang terjangkau dan
                    membantu setiap mahasiswa mencapai potensi terbaiknya.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-premium bg-white">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Eye className="w-6 h-6 text-gold-dark" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-charcoal mb-1">Visi Kami</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Menjadi platform layanan akademik terdepan di Indonesia yang
                    menggabungkan keahlian manusia dengan teknologi AI terkini.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-premium bg-white">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-charcoal mb-1">Nilai Kami</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Integritas, kualitas, inovasi, dan kepuasan pelanggan adalah fondasi
                    dari setiap layanan yang kami berikan.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* University Partners */}
        <div className="mt-16 text-center">
          <h3 className="font-serif text-lg font-bold text-muted-foreground mb-8">
            Dipercaya oleh Mahasiswa dari
          </h3>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {[
              'Universitas Indonesia',
              'Institut Teknologi Bandung',
              'Universitas Gadjah Mada',
              'Universitas Airlangga',
              'Universitas Brawijaya',
              'Universitas Diponegoro',
            ].map((uni) => (
              <div
                key={uni}
                className="px-4 py-2 rounded-lg bg-white border border-border text-xs sm:text-sm text-muted-foreground font-medium"
              >
                {uni}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}