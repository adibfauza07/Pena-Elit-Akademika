'use client';

import { Pricing } from '@/components/landing/PricingSection';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { motion } from 'framer-motion';
import { Check, Shield, Clock, CreditCard, FileText, Sparkles, HeadphonesIcon, RefreshCcw, Users, HelpCircle } from 'lucide-react';

const FAQS = [
  { q: 'Apakah templat benar-benar siap pakai?', a: 'Ya, templat kami sudah diformat sesuai standar universitas masing-masing. Anda hanya perlu mengganti nama, judul, dan memasukkan data penelitian Anda. Semua bagian dari Cover hingga Lampiran sudah tersedia.', icon: FileText },
  { q: 'Berapa lama proses konsultasi?', a: 'Untuk konsultasi proposal, biasanya 7-14 hari kerja. Untuk paket skripsi lengkap (Bab 1-5), estimasi 1-3 bulan tergantung kompleksitas dan responsivitas mahasiswa.', icon: Clock },
  { q: 'Apakah ada garansi?', a: 'Tentu! Kami memberikan garansi kepuasan. Untuk templat, kami memberikan garansi revisi format 1x. Untuk paket konsultasi, revisi unlimited hingga disetujui dosen pembimbing.', icon: Shield },
  { q: 'Bagaimana cara pembayaran?', a: 'Kami menerima transfer bank (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, OVO, DANA), dan kartu kredit/debit. Pembayaran bisa dilakukan secara cicilan untuk paket di atas Rp 2 juta.', icon: CreditCard },
  { q: 'Apakah fitur AI Generator gratis?', a: 'Ya, fitur Generator Judul Skripsi AI sepenuhnya gratis untuk semua pengguna. Anda bisa generate judul sebanyak yang Anda butuhkan tanpa batas.', icon: Sparkles },
  { q: 'Apakah konsultan sudah bersertifikasi?', a: 'Semua konsultan kami memiliki gelar minimal S2 dari universitas terkemuka di Indonesia. Banyak di antaranya juga merupakan dosen aktif dan peneliti berpengalaman.', icon: Users },
  { q: 'Apakah template bisa direvisi?', a: 'Ya, setiap paket memiliki jatah revisi tersendiri. Paket Basic mendapat 1x revisi format, Professional 3x revisi, dan Premium revisi unlimited. Revisi mencakup penyesuaian format, tata letak, dan struktur dokumen.', icon: RefreshCcw },
  { q: 'Format file apa yang didukung?', a: 'Semua templat kami tersedia dalam format Microsoft Word (.docx) yang kompatibel dengan semua versi Word. Kami juga menyediakan panduan PDF untuk referensi format. File dikirim melalui email dan bisa diunduh dari dashboard Anda.', icon: FileText },
  { q: 'Bagaimana cara konsultasi online?', a: 'Konsultasi dilakukan via video call (Google Meet / Zoom) sesuai jadwal yang disepakati. Anda juga bisa berkonsultasi melalui chat WhatsApp untuk pertanyaan singkat. Setiap sesi berdurasi 30-60 menit tergantung paket.', icon: HeadphonesIcon },
  { q: 'Apakah ada garansi uang kembali?', a: 'Ya, kami memberikan garansi uang kembali 100% dalam 7 hari (Basic), 14 hari (Professional), dan 30 hari (Premium) jika layanan tidak sesuai deskripsi. Proses refund memakan waktu 3-5 hari kerja.', icon: Shield },
  { q: 'Apakah data saya aman?', a: 'Keamanan data Anda adalah prioritas utama kami. Seluruh data dienkripsi menggunakan standar SSL/TLS dan disimpan di server cloud yang aman. Kami tidak pernah membagikan data penelitian Anda kepada pihak ketiga.', icon: Shield },
  { q: 'Bisakah saya memilih konsultan tertentu?', a: 'Ya, untuk paket Professional dan Premium, Anda bisa memilih konsultan berdasarkan bidang keahlian dan profil yang tersedia di platform kami. Kami akan berusaha memenuhi preferensi Anda.', icon: Users },
  { q: 'Apakah bisa konsultasi di akhir pekan?', a: 'Tentu. Tim konsultan kami tersedia 7 hari seminggu, termasuk hari libur nasional. Untuk paket Premium, Anda mendapat prioritas jadwal konsultasi yang lebih fleksibel.', icon: Clock },
  { q: 'Bagaimana jika universitas saya belum terdaftar?', a: 'Jika universitas Anda belum ada dalam daftar kami, silakan hubungi tim support. Kami akan menyesuaikan templat sesuai pedoman penulisan kampus Anda dalam waktu 3-5 hari kerja tanpa biaya tambahan.', icon: HelpCircle },
  { q: 'Apakah ada diskon untuk kelompok?', a: 'Ya! Kami memberikan diskon khusus 15% untuk pemesanan grup minimal 3 orang dari universitas yang sama. Hubungi tim sales kami melalui WhatsApp untuk mendapatkan kode diskon grup.', icon: CreditCard },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export function PricingView() {
  return (
    <div className="pt-24 pb-16 min-h-screen gradient-mesh-bg relative overflow-hidden">
      {/* Decorative floating blobs */}
      <div className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-teal/[0.04] blur-3xl" style={{ animation: 'dots-float 20s ease-in-out infinite' }} />
      <div className="absolute top-[40%] right-[5%] w-80 h-80 rounded-full bg-gold/[0.04] blur-3xl" style={{ animation: 'dots-float 25s ease-in-out infinite reverse' }} />
      <div className="absolute bottom-20 left-[30%] w-64 h-64 rounded-full bg-teal/[0.03] blur-3xl" style={{ animation: 'dots-float 18s ease-in-out infinite 5s' }} />

      <div className="relative z-10">
        <Pricing />

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-teal/30" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">FAQ</p>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-teal/30" />
            </motion.div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-3 section-divider">
              Pertanyaan Umum
            </h2>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              Jawaban untuk pertanyaan yang sering diajukan seputar layanan kami
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <div className="card-premium p-2 sm:p-3">
              <Accordion type="single" collapsible className="w-full">
                {FAQS.map((faq, i) => {
                  const FaqIcon = faq.icon;
                  return (
                    <motion.div key={i} variants={itemVariants}>
                      <AccordionItem
                        value={`pricing-faq-${i}`}
                        className="border-b border-teal/10 last:border-b-0 px-3 sm:px-5 faq-item-border"
                      >
                        <AccordionTrigger className="py-4 sm:py-5 text-left text-sm font-semibold text-charcoal hover:text-teal-dark hover:no-underline group">
                          <span className="flex items-center gap-3">
                            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-teal/10 flex items-center justify-center group-hover:bg-teal/15 transition-colors">
                              <FaqIcon className="w-4 h-4 text-teal-dark" />
                            </span>
                            <span>{faq.q}</span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="text-sm text-charcoal/70 leading-relaxed pl-11 pr-2">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    </motion.div>
                  );
                })}
              </Accordion>
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-12"
          >
            <p className="text-sm text-muted-foreground mb-4">Masih punya pertanyaan?</p>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Pena%20Elit%20Akademika%2C%20saya%20ingin%20bertanya."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-gradient text-white text-sm font-semibold shadow-lg shadow-teal/20 hover:shadow-xl hover:shadow-teal/30 transition-all duration-300 hover:scale-[1.02] shimmer-btn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.609l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.607-.798-6.384-2.146l-.446-.34-2.847.954.954-2.847-.34-.446A9.935 9.935 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
              Hubungi via WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}