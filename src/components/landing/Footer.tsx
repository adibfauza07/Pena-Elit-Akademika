'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/store/app-store';
import Image from 'next/image';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  const { setView, currentView } = useAppStore();

  if (currentView === 'user-dashboard' || currentView === 'admin-dashboard') return null;

  const handleNav = (view: typeof currentView) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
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
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal transition-colors">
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
                { label: 'Kebijakan Privasi', view: 'landing' as const },
                { label: 'Syarat & Ketentuan', view: 'landing' as const },
                { label: 'FAQ', view: 'pricing' as const },
              ].map((item, i) => (
                <li key={i}>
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
                <span>info@penaelit.co.id</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Phone className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <span>Jakarta Selatan, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Pena Elit Akademika. All Rights Reserved.
          </p>
          <p className="text-xs text-white/40">
            Dibuat dengan dedikasi untuk akademik Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}