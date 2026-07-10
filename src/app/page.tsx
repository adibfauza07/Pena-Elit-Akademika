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
import { ScrollToTop } from '@/components/landing/ScrollToTop';
import { FAQSection } from '@/components/landing/FAQSection';
import { WhatsAppButton } from '@/components/landing/WhatsAppButton';
import { OnboardingModal } from '@/components/landing/OnboardingModal';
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
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Award, BookOpen, Star } from 'lucide-react';
import { motion } from 'framer-motion';

function CTASection() {
  const { setView } = useAppStore();

  return (
    <section className="relative py-20 lg:py-28 bg-charcoal overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
            <GraduationCap className="w-4 h-4 text-gold" />
            <span className="text-sm text-white/80">Mulai Perjalanan Akademik Anda</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Siap Lulus dengan{' '}
            <span className="text-gold-gradient">Kualitas Premium?</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Bergabung dengan 500+ mahasiswa dari UI, ITB, UGM, dan universitas ternama lainnya yang telah berhasil lulus tepat waktu.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              onClick={() => { setView('templates'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="bg-teal hover:bg-teal-dark text-white text-base px-8 py-6 shadow-lg shadow-teal/25 group"
            >
              Jelajahi Templat Skripsi
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => { setView('register'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="border-white/20 text-white hover:bg-white/10 text-base px-8 py-6"
            >
              Daftar Gratis
            </Button>
          </div>

          {/* Trust logos */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
            {[
              { icon: BookOpen, label: '8+ Templat Skripsi', sub: 'Siap Pakai' },
              { icon: Star, label: '4.87/5 Rating', sub: 'Kepuasan' },
              { icon: Award, label: '50+ Konsultan', sub: 'Bersertifikasi' },
              { icon: GraduationCap, label: '50+ Universitas', sub: 'Terlayani' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4"
              >
                <item.icon className="w-6 h-6 text-gold mx-auto mb-2" />
                <p className="text-sm font-semibold text-white">{item.label}</p>
                <p className="text-[11px] text-white/50">{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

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
            <HowItWorks />
            <AISection />
            <Testimonials />
            <PricingSection />
            <FAQSection />
            <CTASection />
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

      <WhatsAppButton />
      <ScrollToTop />
      <OnboardingModal />
    </div>
  );
}