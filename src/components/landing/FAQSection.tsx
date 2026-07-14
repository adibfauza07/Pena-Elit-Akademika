'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  GraduationCap,
  FileText,
  Building2,
  Clock,
  ShieldCheck,
  Sparkles,
  Lock,
  ShoppingBag,
  RefreshCcw,
  CreditCard,
  HeadphonesIcon,
  Users,
  HelpCircle,
  Search,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type FAQCategory = 'Umum' | 'Pembayaran' | 'Teknis' | 'Lainnya';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  icon: typeof GraduationCap;
  category: FAQCategory;
}

const allFaqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Apa itu Pena Elit Akademika?',
    answer: 'Pena Elit Akademika adalah platform premium yang menyediakan templat skripsi berkualitas tinggi, layanan konsultasi akademik, dan generator judul berbasis AI untuk membantu mahasiswa Indonesia menyelesaikan tugas akhir mereka dengan lebih mudah dan profesional.',
    icon: GraduationCap,
    category: 'Umum',
  },
  {
    id: 'faq-2',
    question: 'Bagaimana cara kerja templat skripsi?',
    answer: 'Templat skripsi kami dirancang dalam format Microsoft Word yang sudah terformat sesuai pedoman penulisan. Anda cukup mengunduh templat, mengganti konten placeholder dengan data penelitian Anda, dan dokumen Anda siap untuk diperiksa dosen pembimbing.',
    icon: FileText,
    category: 'Teknis',
  },
  {
    id: 'faq-3',
    question: 'Apakah templat sudah sesuai format universitas saya?',
    answer: 'Ya, kami menyediakan templat yang sudah disesuaikan dengan format dari 50+ universitas ternama di Indonesia termasuk UI, ITB, UGM, dan banyak lagi. Jika universitas Anda belum terdaftar, tim kami siap menyesuaikan templat sesuai pedoman penulisan kampus Anda.',
    icon: Building2,
    category: 'Teknis',
  },
  {
    id: 'faq-4',
    question: 'Berapa lama proses pengerjaan konsultasi?',
    answer: 'Durasi konsultasi bervariasi tergantung paket yang dipilih, mulai dari sesi singkat 30 menit untuk konsultasi cepat hingga pendampingan penuh selama 2-4 minggu. Setiap sesi konsultasi dilakukan secara online melalui video call untuk kenyamanan Anda.',
    icon: Clock,
    category: 'Umum',
  },
  {
    id: 'faq-5',
    question: 'Apakah ada garansi kepuasan?',
    answer: 'Tentu saja! Kami memberikan garansi kepuasan 100% untuk semua layanan kami. Jika Anda merasa hasil templat atau konsultasi tidak sesuai ekspektasi, kami akan melakukan revisi tanpa biaya tambahan hingga Anda benar-benar puas dengan hasilnya.',
    icon: ShieldCheck,
    category: 'Umum',
  },
  {
    id: 'faq-6',
    question: 'Bagaimana cara menggunakan Generator Judul AI?',
    answer: 'Cukup pilih bidang studi, topik penelitian, dan metode yang diinginkan melalui dropdown yang tersedia, lalu klik tombol "Generate". Sistem AI kami akan menghasilkan beberapa rekomendasi judul skripsi yang relevan dan orisinal dalam hitungan detik.',
    icon: Sparkles,
    category: 'Teknis',
  },
  {
    id: 'faq-7',
    question: 'Apakah data saya aman?',
    answer: 'Keamanan data Anda adalah prioritas utama kami. Seluruh data pribadi dan dokumen akademik dienkripsi menggunakan standar keamanan tingkat tinggi dan disimpan di server yang aman. Kami tidak pernah membagikan informasi Anda kepada pihak ketiga tanpa izin.',
    icon: Lock,
    category: 'Teknis',
  },
  {
    id: 'faq-8',
    question: 'Bagaimana cara memesan?',
    answer: 'Anda dapat memesan langsung melalui website kami dengan memilih paket yang diinginkan, menyelesaikan pembayaran, dan mengisi form data yang diperlukan. Setelah pembayaran dikonfirmasi, Anda akan langsung menerima akses ke templat atau dijadwalkan sesi konsultasi.',
    icon: ShoppingBag,
    category: 'Pembayaran',
  },
  {
    id: 'faq-9',
    question: 'Apakah template bisa direvisi?',
    answer: 'Ya, setiap paket memiliki jatah revisi. Paket Basic mendapat 1x revisi format, Professional 3x revisi, dan Premium revisi unlimited. Revisi mencakup penyesuaian format, tata letak, dan struktur dokumen sesuai feedback dosen.',
    icon: RefreshCcw,
    category: 'Umum',
  },
  {
    id: 'faq-10',
    question: 'Metode pembayaran apa saja yang diterima?',
    answer: 'Kami menerima transfer bank (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, OVO, DANA), dan kartu kredit/debit. Untuk paket di atas Rp 2 juta, tersedia opsi cicilan 0% hingga 3 bulan.',
    icon: CreditCard,
    category: 'Pembayaran',
  },
  {
    id: 'faq-11',
    question: 'Bagaimana cara konsultasi online?',
    answer: 'Konsultasi dilakukan via video call (Google Meet / Zoom) sesuai jadwal yang disepakati. Anda juga bisa berkonsultasi melalui chat WhatsApp untuk pertanyaan singkat. Setiap sesi berdurasi 30-60 menit tergantung paket yang dipilih.',
    icon: HeadphonesIcon,
    category: 'Teknis',
  },
  {
    id: 'faq-12',
    question: 'Apakah ada garansi uang kembali?',
    answer: 'Ya, kami memberikan garansi uang kembali 100% dalam 7 hari (Basic), 14 hari (Professional), dan 30 hari (Premium) jika layanan tidak sesuai deskripsi. Proses refund memakan waktu 3-5 hari kerja.',
    icon: ShieldCheck,
    category: 'Pembayaran',
  },
  {
    id: 'faq-13',
    question: 'Format file apa yang didukung?',
    answer: 'Semua templat tersedia dalam format Microsoft Word (.docx) yang kompatibel dengan semua versi Word. Kami juga menyediakan panduan PDF untuk referensi format. File dikirim melalui email dan bisa diunduh dari dashboard Anda.',
    icon: FileText,
    category: 'Teknis',
  },
  {
    id: 'faq-14',
    question: 'Bisakah saya memilih konsultan tertentu?',
    answer: 'Ya, untuk paket Professional dan Premium, Anda bisa memilih konsultan berdasarkan bidang keahlian dan profil yang tersedia di platform kami. Kami akan berusaha memenuhi preferensi Anda sesuai ketersediaan.',
    icon: Users,
    category: 'Lainnya',
  },
  {
    id: 'faq-15',
    question: 'Apakah bisa konsultasi di akhir pekan?',
    answer: 'Tentu. Tim konsultan kami tersedia 7 hari seminggu, termasuk hari libur nasional. Untuk paket Premium, Anda mendapat prioritas jadwal konsultasi yang lebih fleksibel dan bisa memilih waktu sesuai kenyamanan Anda.',
    icon: Clock,
    category: 'Lainnya',
  },
  {
    id: 'faq-16',
    question: 'Bagaimana jika universitas saya belum terdaftar?',
    answer: 'Jika universitas Anda belum ada dalam daftar kami, silakan hubungi tim support. Kami akan menyesuaikan templat sesuai pedoman penulisan kampus Anda dalam waktu 3-5 hari kerja tanpa biaya tambahan.',
    icon: Building2,
    category: 'Lainnya',
  },
  {
    id: 'faq-17',
    question: 'Apakah ada diskon untuk kelompok?',
    answer: 'Ya! Kami memberikan diskon khusus 15% untuk pemesanan grup minimal 3 orang dari universitas yang sama. Hubungi tim sales kami melalui WhatsApp untuk mendapatkan kode diskon grup.',
    icon: HelpCircle,
    category: 'Pembayaran',
  },
];

const CATEGORIES: FAQCategory[] = ['Umum', 'Pembayaran', 'Teknis', 'Lainnya'];

const CATEGORY_ICONS: Record<FAQCategory, typeof HelpCircle> = {
  Umum: GraduationCap,
  Pembayaran: CreditCard,
  Teknis: FileText,
  Lainnya: HelpCircle,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function FAQSection() {
  const mounted = useMotionMounted();
  const [activeCategory, setActiveCategory] = useState<FAQCategory | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    return allFaqItems.filter((item) => {
      const matchesCategory = activeCategory === 'Semua' || item.category === activeCategory;
      const matchesSearch = searchQuery.trim() === '' ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="relative py-12 lg:py-28 bg-cream overflow-hidden">
      {/* Decorative background with gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-teal/5 rounded-full blur-3xl" style={{ animation: 'dots-float 20s ease-in-out infinite' }} />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl" style={{ animation: 'dots-float 25s ease-in-out infinite reverse' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal/[0.02] rounded-full blur-3xl" />
        {/* Dot pattern overlay */}
        <div className="absolute inset-0 bg-dots-pattern opacity-[0.3]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <motion.div
            initial={mounted ? { opacity: 0, y: 15 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-teal/30" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">FAQ</p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-teal/30" />
          </motion.div>
          <h2 className="section-divider font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-3">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-charcoal/60 text-base sm:text-lg max-w-xl mx-auto">
            Temukan jawaban atas pertanyaan umum tentang layanan Pena Elit Akademika
          </p>
        </motion.div>

        {/* Search Input */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 15 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pertanyaan..."
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-white border border-border/60 text-sm text-charcoal placeholder:text-muted-foreground/60 outline-none premium-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-cream flex items-center justify-center hover:bg-border/40 transition-colors"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 10 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex items-center justify-start sm:justify-center gap-2 mb-8 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4"
        >
          {(['Semua', ...CATEGORIES] as const).map((cat) => {
            const isActive = activeCategory === cat;
            const CatIcon = cat === 'Semua' ? HelpCircle : CATEGORY_ICONS[cat as FAQCategory];
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as typeof activeCategory)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-250 min-h-[44px] shrink-0',
                  isActive
                    ? 'filter-pill-active text-white shadow-md'
                    : 'bg-white border border-border/50 text-charcoal-light hover:border-teal/30 hover:text-teal filter-pill'
                )}
              >
                <CatIcon className="w-3.5 h-3.5" />
                {cat}
              </button>
            );
          })}
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <div className="card-premium p-2 sm:p-3">
            <Accordion type="single" collapsible className="w-full">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((item) => (
                  <motion.div key={item.id} variants={itemVariants}>
                    <AccordionItem
                      value={item.id}
                      className="border-b border-teal/10 last:border-b-0 px-3 sm:px-5 faq-item-border"
                    >
                      <AccordionTrigger className="py-4 sm:py-5 text-left text-sm sm:text-base font-semibold text-charcoal hover:text-teal-dark hover:no-underline group min-h-[44px] flex items-center">
                        <span className="flex items-center gap-3">
                          <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-teal/10 flex items-center justify-center group-hover:bg-teal/15 transition-colors">
                            <item.icon className="w-4 h-4 text-teal-dark" />
                          </span>
                          <span className="flex-1">{item.question}</span>
                          <span className="flex-shrink-0 ml-2">
                            <span className="text-[10px] font-medium text-muted-foreground bg-cream px-2 py-0.5 rounded-full hidden sm:inline">
                              {item.category}
                            </span>
                          </span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-sm sm:text-base text-charcoal/70 leading-relaxed pl-12 pr-2">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={mounted ? { opacity: 0 } : false}
                  animate={{ opacity: 1 }}
                  className="py-12 text-center"
                >
                  <HelpCircle className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">
                    Tidak ada hasil untuk &quot;{searchQuery}&quot;
                  </p>
                  <button
                    onClick={() => { setSearchQuery(''); setActiveCategory('Semua'); }}
                    className="text-sm text-teal font-medium mt-2 hover:underline"
                  >
                    Reset filter
                  </button>
                </motion.div>
              )}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  );
}