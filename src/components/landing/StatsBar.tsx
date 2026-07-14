'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { Users, Building2, FileText, ThumbsUp } from 'lucide-react';

const STATS = [
  { icon: Users, value: 500, suffix: '+', label: 'Mahasiswa Terbantu' },
  { icon: Building2, value: 50, suffix: '+', label: 'Universitas' },
  { icon: FileText, value: 1000, suffix: '+', label: 'Templat Terjual' },
  { icon: ThumbsUp, value: 98, suffix: '%', label: 'Tingkat Kepuasan' },
];

/** Ease-out cubic for a natural deceleration feel */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function formatNumber(n: number): string {
  return n.toLocaleString('id-ID');
}

function useCountUp(
  target: number,
  shouldStart: boolean,
  durationMs: number = 2000
): { display: string; isCounting: boolean } {
  const [current, setCurrent] = useState(0);
  const [isCounting, setIsCounting] = useState(false);

  const resetAndStart = useCallback(() => {
    setCurrent(0);
    setIsCounting(true);
  }, []);

  // When shouldStart becomes true, begin counting
  useEffect(() => {
    if (!shouldStart) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    resetAndStart();

    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const easedProgress = easeOutCubic(progress);
      const value = Math.round(easedProgress * target);

      setCurrent(value);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCurrent(target);
        setIsCounting(false);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [shouldStart, target, durationMs, resetAndStart]);

  return { display: formatNumber(current), isCounting };
}

function StatCounter({
  stat,
  index,
  isInView,
}: {
  stat: (typeof STATS)[number];
  index: number;
  isInView: boolean;
}) {
  const mounted = useMotionMounted();
  const staggerDelay = index * 250; // 0ms, 250ms, 500ms, 750ms
  const [hasStarted, setHasStarted] = useState(false);

  // Stagger the start of each counter
  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => setHasStarted(true), staggerDelay);
    return () => clearTimeout(timer);
  }, [isInView, staggerDelay]);

  const { display, isCounting } = useCountUp(stat.value, hasStarted);

  return (
    <motion.div
      initial={mounted ? { opacity: 0, y: 24, scale: 0.92 } : false}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 24, scale: 0.92 }
      }
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`flex items-center gap-3 sm:gap-4 py-4 px-4 sm:px-6 relative ${
        index < STATS.length - 1 ? 'lg:border-r lg:border-border/60' : ''
      } ${index < 2 ? 'border-b border-border/40 sm:border-b-0' : ''} ${index % 2 === 0 && index < STATS.length - 1 ? 'border-r sm:border-r-0 border-border/25 sm:border-border-0' : ''}`}
    >
      {/* Mobile decorative center divider (between left/right columns) */}
      {index % 2 === 0 && index < STATS.length - 1 && (
        <div className="absolute top-1/2 -translate-y-1/2 -right-0 w-px h-8 bg-gradient-to-b from-transparent via-teal/20 to-transparent sm:hidden" />
      )}
      {/* Mobile decorative horizontal divider (between rows) */}
      {index < 2 && (
        <div className="absolute -bottom-0 left-1/2 -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent sm:hidden" />
      )}
      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0">
        <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-teal" />
      </div>
      <div className="min-w-0">
        <div
          className={`text-xl sm:text-2xl font-serif font-bold leading-tight transition-colors duration-500 relative ${
            isCounting
              ? 'text-gold-gradient'
              : hasStarted && !isCounting
                ? 'stat-shimmer-active text-charcoal'
                : 'text-charcoal'
          }`}
          style={
            isCounting
              ? {
                  textShadow: '0 0 12px rgba(212, 168, 83, 0.3)',
                }
              : {
                  textShadow: 'none',
                }
          }
        >
          {display}
          {stat.suffix}
          {/* Subtle pulse glow after count-up finishes */}
          {hasStarted && !isCounting && (
            <motion.span
              className="absolute inset-0 rounded-md bg-gold/[0.06] blur-sm"
              initial={mounted ? { opacity: 0.8 } : false}
              animate={{ opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
          )}
        </div>
        <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
      </div>
    </motion.div>
  );
}

export function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <section className="relative -mt-16 z-10 max-w-6xl mx-auto px-4 sm:px-6">
      <div
        ref={containerRef}
        className="bg-white rounded-2xl shadow-xl shadow-charcoal/5 border border-border/50 p-2 sm:p-3"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <StatCounter
              key={stat.label}
              stat={stat}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}