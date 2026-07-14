'use client';

import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Headphones, Gift } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useMotionMounted } from '@/lib/motion-context';

function FloatingParticles() {
  const [particles, setParticles] = useState<Array<{id:number;x:number;y:number;size:number;duration:number;delay:number;opacity:number}>>([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 8 : 18;
    /* eslint-disable react-hooks/set-state-in-effect */
    setParticles(Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      duration: Math.random() * 8 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.3 + 0.1,
    })));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? 'rgba(212, 168, 83, 0.6)' : 'rgba(255, 255, 255, 0.4)',
          }}
          animate={{
            y: [0, -30, 10, -20, 0],
            x: [0, 10, -8, 15, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity * 0.7, p.opacity * 1.3, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function GeometricDecoration() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5]);

  return (
    <motion.div
      ref={ref}
      className="absolute right-4 sm:right-10 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:block"
      style={{ perspective: 800 }}
    >
      <motion.div
        style={{ y, rotate }}
        animate={{
          rotateX: [0, 5, -3, 2, 0],
          rotateY: [0, -5, 3, -2, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        {/* Outer ring */}
        <div className="w-48 h-48 lg:w-72 lg:h-72 rounded-full border border-gold/20 relative">
          <div className="absolute inset-4 rounded-full border border-gold/15" />
          <div className="absolute inset-8 rounded-full border border-teal/15" />
          {/* Corner accent */}
          <motion.div
            className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-gold/60"
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-1.5 -left-1.5 w-3 h-3 rounded-full bg-teal/60"
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
          />
          {/* Center diamond */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 lg:w-8 lg:h-8 border border-gold/40 rotate-45"
            animate={{ rotate: [45, 135, 225, 315, 45] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        {/* Floating accent dots */}
        <motion.div
          className="absolute -top-8 left-8 w-2 h-2 rounded-full bg-gold/50"
          animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-6 right-12 w-1.5 h-1.5 rounded-full bg-teal-light/50"
          animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const { setView } = useAppStore();
  const mounted = useMotionMounted();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden lg:items-start lg:pt-28">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt="Library Background"
          fill
          className="object-cover scale-105"
          priority
        />
        {/* Refined gradient overlay - less opacity to show background */}
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/80 via-charcoal/50 to-teal-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-charcoal/20" />
      </div>

      {/* Floating particles */}
      <FloatingParticles />

      {/* Decorative blurred orbs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gold/8 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-teal/8 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-dark/5 rounded-full blur-[150px]" />

      {/* Geometric decoration */}
      <GeometricDecoration />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-32 lg:py-0">
        <div className="max-w-3xl lg:max-w-[52rem]">
          {/* Top badge */}
          <motion.div
            initial={mounted ? { opacity: 0, y: 30, scale: 0.95 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 bg-white/[0.07] backdrop-blur-md border border-white/[0.12] rounded-full px-5 py-2.5 mb-3 shadow-lg shadow-black/10">
              <div className="relative">
                <Sparkles className="w-4 h-4 text-gold" />
                <motion.div
                  className="absolute inset-0 text-gold"
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-4 h-4" />
                </motion.div>
              </div>
              <span className="text-sm text-white/90 font-medium tracking-wide">Layanan Akademik Premium #1 di Indonesia</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={mounted ? { opacity: 0, y: 30 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.08] mb-5 tracking-tight"
          >
            Pena Elit Akademika:{'\u00A0'}
            <span className="text-gold-gradient">Jalan Pintas Menuju Kelulusan Premium.</span>
          </motion.h1>

          {/* Subheadline with typing cursor effect */}
          <motion.p
            initial={mounted ? { opacity: 0, y: 30 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base lg:text-lg text-white/65 leading-relaxed mb-10 max-w-2xl"
          >
            <span>Satu-satunya partner Anda untuk Templat Skripsi Siap Pakai, Konsultasi Ahli, dan Dukungan Jurnal Internasional. Lulus Tepat Waktu dengan Kualitas Elit.</span>
            <span className="typing-cursor ml-0.5 inline-block w-[2px] h-[1.1em] align-text-bottom bg-gold/80" />
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={mounted ? { opacity: 0, y: 30 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center"
          >
            {/* Primary CTA with animated gradient border */}
            <div className="cta-gradient-border-wrapper group relative rounded-xl w-full sm:w-auto">
              <div className="cta-gradient-border-anim absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Button
                size="lg"
                onClick={() => { setView('templates'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="relative bg-teal hover:bg-teal-dark text-white text-sm sm:text-base font-semibold px-7 sm:px-9 py-[1.35rem] sm:py-6 shadow-xl shadow-teal/30 hover:shadow-2xl hover:shadow-teal/40 group w-full sm:w-auto justify-center transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] rounded-xl"
              >
                {/* Glow effect layer */}
                <span className="absolute inset-0 rounded-xl bg-teal/50 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                <span className="relative">Pesan Templat</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 relative group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            {/* Secondary CTA with animated gradient border */}
            <div className="cta-gradient-border-wrapper-outline group relative rounded-xl w-full sm:w-auto">
              <div className="cta-gradient-border-anim-outline absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Button
                size="lg"
                variant="outline"
                onClick={() => { setView('consultation'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-transparent border-white/25 text-white hover:bg-white/[0.08] hover:text-white hover:border-white/40 text-sm sm:text-base font-semibold px-7 sm:px-9 py-[1.35rem] sm:py-6 backdrop-blur-md w-full sm:w-auto justify-center shadow-lg shadow-black/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] rounded-xl relative z-10"
              >
                Jadwalkan Konsultasi
              </Button>
            </div>
          </motion.div>

          {/* Trust indicators - pill badges with icons */}
          <motion.div
            initial={mounted ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 sm:mt-20 lg:mt-20 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            {[
              { icon: Gift, label: 'Gratis Konsultasi Awal' },
              { icon: ShieldCheck, label: 'Garansi Kepuasan' },
              { icon: Headphones, label: '24/7 Support' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={mounted ? { opacity: 0, x: -10 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.12 }}
                className="inline-flex items-center gap-2.5 bg-white/[0.06] backdrop-blur-sm border border-white/[0.1] rounded-full px-5 py-2.5 text-white/70 text-xs sm:text-sm hover:bg-white/[0.1] hover:text-white/90 transition-all duration-300 cursor-default"
              >
                <item.icon className="w-4 h-4 text-emerald-400/80" />
                <span className="font-medium">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
}