'use client';

import { motion } from 'framer-motion';
import { Search, FileText, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';

const STEPS = [
  {
    icon: Search,
    step: '01',
    title: 'Pilih Templat',
    desc: 'Cari templat sesuai jurusan dan universitas Anda. Filter berdasarkan kategori, keminatan, dan format.',
  },
  {
    icon: FileText,
    step: '02',
    title: 'Isi Data Anda',
    desc: 'Ganti nama, judul, dan masukkan data penelitian Anda. Format sudah sempurna sesuai standar.',
  },
  {
    icon: Sparkles,
    step: '03',
    title: 'Konsultasi (Opsional)',
    desc: 'Gunakan jasa konsultasi 1-on-1 dengan ahli untuk bimbingan lebih mendalam dan olah data.',
  },
  {
    icon: CheckCircle,
    step: '04',
    title: 'Lulus!',
    desc: 'Skripsi siap diajukan. Nikmati kelulusan tepat waktu dengan kualitas yang membanggakan.',
  },
];

export function HowItWorks() {
  const { setView } = useAppStore();

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal mb-3">Proses Mudah</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider">
            Cara Kerja Pena Elit
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hanya 4 langkah sederhana untuk meraih kelulusan premium.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STEPS.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative"
            >
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px border-t-2 border-dashed border-border" />
              )}
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal/10 to-cream flex items-center justify-center mb-5 relative">
                  <item.icon className="w-6 h-6 text-teal" />
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-teal text-white text-[10px] font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            onClick={() => { setView('templates'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="bg-teal hover:bg-teal-dark text-white group"
          >
            Mulai Sekarang
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}