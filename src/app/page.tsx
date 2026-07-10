'use client';

import { useAppStore } from '@/store/app-store';
import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { Hero } from '@/components/landing/Hero';
import { StatsBar } from '@/components/landing/StatsBar';
import { Features } from '@/components/landing/Features';
import { AISection } from '@/components/landing/AISection';
import { Testimonials } from '@/components/landing/Testimonials';
import { Pricing as PricingSection } from '@/components/landing/PricingSection';
import { TemplatesView } from '@/components/templates/TemplatesView';
import { ConsultationView } from '@/components/consultation/ConsultationView';
import { JurnalView } from '@/components/jurnal/JurnalView';
import { AIGeneratorView } from '@/components/ai/AIGeneratorView';
import { PricingView } from '@/components/pricing/PricingView';
import { AboutView } from '@/components/about/AboutView';
import { ContactView } from '@/components/contact/ContactView';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { UserDashboard } from '@/components/dashboard/UserDashboard';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';

export default function Home() {
  const { currentView } = useAppStore();

  const isDashboard = currentView === 'user-dashboard' || currentView === 'admin-dashboard';
  const isAuth = currentView === 'login' || currentView === 'register';

  return (
    <div className="min-h-screen flex flex-col">
      {!isAuth && !isDashboard && <Header />}

      <main className="flex-1">
        {currentView === 'landing' && (
          <>
            <Hero />
            <StatsBar />
            <Features />
            <AISection />
            <Testimonials />
            <PricingSection />
            {/* About preview */}
            <section className="py-16 bg-charcoal">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="font-serif text-3xl font-bold text-white mb-4">Siap Memulai Perjalanan Akademik Premium Anda?</h2>
                <p className="text-white/70 mb-8">Bergabung dengan 500+ mahasiswa yang telah berhasil lulus dengan bantuan Pena Elit Akademika.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#pricing" className="inline-flex items-center justify-center px-8 py-3 bg-teal hover:bg-teal-dark text-white rounded-lg font-semibold transition-colors">
                    Lihat Paket Harga
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {currentView === 'templates' && <TemplatesView />}
        {currentView === 'consultation' && <ConsultationView />}
        {currentView === 'jurnal' && <JurnalView />}
        {currentView === 'ai-generator' && <AIGeneratorView />}
        {currentView === 'pricing' && <PricingView />}
        {currentView === 'about' && <AboutView />}
        {currentView === 'contact' && <ContactView />}
        {currentView === 'login' && <LoginForm />}
        {currentView === 'register' && <RegisterForm />}
        {currentView === 'user-dashboard' && <UserDashboard />}
        {currentView === 'admin-dashboard' && <AdminDashboard />}
      </main>

      {!isAuth && !isDashboard && <Footer />}
    </div>
  );
}