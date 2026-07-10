'use client';

import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { AIGenerator } from '@/components/ai/AIGenerator';
import { ArrowLeft } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

export function AIGeneratorView() {
  const { setView } = useAppStore();

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header scrolled />

      <main className="flex-1 pt-24 pb-16">
        <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mb-8">
          <button
            onClick={() => setView('landing')}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-teal mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </button>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal section-divider pb-4">
            Generator Judul Skripsi AI
          </h1>
          <p className="text-muted-foreground mt-4">
            Gunakan teknologi AI terkini untuk menghasilkan judul skripsi yang unik, relevan,
            dan belum pernah diteliti sebelumnya.
          </p>
        </div>

        <AIGenerator fullPage />
      </main>

      <Footer />
    </div>
  );
}