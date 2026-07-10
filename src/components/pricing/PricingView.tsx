'use client';

import { Pricing } from '@/components/landing/PricingSection';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { motion } from 'framer-motion';

const FAQS = [
  { q: 'Apakah templat benar-benar siap pakai?', a: 'Ya, templat kami sudah diformat sesuai standar universitas masing-masing. Anda hanya perlu mengganti nama, judul, dan memasukkan data penelitian Anda. Semua bagian dari Cover hingga Lampiran sudah tersedia.' },
  { q: 'Berapa lama proses konsultasi?', a: 'Untuk konsultasi proposal, biasanya 7-14 hari kerja. Untuk paket skripsi lengkap (Bab 1-5), estimasi 1-3 bulan tergantung kompleksitas dan responsivitas mahasiswa.' },
  { q: 'Apakah ada garansi?', a: 'Tentu! Kami memberikan garansi kepuasan. Untuk templat, kami memberikan garansi revisi format 1x. Untuk paket konsultasi, revisi unlimited hingga disetujui dosen pembimbing.' },
  { q: 'Bagaimana cara pembayaran?', a: 'Kami menerima transfer bank (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, OVO, DANA), dan kartu kredit/debit. Pembayaran bisa dilakukan secara cicilan untuk paket di atas Rp 2 juta.' },
  { q: 'Apakah fitur AI Generator gratis?', a: 'Ya, fitur Generator Judul Skripsi AI sepenuhnya gratis untuk semua pengguna. Anda bisa generate judul sebanyak yang Anda butuhkan tanpa batas.' },
  { q: 'Apakah konsultan sudah bersertifikasi?', a: 'Semua konsultan kami memiliki gelar minimal S2 dari universitas terkemuka di Indonesia. Banyak di antaranya juga merupakan dosen aktif dan peneliti berpengalaman.' },
];

export function PricingView() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <Pricing />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
          <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">Pertanyaan Umum (FAQ)</h2>
          <p className="text-sm text-muted-foreground">Jawaban untuk pertanyaan yang sering diajukan</p>
        </motion.div>
        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="bg-white rounded-xl border border-border/50 px-6 data-[state=open]:shadow-md">
              <AccordionTrigger className="text-sm font-medium text-charcoal hover:no-underline">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}