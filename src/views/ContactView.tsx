'use client';

import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { Contact } from '@/components/landing/Contact';
import { ArrowLeft } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

export function ContactView() {
  const { setView } = useAppStore();

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header scrolled />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto mb-2">
          <button
            onClick={() => setView('landing')}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-teal mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </button>
        </div>
        <Contact />
      </main>

      <Footer />
    </div>
  );
}