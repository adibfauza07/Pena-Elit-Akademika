'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';
import { motion } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { cn } from '@/lib/utils';
import { FileText, Pencil, ArrowRight, CheckCircle2, Sparkles, BookOpen, Star, Shield, Diamond } from 'lucide-react';

export function Features() {
  const mounted = useMotionMounted();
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
    <section className="relative py-12 lg:py-28 bg-cream overflow-hidden">
      {/* Subtle background texture - dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #2D3748 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-teal/5 to-transparent" />
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-gold/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title with decorative elements */}
        <div className="text-center mb-12 lg:mb-20">
          <motion.div
            initial={mounted ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-teal/40" />
              <Diamond className="w-3.5 h-3.5 text-gold/60" />
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-teal/40" />
            </div>
          </motion.div>
          <motion.h2
            initial={mounted ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider"
          >
            Layanan Premium Kami
          </motion.h2>
          <motion.p
            initial={mounted ? { opacity: 0, y: 15 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            Solusi lengkap untuk perjalanan akademik Anda, dari awal hingga kelulusan.
          </motion.p>
        </div>

        {/* Main Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-12 lg:mb-16">
          {mainFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={mounted ? { opacity: 0, y: 30 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <div className="relative group">
                {/* Gradient border effect on hover */}
                <div className={cn(
                  'absolute -inset-[1px] rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-all duration-500',
                  feature.accent === 'teal'
                    ? 'from-teal/0 via-teal/0 to-teal/0 group-hover:from-teal/40 group-hover:via-teal/10 group-hover:to-gold/30'
                    : 'from-gold/0 via-gold/0 to-gold/0 group-hover:from-gold/40 group-hover:via-gold/10 group-hover:to-teal/30'
                )} />
                {/* Hover glow effect */}
                <div className={`absolute -inset-[1px] rounded-2xl ${feature.accent === 'teal' ? 'feature-glow-teal' : 'feature-glow-gold'} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
                <Card className="relative bg-white h-full shadow-xl shadow-charcoal/[0.04] border border-border/40 rounded-2xl overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-charcoal/[0.08] group-hover:-translate-y-1">
                  <CardContent className="p-7 sm:p-8 lg:p-9">
                    {/* Icon with gradient background */}
                    <div className="relative mb-6">
                      <div className={`w-16 h-16 rounded-2xl ${feature.accent === 'teal' ? 'bg-gradient-to-br from-teal/15 to-teal/5' : 'bg-gradient-to-br from-gold/15 to-gold/5'} flex items-center justify-center transition-all duration-500 group-hover:scale-105`}>
                        <feature.icon className={`w-8 h-8 ${feature.accent === 'teal' ? 'text-teal' : 'text-gold'}`} />
                      </div>
                      <div className={`absolute -inset-2 rounded-3xl ${feature.accent === 'teal' ? 'bg-teal/5' : 'bg-gold/5'} blur-xl -z-10 transition-opacity duration-500 opacity-0 group-hover:opacity-100`} />
                    </div>
                    <p className={`text-xs font-bold uppercase tracking-[0.15em] mb-2 ${feature.accent === 'teal' ? 'text-teal' : 'text-gold'}`}>
                      {feature.subtitle}
                    </p>
                    <h3 className="font-serif text-xl lg:text-2xl font-bold text-charcoal mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">{feature.description}</p>
                    
                    {/* Feature list with left-border accent */}
                    <ul className="space-y-0 mb-7">
                      {feature.features.map((f, fi) => (
                        <li key={f} className="flex items-center gap-3 text-sm text-charcoal-light py-2.5 border-l-2 border-transparent pl-0 transition-all duration-300 group-hover:border-l-2" style={{ borderLeftColor: 'transparent' }}>
                          <div className={`flex items-center gap-3 border-l-2 ${feature.accent === 'teal' ? 'border-l-teal/30' : 'border-l-gold/30'} pl-3 py-0.5`}>
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${feature.accent === 'teal' ? 'text-teal' : 'text-gold'}`} />
                            <span>{f}</span>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <Button
                      onClick={() => { setView(feature.view); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      variant={feature.accent === 'teal' ? 'default' : 'outline'}
                      className={cn(
                        'w-full font-semibold transition-all duration-300 hover:scale-[1.02] group',
                        feature.accent === 'teal'
                          ? 'bg-teal hover:bg-teal-dark text-white shadow-lg shadow-teal/20 hover:shadow-xl hover:shadow-teal/30'
                          : 'border-gold/60 text-gold-dark hover:bg-gold hover:text-white hover:border-gold shadow-md shadow-gold/10 hover:shadow-lg hover:shadow-gold/20'
                      )}
                    >
                      {feature.cta}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra Services Grid */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 25 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white rounded-2xl shadow-xl shadow-charcoal/[0.04] border border-border/40 p-7 sm:p-8 lg:p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal/15 to-teal/5 flex items-center justify-center">
                <Shield className="w-6 h-6 text-teal" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal">Dukungan Lebih Lanjut</h3>
                <p className="text-sm text-muted-foreground mt-0.5">Untuk Jurnal Internasional & Tugas Kuliah Anda</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {extraServices.map((service, i) => (
                <motion.button
                  key={service.title}
                  initial={mounted ? { opacity: 0, y: 15 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  onClick={() => { setView('jurnal'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-left p-5 rounded-xl border border-border/40 hover:border-teal/30 bg-gradient-to-br from-cream/30 to-white hover:from-teal/5 hover:to-teal/[0.02] shadow-sm hover:shadow-lg hover:shadow-teal/[0.06] transition-all duration-300 group hover:-translate-y-1 hover:scale-[1.02] relative overflow-hidden"
                >
                  {/* Animated number badge */}
                  <motion.div
                    className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-teal/10 flex items-center justify-center"
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.3, duration: 0.4, ease: 'easeOut' }}
                  >
                    <span className="text-[10px] font-bold text-teal">{i + 1}</span>
                  </motion.div>
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center mb-4 transition-all duration-300 group-hover:from-teal/20 group-hover:to-teal/10 group-hover:scale-110">
                    <service.icon className="w-5 h-5 text-teal transition-colors duration-300 group-hover:text-teal-dark" />
                  </div>
                  <h4 className="font-semibold text-sm text-charcoal mb-1.5 group-hover:text-teal-dark transition-colors duration-300">{service.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{service.desc}</p>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}