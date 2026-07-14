'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/app-store';
import type { AppView } from '@/types';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu, X, LogIn, UserCircle, LayoutDashboard, LogOut, Sun, Moon } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { NotificationCenter } from './NotificationCenter';
import { useTheme } from 'next-themes';

const NAV_ITEMS: { label: string; view: AppView }[] = [
  { label: 'Home', view: 'landing' },
  { label: 'Templat Skripsi', view: 'templates' },
  { label: 'Jasa Konsultasi', view: 'consultation' },
  { label: 'Jurnal & Tugas', view: 'jurnal' },
  { label: 'Fitur AI', view: 'ai-generator' },
  { label: 'Pricing', view: 'pricing' },
  { label: 'About Us', view: 'about' },
  { label: 'Contact', view: 'contact' },
];

export function Header() {
  const { currentView, setView, user, setUser, isMobileMenuOpen, setMobileMenuOpen } = useAppStore();
  const { theme, setTheme } = useTheme();
  const motionMounted = useMotionMounted();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (view: AppView) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDashboard = currentView === 'user-dashboard' || currentView === 'admin-dashboard';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isDashboard
          ? 'bg-white/95 backdrop-blur-md shadow-sm header-glow'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.button
            onClick={() => handleNav('landing')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 shrink-0 group"
          >
            <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center overflow-hidden">
              <Image src="/images/logo.png" alt="PENA ELIT" width={36} height={36} className="rounded-full object-cover" />
            </div>
            <div className="hidden sm:block">
              <span className={`font-serif font-bold text-base lg:text-lg leading-tight block transition-all duration-300 ${
                scrolled || isDashboard ? 'text-charcoal group-hover:logo-shimmer' : 'text-white'
              }`}>
                PENA ELIT
              </span>
              <span className={`text-[10px] lg:text-xs tracking-[0.15em] uppercase block transition-all duration-300 ${
                scrolled || isDashboard ? 'text-muted-foreground' : 'text-white/60'
              }`}>
                Akademika
              </span>
            </div>
          </motion.button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? scrolled
                        ? 'text-teal'
                        : 'text-white'
                      : scrolled
                      ? 'text-charcoal-light hover:text-teal hover:bg-teal/[0.04]'
                      : 'text-white/80 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {item.label}
                  {/* Active indicator - sliding dot */}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-dot"
                      className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                        scrolled ? 'bg-teal' : 'bg-gold'
                      }`}
                      style={{ originX: 0.5 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5">
            {/* Dark Mode Toggle */}
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`rounded-full min-w-[44px] min-h-[44px] ${!scrolled && !isDashboard ? 'text-white/80 hover:text-white hover:bg-white/10' : 'text-muted-foreground hover:text-charcoal'}`}
                aria-label={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              >
                <motion.div
                  key={theme}
                  initial={motionMounted ? { rotate: -90, opacity: 0, scale: 0.5 } : false}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </motion.div>
              </Button>
            )}

            {user ? (
              <div className="hidden sm:flex items-center gap-1">
                <div className={`mr-1 ${!scrolled && !isDashboard ? '[&>button]:text-white/80' : ''}`}>
                  <NotificationCenter />
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNav(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                  className={`gap-2 ${!scrolled && !isDashboard ? 'text-white hover:text-white hover:bg-white/10' : ''}`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="hidden lg:inline">Dashboard</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setUser(null);
                    handleNav('landing');
                  }}
                  className={`gap-2 ${!scrolled && !isDashboard ? 'text-white hover:text-white hover:bg-white/10' : ''}`}
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => handleNav('register')}
                className="hidden sm:flex bg-gold hover:bg-gold-dark text-white text-sm font-semibold shadow-md"
                size="sm"
              >
                <LogIn className="w-4 h-4 mr-1.5" />
                Daftar Sekarang
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`xl:hidden min-w-[44px] min-h-[44px] ${!scrolled && !isDashboard ? 'text-white hover:text-white' : ''}`}
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0 glass-card border-l border-white/20" style={{ backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)' }}>
                <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
                <div className="p-5 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal/10 to-gold/10 flex items-center justify-center overflow-hidden">
                      <Image src="/images/logo.png" alt="PENA ELIT" width={36} height={36} className="rounded-lg object-cover" />
                    </div>
                    <div>
                      <span className="font-serif font-bold text-base text-charcoal block">PENA ELIT</span>
                      <span className="text-[10px] text-muted-foreground tracking-[0.15em] uppercase">Akademika</span>
                    </div>
                  </div>
                </div>
                <nav className="p-3 space-y-0.5 overflow-y-auto max-h-[calc(100vh-220px)]">
                  {NAV_ITEMS.map((item, i) => {
                    const isActive = currentView === item.view;
                    return (
                      <motion.button
                        key={item.view}
                        initial={motionMounted ? { opacity: 0, x: 30, filter: 'blur(4px)' } : false}
                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                        onClick={() => handleNav(item.view)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-teal/10 text-teal font-semibold'
                            : 'text-charcoal-light hover:bg-cream/80 hover:text-charcoal'
                        }`}
                      >
                        <span className={isActive ? 'border-l-2 border-teal pl-3 -ml-[2px]' : 'pl-4'}>
                          {item.label}
                        </span>
                      </motion.button>
                    );
                  })}
                  {user && (
                    <motion.button
                      initial={motionMounted ? { opacity: 0, x: 30, filter: 'blur(4px)' } : false}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      transition={{ delay: 0.08 + NAV_ITEMS.length * 0.05, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                      onClick={() => handleNav(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                      className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-charcoal-light hover:bg-cream/80 hover:text-charcoal flex items-center gap-2.5 transition-all duration-200"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </motion.button>
                  )}
                </nav>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border/50">
                  {user ? (
                    <div className="flex items-center gap-3 px-3 py-2">
                      <div className="avatar-gradient-ring">
                        <div className="w-9 h-9 rounded-full bg-cream flex items-center justify-center">
                          <UserCircle className="w-5 h-5 text-teal" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-charcoal truncate">{user.name}</p>
                        <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-50 transition-colors" onClick={() => { setUser(null); handleNav('landing'); }}>
                        <LogOut className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-2.5">
                      <Button variant="outline" className="flex-1 h-11 rounded-xl font-medium" onClick={() => handleNav('login')}>Masuk</Button>
                      <Button className="flex-1 h-11 rounded-xl bg-teal-gradient hover:opacity-90 text-white font-semibold shadow-md shadow-teal/20" onClick={() => handleNav('register')}>Daftar</Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}