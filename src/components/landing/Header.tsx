'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/app-store';
import type { AppView } from '@/types';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu, X, LogIn, UserCircle, LayoutDashboard, LogOut } from 'lucide-react';
import Image from 'next/image';
import { NotificationCenter } from './NotificationCenter';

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
  const [scrolled, setScrolled] = useState(false);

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
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button onClick={() => handleNav('landing')} className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center overflow-hidden">
              <Image src="/images/logo.png" alt="PENA ELIT" width={36} height={36} className="rounded-full object-cover" />
            </div>
            <div className="hidden sm:block">
              <span className="font-serif font-bold text-base lg:text-lg text-charcoal leading-tight block">
                PENA ELIT
              </span>
              <span className="text-[10px] lg:text-xs text-muted-foreground tracking-[0.15em] uppercase block">
                Akademika
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === item.view
                    ? 'text-teal bg-teal/5'
                    : scrolled
                    ? 'text-charcoal-light hover:text-teal hover:bg-teal/5'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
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
                  className={`xl:hidden ${!scrolled && !isDashboard ? 'text-white hover:text-white' : ''}`}
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
                <div className="p-6 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center overflow-hidden">
                      <Image src="/images/logo.png" alt="PENA ELIT" width={36} height={36} className="rounded-full object-cover" />
                    </div>
                    <div>
                      <span className="font-serif font-bold text-base text-charcoal block">PENA ELIT</span>
                      <span className="text-[10px] text-muted-foreground tracking-[0.15em] uppercase">Akademika</span>
                    </div>
                  </div>
                </div>
                <nav className="p-4 space-y-1">
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.view}
                      onClick={() => handleNav(item.view)}
                      className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        currentView === item.view
                          ? 'bg-teal/10 text-teal'
                          : 'text-charcoal-light hover:bg-cream hover:text-charcoal'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  {user && (
                    <button
                      onClick={() => handleNav(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                      className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-charcoal-light hover:bg-cream hover:text-charcoal flex items-center gap-2"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </button>
                  )}
                </nav>
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
                  {user ? (
                    <div className="flex items-center gap-3 px-4 py-2">
                      <UserCircle className="w-8 h-8 text-teal" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-charcoal truncate">{user.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => { setUser(null); handleNav('landing'); }}>
                        <LogOut className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" onClick={() => handleNav('login')}>Masuk</Button>
                      <Button className="flex-1 bg-teal hover:bg-teal-dark text-white" onClick={() => handleNav('register')}>Daftar</Button>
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