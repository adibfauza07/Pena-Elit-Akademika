'use client';

import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { PricingCards } from '@/components/landing/Pricing';
import { ArrowLeft } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ_DATA = [
  {
    q: 'Apakah templat skripsi benar-benar tinggal ganti nama?',
    a: 'Ya, templat kami sudah disusun lengkap dengan format yang sesuai standar universitas masing-masing. Anda cukup mengganti data personal, konten penelitian, dan menyesuaikan dengan topik Anda. Panduan pengisian disertakan dalam setiap pembelian.',
  },
  {
    q: 'Berapa lama proses konsultasi?',
    a: 'Durasi konsultasi bervariasi tergantung jenis layanan. Untuk konsultasi proposal biasanya 1-2 minggu, bimbingan bab per bab 3-5 hari kerja, dan simulasi sidang 2-3 sesi pertemuan.',
  },
  {
    q: 'Apakah ada garansi?',
    a: 'Tentu. Untuk paket templat, kami memberikan garansi revisi format 1x. Untuk paket konsultasi, revisi tersedia sesuai paket yang dipilih. Paket Lengkap mendapatkan revisi unlimited hingga ACC dosen.',
  },
  {
    q: 'Bagaimana metode pembayarannya?',
    a: 'Kami menerima transfer bank (BCA, BNI, Mandiri, BRI), e-wallet (GoPay, OVO, DANA), dan pembayaran cicilan untuk paket tertentu. Detail pembayaran akan diberikan setelah pemesanan.',
  },
  {
    q: 'Apakah layanan ini legal?',
    a: 'Layanan kami sepenuhnya legal. Kami menyediakan templat, panduan, dan konsultasi — bukan mengerjakan skripsi atas nama mahasiswa. Tujuan kami adalah membantu proses belajar dan menyusun karya ilmiah dengan lebih terstruktur.',
  },
  {
    q: 'Apakah data saya aman?',
    a: 'Keamanan data pelanggan adalah prioritas kami. Semua data pribadi dan dokumen dienkripsi dan tidak akan dibagikan kepada pihak ketiga tanpa persetujuan Anda.',
  },
];

export function PricingView() {
  const { setView } = useAppStore();

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header scrolled />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Back + Title */}
          <div className="mb-10">
            <button
              onClick={() => setView('landing')}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-teal mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
            </button>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal section-divider pb-4">
              Paket Harga
            </h1>
            <p className="text-muted-foreground mt-4">
              Pilih paket yang paling sesuai dengan kebutuhan akademik Anda
            </p>
          </div>

          {/* Pricing Cards */}
          <PricingCards />

          {/* FAQ */}
          <div className="mt-20">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal text-center section-divider pb-4 mb-10">
              Pertanyaan yang Sering Diajukan
            </h2>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-3">
                {FAQ_DATA.map((item, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`faq-${idx}`}
                    className="bg-white rounded-xl border border-border px-6 data-[state=open]:border-teal/30 transition-colors"
                  >
                    <AccordionTrigger className="text-left text-sm font-semibold text-charcoal hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}