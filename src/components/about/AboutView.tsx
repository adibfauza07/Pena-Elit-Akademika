'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Eye, Award, Users, BookOpen, CheckCircle, Sparkles, GraduationCap, Building2 } from 'lucide-react';

/* ---------- count-up hook ---------- */
function useCountUp(end: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (startOnView && !inView) return;
    let startTime: number | null = null;
    let raf: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * end));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, duration, inView, startOnView]);

  return { count, ref };
}

/* ---------- data ---------- */
const MILESTONES = [
  { year: '2021', title: 'Pendirian', desc: 'Pena Elit Akademika resmi didirikan oleh sekelompok akademisi dan profesional.' },
  { year: '2022', title: '100 Klien Pertama', desc: 'Berhasil membantu 100+ mahasiswa dari berbagai universitas di Indonesia.' },
  { year: '2023', title: 'Fitur AI Diluncurkan', desc: 'Peluncuran Generator Judul Skripsi AI untuk membantu inspirasi penelitian.' },
  { year: '2024', title: 'Ekspansi Layanan', desc: 'Perluasan ke layanan jurnal internasional dan 50+ konsultan ahli bergabung.' },
];

const STATS = [
  { icon: Users, value: 500, suffix: '+', label: 'Mahasiswa Terbantu' },
  { icon: Building2, value: 50, suffix: '+', label: 'Universitas Mitra' },
  { icon: Award, value: 98, suffix: '%', label: 'Tingkat Kepuasan' },
  { icon: GraduationCap, value: 50, suffix: '+', label: 'Konsultan Ahli' },
];

const WHY_ITEMS = [
  { icon: CheckCircle, title: 'Garansi Kepuasan', desc: 'Jika tidak puas, kami akan merevisi hingga Anda 100% puas.' },
  { icon: BookOpen, title: 'Konsultan Bersertifikat', desc: 'Semua konsultan memiliki gelar minimal S2 dari universitas terkemuka.' },
  { icon: Award, title: '98% Tingkat Kepuasan', desc: 'Dibuktikan dengan ratusan testimoni positif dari mahasiswa.' },
  { icon: Users, title: '1-on-1 Bimbingan', desc: 'Konsultasi privat langsung dengan ahli, bukan template umum.' },
  { icon: Target, title: 'Tepat Waktu', desc: 'Komitmen deadline. 95% klien kami lulus tepat waktu.' },
  { icon: BookOpen, title: 'Multi Disiplin', desc: 'Melayani 50+ jurusan dari berbagai fakultas dan universitas.' },
];

function StatCounter({ icon: Icon, value, suffix, label }: { icon: typeof Users; value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value, 2000);
  return (
    <div className="glass-card rounded-xl p-6 text-center hover-lift group">
      <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-teal/20 transition-colors icon-pulse-hover">
        <Icon className="w-5 h-5 text-teal" />
      </div>
      <span ref={ref} className="text-3xl lg:text-4xl font-serif font-bold text-charcoal stat-shimmer-active">
        {count}{suffix}
      </span>
      <p className="text-xs text-muted-foreground mt-1 font-medium">{label}</p>
    </div>
  );
}

export function AboutView() {
  return (
    <div className="pt-24 pb-16 min-h-screen gradient-mesh-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
            <Sparkles className="w-4 h-4 text-gold" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
          </div>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">Tentang Pena Elit Akademika</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kami hadir sebagai solusi premium untuk permasalahan akademik mahasiswa Indonesia.
          </p>
        </motion.div>

        {/* Stats Counter Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-14"
        >
          {STATS.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </motion.div>

        {/* Story + Mission/Vision */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="bg-white rounded-2xl shadow-lg border border-border/50 p-5 sm:p-8 lg:p-12 mb-12 relative overflow-hidden">
          {/* Decorative corner accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal/[0.04] to-transparent rounded-bl-full pointer-events-none" />
          <div className="grid lg:grid-cols-2 gap-10 relative z-10">
            <div>
              <h2 className="font-serif text-2xl font-bold text-charcoal mb-4">Cerita Kami</h2>
              <div className="space-y-4 text-sm text-charcoal-light leading-relaxed">
                <p>
                  Pena Elit Akademika didirikan oleh sekelompok akademisi dan profesional yang memahami 
                  betapa menantangnya perjalanan menyelesaikan skripsi, tesis, dan disertasi. 
                  Kami percaya setiap mahasiswa berhak mendapatkan dukungan berkualitas tinggi.
                </p>
                <p>
                  Dengan tim konsultan berpengalaman dari berbagai universitas ternama di Indonesia, 
                  kami telah membantu lebih dari 500 mahasiswa dari 50+ universitas untuk lulus tepat waktu 
                  dengan hasil yang membanggakan.
                </p>
                <p>
                  Inovasi terbaru kami, fitur Generator Judul Skripsi AI, memungkinkan mahasiswa 
                  mendapatkan inspirasi judul penelitian yang kreatif dan orisinal dalam hitungan detik.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div whileHover={{ scale: 1.03, y: -4 }} className="bg-teal/5 rounded-xl p-5 text-center hover-lift cursor-default">
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mx-auto mb-3 icon-pulse-hover">
                  <Target className="w-6 h-6 text-teal" />
                </div>
                <h3 className="font-serif font-bold text-charcoal mb-1">Misi</h3>
                <p className="text-xs text-muted-foreground">Menyediakan solusi akademik premium yang terjangkau untuk semua mahasiswa Indonesia</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03, y: -4 }} className="bg-gold/5 rounded-xl p-5 text-center hover-lift cursor-default">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-3 icon-pulse-hover">
                  <Eye className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-serif font-bold text-charcoal mb-1">Visi</h3>
                <p className="text-xs text-muted-foreground">Menjadi platform layanan akademik terdepan dan terpercaya di Asia Tenggara</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03, y: -4 }} className="bg-teal/5 rounded-xl p-5 text-center hover-lift cursor-default">
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mx-auto mb-3 icon-pulse-hover">
                  <Award className="w-6 h-6 text-teal" />
                </div>
                <h3 className="font-serif font-bold text-charcoal mb-1">Kualitas</h3>
                <p className="text-xs text-muted-foreground">Standar kualitas tinggi dengan konsultan bersertifikasi dan bergelar master/doktor</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03, y: -4 }} className="bg-gold/5 rounded-xl p-5 text-center hover-lift cursor-default">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-3 icon-pulse-hover">
                  <Users className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-serif font-bold text-charcoal mb-1">Tim Ahli</h3>
                <p className="text-xs text-muted-foreground">50+ konsultan ahli dari berbagai disiplin ilmu dan universitas terkemuka</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-14"
        >
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">Perjalanan Kami</h2>
            <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-teal to-gold" />
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 sm:left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-teal/30 via-gold/30 to-teal/10 lg:-translate-x-px" />
            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`relative flex items-start gap-6 ${
                    i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 sm:left-6 lg:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-teal to-gold shadow-md shadow-teal/20 z-10 mt-1.5" />
                  {/* Content */}
                  <div className={`ml-10 sm:ml-14 lg:ml-0 lg:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8'}`}>
                    <span className="inline-block text-xs font-bold text-teal bg-teal/10 px-2.5 py-1 rounded-full mb-2">{m.year}</span>
                    <h3 className="font-serif font-bold text-charcoal mb-1">{m.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                  </div>
                  {/* Spacer for the other side */}
                  <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mengapa Memilih Kami */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">Mengapa Memilih Kami?</h2>
            <p className="text-sm text-muted-foreground">Keunggulan layanan yang membedakan kami dari yang lain.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {WHY_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.07 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-xl border border-border/50 p-6 hover:border-teal/25 hover:shadow-lg hover:shadow-teal/[0.06] transition-all duration-300 group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center mb-3 group-hover:bg-teal/20 transition-colors icon-pulse-hover">
                  <item.icon className="w-5 h-5 text-teal group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-sm text-charcoal mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}