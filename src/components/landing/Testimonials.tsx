'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TESTIMONIALS_DATA } from '@/data/mock-data';
import { motion, AnimatePresence } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { Star, ChevronLeft, ChevronRight, Diamond } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { Testimonial } from '@/types';

/* ------------------------------------------------------------------ */
/*  Responsive hook – how many cards per slide                        */
/* ------------------------------------------------------------------ */
function useItemsPerSlide() {
  const [itemsPerSlide, setItemsPerSlide] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setItemsPerSlide(1);      // mobile
      else if (window.innerWidth < 1024) setItemsPerSlide(2); // tablet
      else setItemsPerSlide(3);                               // desktop
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return itemsPerSlide;
}

/* ------------------------------------------------------------------ */
/*  Chunk helper                                                       */
/* ------------------------------------------------------------------ */
function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/* ------------------------------------------------------------------ */
/*  Slide animation variants                                           */
/* ------------------------------------------------------------------ */
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

/* ------------------------------------------------------------------ */
/*  Individual Testimonial Card                                        */
/* ------------------------------------------------------------------ */
function TestimonialCard({ testimonial: t }: { testimonial: Testimonial }) {
  const mounted = useMotionMounted();
  return (
    <Card className="h-full bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-400 overflow-hidden border-0 group relative">
      {/* Gradient left border accent */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-teal via-teal-light to-gold opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Subtle gradient overlay on hover */}
      <div className="testimonial-gradient-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl z-[1]" />

      {/* Animated quote mark decorative element */}
      <motion.div
        className="absolute top-3 right-4 z-[2] pointer-events-none select-none"
        initial={mounted ? { opacity: 0, scale: 0.8 } : false}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="quote-mark-deco relative">
          <span className="font-serif text-5xl leading-none text-gold/10 group-hover:text-gold/20 transition-colors duration-500">&ldquo;</span>
          <motion.span
            className="absolute inset-0 font-serif text-5xl leading-none text-gold/10 blur-sm"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >&ldquo;</motion.span>
        </div>
      </motion.div>

      <CardContent className="p-6 relative z-10 flex flex-col h-full">
        {/* University badge */}
        <div className="mb-4">
          <Badge
            variant="secondary"
            className="uni-badge px-3 py-1 text-[11px] font-medium text-charcoal-light/80 bg-cream/80 rounded-lg cursor-default border border-border/20"
          >
            {t.university}
          </Badge>
        </div>

        {/* Comment */}
        <p className="text-sm text-charcoal-light leading-relaxed mb-4 relative z-10 flex-1">
          {t.comment}
        </p>

        {/* Star rating with enhanced visual */}
        <div className="flex gap-1 mb-5">
          {Array.from({ length: 5 }).map((_, si) => (
            <motion.div
              key={si}
              initial={mounted ? { opacity: 0, scale: 0 } : false}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + si * 0.08, duration: 0.3, ease: 'easeOut' }}
            >
              <Star
                className={`w-4 h-4 transition-all duration-300 ${
                  si < t.rating
                    ? 'text-gold fill-gold drop-shadow-[0_0_3px_rgba(212,168,83,0.4)]'
                    : 'text-gray-200 scale-90'
                } ${si < t.rating ? 'group-hover:drop-shadow-[0_0_6px_rgba(212,168,83,0.6)] group-hover:scale-110' : ''}`}
              />
            </motion.div>
          ))}
        </div>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-border/30">
          {/* Larger avatar with gradient ring */}
          <div className="avatar-gradient-ring shrink-0">
            <Avatar className="w-12 h-12 border-0">
              <AvatarFallback className="bg-cream text-teal text-sm font-bold border-0">
                {t.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-charcoal truncate">{t.name}</p>
            <p className="text-xs text-muted-foreground truncate">{t.major}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Testimonials Section                                          */
/* ------------------------------------------------------------------ */
export function Testimonials() {
  const mounted = useMotionMounted();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const itemsPerSlide = useItemsPerSlide();
  const timeoutRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slides = chunkArray(TESTIMONIALS_DATA, itemsPerSlide);
  const totalSlides = slides.length;

  const goToSlide = useCallback(
    (index: number) => {
      setDirection(index > currentSlide ? 1 : -1);
      setCurrentSlide(index);
    },
    [currentSlide],
  );

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  /* Auto-scroll every 5 s */
  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    timeoutRef.current = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => {
      if (timeoutRef.current) clearInterval(timeoutRef.current);
    };
  }, [isPaused, nextSlide, totalSlides]);

  /* Reset to first slide when breakpoint changes */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setCurrentSlide(0);
    setDirection(0);
  }, [itemsPerSlide]);
  /* eslint-enable react-hooks/set-state-in-effect */

  return (
    <section className="py-12 lg:py-28 bg-cream relative overflow-hidden">
      {/* Subtle dot-grid background pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025] text-charcoal"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Texture overlay */}
      <div className="texture-overlay absolute inset-0 pointer-events-none" />

      {/* Decorative gradient orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-teal/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full bg-gold/[0.03] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* -------- Section Header with Diamond decorator -------- */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-teal/40" />
            <Diamond className="w-3.5 h-3.5 text-gold/60" />
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-teal/40" />
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">
            Apa Kata Mereka?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Telah membantu ratusan mahasiswa dari berbagai universitas ternama di
            Indonesia.
          </p>
        </motion.div>

        {/* -------- Carousel -------- */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 30 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Previous arrow – hidden on mobile */}
          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-white border border-border/40 text-charcoal hover:bg-teal hover:text-white hover:border-teal transition-all duration-300 shadow-sm hover:shadow-md"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Next arrow – hidden on mobile */}
          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-white border border-border/40 text-charcoal hover:bg-teal hover:text-white hover:border-teal transition-all duration-300 shadow-sm hover:shadow-md"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slides viewport */}
          <div className="overflow-hidden mx-4 md:mx-14">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'tween', duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
                  opacity: { duration: 0.35 },
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {slides[currentSlide]?.map((t, i) => (
                  <TestimonialCard key={t.id} testimonial={t} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2.5 mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-[10px] h-[10px] bg-teal shadow-sm shadow-teal/30'
                    : 'w-2 h-2 bg-border hover:bg-teal/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* -------- University Logos -------- */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-xs text-muted-foreground/70 uppercase tracking-[0.2em] font-medium mb-6">
            Dipercaya oleh mahasiswa dari
          </p>
          <div className="flex flex-wrap justify-center gap-2 lg:gap-4">
            {[
              'Universitas Indonesia',
              'ITB',
              'UGM',
              'Universitas Airlangga',
              'Universitas Brawijaya',
              'UNDIP',
            ].map((uni, i) => (
              <motion.div
                key={uni}
                initial={mounted ? { opacity: 0, y: 10 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Badge
                  variant="secondary"
                  className="uni-badge px-5 py-2.5 text-xs font-medium text-charcoal-light bg-white rounded-xl cursor-default"
                >
                  {uni}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}