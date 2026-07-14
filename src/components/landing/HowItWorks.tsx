'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { Search, FileText, Sparkles, ArrowRight, Check, Trophy, Quote } from 'lucide-react';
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
    icon: Trophy,
    step: '04',
    title: 'Lulus!',
    desc: 'Skripsi siap diajukan. Nikmati kelulusan tepat waktu dengan kualitas yang membanggakan.',
    isFinal: true,
  },
];

const CONFETTI_COLORS = ['#0D9488', '#D4A853', '#14B8A6', '#E8C97A', '#0F766E', '#B8922E'];

function AnimatedCheckmark() {
  const mounted = useMotionMounted();
  return (
    <motion.div
      initial={mounted ? { scale: 0, rotate: -180 } : false}
      whileInView={{ scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
      className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-400/30"
    >
      <motion.div
        initial={mounted ? { pathLength: 0 } : false}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.6 }}
      >
        <Check className="w-4 h-4 text-white" strokeWidth={3} />
      </motion.div>
    </motion.div>
  );
}

function ConfettiParticles() {
  const [particles, setParticles] = useState<Array<{id:number;color:string;left:string;delay:number;size:number;rotation:number}>>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const p = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      left: `${15 + Math.random() * 70}%`,
      delay: Math.random() * 0.5,
      size: 4 + Math.random() * 4,
      rotation: Math.random() * 360,
    }));
    /* eslint-disable react-hooks/set-state-in-effect */
    setParticles(p);
    setMounted(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="confetti-particle"
          style={{
            backgroundColor: p.color,
            left: p.left,
            top: '20%',
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            transform: `rotate(${p.rotation}deg)`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function HowItWorks() {
  const mounted = useMotionMounted();
  const { setView } = useAppStore();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax: subtle Y movement
  const parallaxY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section ref={sectionRef} className="py-12 lg:py-28 bg-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-cream/50 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-20"
        >
          <motion.div
            initial={mounted ? { opacity: 0, y: 15 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-teal/30" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Proses Mudah</p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-teal/30" />
          </motion.div>
          <motion.h2
            initial={mounted ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider"
          >
            Cara Kerja Pena Elit
          </motion.h2>
          <motion.p
            initial={mounted ? { opacity: 0, y: 15 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base"
          >
            Hanya 4 langkah sederhana untuk meraih kelulusan premium.
          </motion.p>
        </motion.div>

        {/* Steps Container with parallax */}
        <motion.div style={{ y: parallaxY }} className="relative">
          {/* Desktop: horizontal gradient progress line */}
          <div className="hidden lg:block absolute top-[3.25rem] left-[12%] right-[12%] h-[2px]">
            <div className="w-full h-full bg-gradient-to-r from-teal/20 via-teal/40 to-emerald-400/40 rounded-full" />
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-teal to-emerald-400 rounded-full"
              initial={mounted ? { width: '0%' } : false}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
            />
          </div>

          {/* Mobile: vertical gradient progress line */}
          <div className="lg:hidden absolute top-12 bottom-12 left-[2.75rem] w-[2px] sm:left-[3.25rem]">
            <div className="w-full h-full bg-gradient-to-b from-teal/20 via-teal/40 to-emerald-400/40 rounded-full" />
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-teal to-emerald-400 rounded-full"
              initial={mounted ? { height: '0%' } : false}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {STEPS.map((item, i) => (
              <motion.div
                key={item.step}
                initial={mounted ? { opacity: 0, y: 30 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative"
              >
                <div className={`relative bg-white rounded-2xl p-6 sm:p-7 border border-border/30 shadow-sm hover:shadow-xl hover:shadow-charcoal/[0.06] hover:-translate-y-1.5 transition-all duration-300 ${item.isFinal ? 'ring-1 ring-emerald-400/20 bg-gradient-to-br from-emerald-50/50 to-white' : 'hover:border-teal/20'}`}>
                  {/* Confetti particles on final step */}
                  {item.isFinal && <ConfettiParticles />}

                  {/* Step icon with gradient background */}
                  <div className="relative mb-5">
                    <div className={`w-[3.25rem] h-[3.25rem] rounded-2xl ${item.isFinal ? 'bg-gradient-to-br from-emerald-400/15 to-emerald-400/5' : 'bg-gradient-to-br from-teal/15 to-teal/5'} flex items-center justify-center transition-all duration-300`}>
                      <item.icon className={`w-6 h-6 ${item.isFinal ? 'text-emerald-500' : 'text-teal'}`} />
                    </div>

                    {/* Step number badge with glow */}
                    <div className={`absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-lg ${item.isFinal ? 'bg-gradient-to-br from-emerald-400 to-emerald-500 shadow-emerald-400/30' : 'bg-gradient-to-br from-teal to-teal-dark shadow-teal/30'}`}>
                      {item.step}
                      <div className={`absolute inset-0 rounded-full ${item.isFinal ? 'bg-emerald-400/30' : 'bg-teal/30'} blur-sm -z-10`} />
                    </div>

                    {/* Animated checkmark for final step */}
                    {item.isFinal && (
                      <div className="absolute -top-2 -left-2">
                        <AnimatedCheckmark />
                      </div>
                    )}
                  </div>

                  <h3 className={`font-serif text-lg font-bold mb-2 ${item.isFinal ? 'text-emerald-700' : 'text-charcoal'}`}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}

                    {/* Hover reveal extra info */}
                    {item.isFinal && (
                      <span className="block mt-2 text-xs text-emerald-600/70 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Selamat! 🎓
                      </span>
                    )}
                  </p>

                  {/* Decorative bottom accent on hover */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-teal to-transparent group-hover:w-3/4 transition-all duration-500 rounded-full" />
                </div>

                {/* Desktop decorative arrow between steps */}
                {i < STEPS.length - 1 && (
                  <motion.div
                    initial={mounted ? { opacity: 0, x: -5 } : false}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + 0.3 }}
                    className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-border/40 items-center justify-center shadow-sm"
                  >
                    <ArrowRight className="w-3 h-3 text-teal/50" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonial Quote */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 lg:mt-20"
        >
          <div className="relative max-w-2xl mx-auto card-premium p-6 sm:p-8 rounded-2xl">
            <div className="quote-watermark">"</div>
            <Quote className="w-6 h-6 text-gold/40 mb-3" />
            <blockquote className="font-serif text-base sm:text-lg text-charcoal/80 leading-relaxed italic mb-4">
              &ldquo;Dari awal pilih templat sampai sidang, semua berjalan lancar. Konsultan yang membimbing saya sangat profesional dan responsif. Skripsi saya mendapat nilai A!&rdquo;
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="avatar-gradient-ring">
                <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
                  <span className="text-sm font-bold text-teal-dark">RA</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-charcoal">Rina Anjani</p>
                <p className="text-xs text-muted-foreground">Mahasiswa Manajemen — Universitas Indonesia</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12 lg:mt-14"
        >
          <Button
            onClick={() => { setView('templates'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="w-full bg-teal hover:bg-teal-dark text-white font-semibold shadow-lg shadow-teal/20 hover:shadow-xl hover:shadow-teal/30 transition-all duration-300 hover:scale-[1.02] px-8 shimmer-btn"
          >
            Mulai Sekarang
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}