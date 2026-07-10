'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useAppStore } from '@/store/app-store';
import type { AppView } from '@/types';

const HIDDEN_VIEWS: AppView[] = [
  'user-dashboard',
  'admin-dashboard',
  'login',
  'register',
];

const SCROLL_THRESHOLD = 100;

export function ScrollProgress() {
  const currentView = useAppStore((s) => s.currentView);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const rafId = useRef<number>(0);

  const updateProgress = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    setProgress(Math.min(scrollPercent, 100));
    setVisible(scrollTop > SCROLL_THRESHOLD);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
      rafId.current = requestAnimationFrame(updateProgress);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [updateProgress]);

  // Reset progress when view changes
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setProgress(0);
    setVisible(false);
  }, [currentView]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const isHidden = HIDDEN_VIEWS.includes(currentView);

  if (isHidden) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[60] h-[3px] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden="true"
      role="presentation"
    >
      <div
        className="h-full bg-gradient-to-r from-teal to-gold will-change-transform origin-left"
        style={{
          transform: `scaleX(${progress / 100})`,
          boxShadow:
            '0 0 8px rgba(13, 148, 136, 0.5), 0 0 16px rgba(212, 168, 83, 0.3)',
        }}
      />
    </div>
  );
}