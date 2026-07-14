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
import { ChatWidget } from '@/components/landing/ChatWidget';
import { OnboardingModal } from '@/components/landing/OnboardingModal';
import { TemplatesView } from '@/components/templates/TemplatesView';
import { ConsultationView } from '@/components/consultation/ConsultationView';
import { JurnalView } from '@/components/jurnal/JurnalView';
import { AIGeneratorView } from '@/components/ai/AIGeneratorView';
import { PricingView } from '@/components/pricing/PricingView';
import { AboutView } from '@/components/about/AboutView';
import { ContactView } from '@/components/contact/ContactView';
import { PrivacyPolicyView } from '@/components/legal/PrivacyPolicyView';
import { TermsView } from '@/components/legal/TermsView';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { UserDashboard } from '@/components/dashboard/UserDashboard';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { UniversityPartners } from '@/components/landing/UniversityPartners';
import { BlogSection } from '@/components/landing/BlogSection';
import { ScrollProgress } from '@/components/landing/ScrollProgress';
import { CookieConsent } from '@/components/landing/CookieConsent';
import { SearchPalette } from '@/components/landing/SearchPalette';
import { BlogDetailView } from '@/components/blog/BlogDetailView';
import { PaymentView } from '@/components/payment/PaymentView';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Award, BookOpen, Star, Mail, Zap, Clock, TrendingUp, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MotionMountedProvider, useMotionMounted } from '@/lib/motion-context';
import { toast } from 'sonner';

function CTASection() {
  const { setView } = useAppStore();
  const mounted = useMotionMounted();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      toast.error('Masukkan email yang valid');
      return;
    }
    setSubscribed(true);
    setEmail('');
    toast.success('Terima kasih! Anda akan menerima update terbaru.');
  };

  return (
    <section className="relative py-12 lg:py-28 bg-charcoal overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gold/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal/5 rounded-full blur-[150px]" />
      </div>

      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Urgency badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gold/15 to-gold/5 border border-gold/20 rounded-full px-5 py-2 mb-8">
            <Zap className="w-4 h-4 text-gold" />
            <span className="text-sm text-gold font-medium">Promo Spesial — Diskon 25% Paket Premium</span>
            <Clock className="w-3.5 h-3.5 text-gold/70" />
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Siap Lulus dengan{' '}
            <span className="text-gold-gradient">Kualitas Premium?</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Bergabung dengan <span className="text-white/90 font-medium">500+ mahasiswa</span> dari UI, ITB, UGM, dan universitas ternama lainnya yang telah berhasil lulus tepat waktu.
          </p>

          {/* CTA Buttons with enhanced styling */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              onClick={() => { setView('templates'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="relative bg-gradient-to-r from-teal to-teal-dark hover:from-teal-dark hover:to-teal text-white text-base px-8 py-6 shadow-xl shadow-teal/25 group overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center">
                Jelajahi Templat Skripsi
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => { setView('register'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:border-white/30 text-base px-8 py-6 transition-all duration-300"
            >
              <GraduationCap className="w-5 h-5 mr-2" />
              Daftar Gratis Sekarang
            </Button>
          </div>

          {/* Email capture mini-form */}
          <div className="max-w-lg mx-auto mb-14">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Masukkan email untuk info promo..."
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-teal/50 focus:ring-1 focus:ring-teal/30 transition-all min-h-[44px]"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full sm:w-auto bg-gold hover:bg-gold-dark text-white px-6 rounded-xl font-semibold shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 hover:scale-[1.02] min-h-[44px]"
                >
                  Langganan
                </Button>
              </form>
            ) : (
              <motion.div
                initial={mounted ? { opacity: 0, scale: 0.95 } : false}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-2 text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-xl py-3 px-6"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-medium">Anda telah berlangganan! Cek email untuk konfirmasi.</span>
              </motion.div>
            )}
            <p className="text-[11px] text-white/30 mt-2.5">Gratis. Tanpa spam. Berhenti kapan saja.</p>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
            {[
              { icon: BookOpen, label: '8+ Templat', sub: 'Siap Pakai', stat: 'Lengkap' },
              { icon: Star, label: '4.87/5', sub: 'Rating Kepuasan', stat: 'Teruji' },
              { icon: Award, label: '50+ Konsultan', sub: 'Bersertifikasi', stat: 'Ahli' },
              { icon: TrendingUp, label: '98%', sub: 'Tingkat Kelulusan', stat: 'Terbukti' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={mounted ? { opacity: 0, y: 15 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -3, borderColor: 'rgba(212,168,83,0.3)' }}
                className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-xl p-4 transition-all duration-300 cursor-default group"
              >
                <item.icon className="w-6 h-6 text-gold mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-bold text-white">{item.label}</p>
                <p className="text-[11px] text-white/40">{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const pageTransitionVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 20 : -20,
    y: 0,
  }),
  center: {
    opacity: 1,
    x: 0,
    y: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -20 : 20,
    y: 0,
  }),
};

export default function Home() {
  const { currentView, viewDirection } = useAppStore();
  const mounted = useMotionMounted();

  const isDashboard = currentView === 'user-dashboard' || currentView === 'admin-dashboard';
  const isAuth = currentView === 'login' || currentView === 'register';
  const isPayment = currentView === 'payment';

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <>
          <Hero />
          <StatsBar />
          <Features />
          <HowItWorks />
          <UniversityPartners />
          <AISection />
          <Testimonials />
          <BlogSection />
          <PricingSection />
          <FAQSection />
          <CTASection />
        </>;
      case 'templates': return <TemplatesView />;
      case 'consultation': return <ConsultationView />;
      case 'jurnal': return <JurnalView />;
      case 'ai-generator': return <AIGeneratorView />;
      case 'pricing': return <PricingView />;
      case 'blog-detail': return <BlogDetailView />;
      case 'about': return <AboutView />;
      case 'contact': return <ContactView />;
      case 'privacy': return <PrivacyPolicyView />;
      case 'terms': return <TermsView />;
      case 'login': return <LoginForm />;
      case 'register': return <RegisterForm />;
      case 'user-dashboard': return <UserDashboard />;
      case 'admin-dashboard': return <AdminDashboard />;
      case 'payment': return <PaymentView />;
      default: return null;
    }
  };

  return (
    <MotionMountedProvider>
    <div className="min-h-screen flex flex-col">
      {!isAuth && !isDashboard && !isPayment && <Header />}

      <main className="flex-1">
        <AnimatePresence mode="wait" custom={viewDirection}>
          <motion.div
            key={currentView}
            custom={viewDirection}
            variants={pageTransitionVariants}
            initial={mounted ? 'enter' : false}
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'tween', duration: 0.25, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.2 },
            }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {!isAuth && !isDashboard && !isPayment && <Footer />}

      <ScrollProgress />
      <ChatWidget />
      <WhatsAppButton />
      <ScrollToTop />
      <SearchPalette />
      <CookieConsent />
      <OnboardingModal />
    </div>
    </MotionMountedProvider>
  );
}