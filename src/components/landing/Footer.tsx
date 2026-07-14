'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/store/app-store';
import Image from 'next/image';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube, Send, ArrowUp } from 'lucide-react';
import { toast } from 'sonner';

export function Footer() {
  const { setView, currentView } = useAppStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (currentView === 'user-dashboard' || currentView === 'admin-dashboard') return null;

  const handleNav = (view: typeof currentView) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFooterLink = (label: string, view?: typeof currentView) => {
    if (view) {
      handleNav(view);
    } else {
      toast.info(`Halaman "${label}" akan segera tersedia.`);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const socialLinks = [
    { Icon: Instagram, label: 'Instagram', hoverClass: 'hover:bg-gradient-to-br hover:from-purple-500 hover:via-pink-500 hover:to-orange-400' },
    { Icon: Facebook, label: 'Facebook', hoverClass: 'hover:bg-[#1877F2]' },
    { Icon: Twitter, label: 'X (Twitter)', hoverClass: 'hover:bg-[#0F1419]' },
    { Icon: Youtube, label: 'YouTube', hoverClass: 'hover:bg-[#FF0000]' },
  ];

  return (
    <footer className="bg-charcoal text-white/80 relative">
      {/* Decorative gradient line at very top */}
      <div className="h-1 bg-gradient-to-r from-teal via-gold to-teal" />

      {/* Subtle background dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Newsletter Section */}
        <div className="bg-gradient-to-b from-charcoal-light to-charcoal rounded-2xl -mx-4 sm:-mx-6 lg:-mx-8 px-6 sm:px-8 lg:px-12 py-10 lg:py-14 mb-12 lg:mb-16 border border-white/5">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-serif font-bold text-xl lg:text-2xl text-white mb-3">
              Dapatkan Tips Akademik Terbaru
            </h3>
            <p className="text-sm text-white/60 leading-relaxed mb-6 max-w-lg mx-auto">
              Berlangganan newsletter kami untuk tips skripsi, panduan olah data, dan info promo eksklusif.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email Anda..."
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all"
              />
              <Button
                type="submit"
                className="bg-gold hover:bg-gold-dark text-white rounded-lg px-6 py-3 text-sm font-semibold transition-all shrink-0"
              >
                <Send className="w-4 h-4 mr-2" />
                Berlangganan
              </Button>
            </form>
            {subscribed && (
              <p className="mt-4 text-sm text-gold animate-fade-in-up">
                Terima kasih! Anda telah berlangganan.
              </p>
            )}
            <p className="mt-3 text-xs text-white/40">
              Kami menghormati privasi Anda. Berhenti kapan saja.
            </p>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-12 lg:pb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                <Image src="/images/logo.png" alt="PENA ELIT" width={36} height={36} className="rounded-full object-cover" />
              </div>
              <div>
                <span className="font-serif font-bold text-base text-white block">PENA ELIT</span>
                <span className="text-[10px] text-white/60 tracking-[0.15em] uppercase block">Akademika</span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              Partner terpercaya Anda untuk solusi akademik premium. Lulus tepat waktu dengan kualitas elit.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, label, hoverClass }) => (
                <button
                  key={label}
                  aria-label={label}
                  title={label}
                  className={`w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg ${hoverClass}`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="font-serif font-semibold text-white text-sm mb-5">Layanan</h4>
            <ul className="space-y-3">
              {[
                { label: 'Templat Skripsi', view: 'templates' as const },
                { label: 'Jasa Konsultasi', view: 'consultation' as const },
                { label: 'Jurnal & Tugas', view: 'jurnal' as const },
                { label: 'Fitur AI Judul', view: 'ai-generator' as const },
                { label: 'Paket Harga', view: 'pricing' as const },
              ].map((item) => (
                <li key={item.view}>
                  <button onClick={() => handleNav(item.view)} className="text-sm text-white/60 hover:text-gold transition-colors">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Perusahaan */}
          <div>
            <h4 className="font-serif font-semibold text-white text-sm mb-5">Perusahaan</h4>
            <ul className="space-y-3">
              {[
                { label: 'Tentang Kami', view: 'about' as const },
                { label: 'Hubungi Kami', view: 'contact' as const },
                { label: 'Kebijakan Privasi', view: 'privacy' as const },
                { label: 'Syarat & Ketentuan', view: 'terms' as const },
                { label: 'FAQ', view: 'pricing' as const },
              ].map((item) => (
                <li key={item.view}>
                  <button onClick={() => handleNav(item.view)} className="text-sm text-white/60 hover:text-gold transition-colors">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-serif font-semibold text-white text-sm mb-5">Hubungi Kami</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <span>adibfauza07@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Phone className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <span>081770450775</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <span>Kp. Sukarata, Cipaisan, Purwakarta, Jawa Barat - 41113</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10" />

        {/* Copyright + Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 sm:py-8">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Pena Elit Akademika. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-white/40">
              Dibuat dengan dedikasi untuk akademik Indonesia
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-gold transition-colors min-h-[44px]"
              aria-label="Kembali ke atas"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Kembali ke Atas
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}