'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';
import { motion } from 'framer-motion';
import { FileText, Pencil, ArrowRight, CheckCircle2, Sparkles, BookOpen, Star, Shield } from 'lucide-react';

export function Features() {
  const { setView } = useAppStore();

  const mainFeatures = [
    {
      icon: FileText,
      title: 'Templat Skripsi Jadi',
      subtitle: 'Word - "Tinggal Ganti Nama"',
      description: 'Pilih dari berbagai jurusan dan keminatan. Format Sempurna, Tinggal Ganti Nama, Edit Judul, & Masukkan Data Anda. Lulus Tanpa Ribet Format.',
      features: ['Cover & Lembar Pengesahan', 'Bab 1-5 Lengkap', 'Daftar Pustaka Otomatis', 'Format Universitas Spesifik'],
      cta: 'Lihat Templat',
      view: 'templates' as const,
      accent: 'teal',
    },
    {
      icon: Pencil,
      title: 'Jasa Konsultasi Skripsi',
      subtitle: '1-on-1 dengan Konsultan Ahli',
      description: 'Bimbingan Eksklusif bersama Ahli. Dari Pemilihan Judul, Proposal, Bab 1-5, hingga Olah Data (SPSS/AMOS/SmartPLS). Bantuan Kritis & Revisi.',
      features: ['Proposal Skripsi', 'Bab 1-5 Bimbingan', 'Olah Data Statistik', 'Simulasi Sidang'],
      cta: 'Konsultasi Sekarang',
      view: 'consultation' as const,
      accent: 'gold',
    },
  ];

  const extraServices = [
    { icon: BookOpen, title: 'Jurnal Internasional', desc: 'Penulisan & submission jurnal internasional bereputasi' },
    { icon: CheckCircle2, title: 'Proofreading', desc: 'Penyuntingan bahasa akademik yang profesional' },
    { icon: Sparkles, title: 'Generator Judul AI', desc: 'Temukan judul skripsi kreatif dengan bantuan AI' },
    { icon: Star, title: 'Tugas Kuliah', desc: 'Bantuan tugas khusus untuk berbagai mata kuliah' },
  ];

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider"
          >
            Layanan Premium Kami
          </motion.h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Solusi lengkap untuk perjalanan akademik Anda, dari awal hingga kelulusan.
          </p>
        </div>

        {/* Main Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {mainFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="card-premium h-full border-0 shadow-lg overflow-hidden">
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-xl ${feature.accent === 'teal' ? 'bg-teal/10' : 'bg-gold/10'} flex items-center justify-center mb-6`}>
                    <feature.icon className={`w-7 h-7 ${feature.accent === 'teal' ? 'text-teal' : 'text-gold'}`} />
                  </div>
                  <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${feature.accent === 'teal' ? 'text-teal' : 'text-gold'}`}>
                    {feature.subtitle}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-charcoal mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{feature.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {feature.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-charcoal-light">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${feature.accent === 'teal' ? 'text-teal' : 'text-gold'}`} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => { setView(feature.view); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    variant={feature.accent === 'teal' ? 'default' : 'outline'}
                    className={
                      feature.accent === 'teal'
                        ? 'bg-teal hover:bg-teal-dark text-white group'
                        : 'border-gold text-gold hover:bg-gold hover:text-white group'
                    }
                  >
                    {feature.cta}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Extra Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-2xl shadow-lg border border-border/50 p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-teal" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal">Dukungan Lebih Lanjut</h3>
                <p className="text-sm text-muted-foreground">Untuk Jurnal Internasional & Tugas Kuliah Anda</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {extraServices.map((service) => (
                <button
                  key={service.title}
                  onClick={() => { setView('jurnal'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-left p-4 rounded-xl border border-border/50 hover:border-teal/30 hover:bg-teal/5 transition-all group"
                >
                  <service.icon className="w-6 h-6 text-teal mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-sm text-charcoal mb-1">{service.title}</h4>
                  <p className="text-xs text-muted-foreground">{service.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}