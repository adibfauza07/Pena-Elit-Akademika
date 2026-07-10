'use client';

import { useAppStore } from '@/store/app-store';
import { Header } from './Header';
import { Hero } from './Hero';
import { StatsBar } from './StatsBar';
import { Features } from './Features';
import { JurnalSection } from './JurnalSection';
import { AIGenerator } from '@/components/ai/AIGenerator';
import { Testimonials } from './Testimonials';
import { PricingCards } from './Pricing';
import { About } from './About';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export function LandingView() {
  const { setView } = useAppStore();

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header />

      <main className="flex-1">
        <Hero />
        <StatsBar />
        <Features />
        <JurnalSection />

        {/* AI Generator Preview */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal section-divider pb-4">
                Fitur AI Canggih
              </h2>
              <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
                Coba generator judul skripsi AI kami secara gratis
              </p>
            </div>
            <AIGenerator />
            <div className="text-center mt-6">
              <Button
                variant="ghost"
                className="text-teal hover:text-teal-dark font-semibold"
                onClick={() => setView('ai-generator')}
              >
                <Sparkles className="mr-2 w-4 h-4" />
                Buka Halaman AI Lengkap
              </Button>
            </div>
          </div>
        </section>

        <Testimonials />

        {/* Pricing */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal section-divider pb-4">
                Pilihan Paket
              </h2>
              <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
                Investasi terbaik untuk kesuksesan akademik Anda
              </p>
            </div>
            <PricingCards />
          </div>
        </section>

        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}