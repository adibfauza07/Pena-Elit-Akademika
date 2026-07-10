'use client';

import { motion } from 'framer-motion';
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
} from 'lucide-react';

const faqItems = [
  {
    id: 'faq-1',
    question: 'Apa itu Pena Elit Akademika?',
    answer:
      'Pena Elit Akademika adalah platform premium yang menyediakan templat skripsi berkualitas tinggi, layanan konsultasi akademik, dan generator judul berbasis AI untuk membantu mahasiswa Indonesia menyelesaikan tugas akhir mereka dengan lebih mudah dan profesional.',
    icon: GraduationCap,
  },
  {
    id: 'faq-2',
    question: 'Bagaimana cara kerja templat skripsi?',
    answer:
      'Templat skripsi kami dirancang dalam format Microsoft Word yang sudah terformat sesuai pedoman penulisan. Anda cukup mengunduh templat, mengganti konten placeholder dengan data penelitian Anda, dan dokumen Anda siap untuk diperiksa dosen pembimbing.',
    icon: FileText,
  },
  {
    id: 'faq-3',
    question: 'Apakah templat sudah sesuai format universitas saya?',
    answer:
      'Ya, kami menyediakan templat yang sudah disesuaikan dengan format dari 50+ universitas ternama di Indonesia termasuk UI, ITB, UGM, dan banyak lagi. Jika universitas Anda belum terdaftar, tim kami siap menyesuaikan templat sesuai pedoman penulisan kampus Anda.',
    icon: Building2,
  },
  {
    id: 'faq-4',
    question: 'Berapa lama proses pengerjaan konsultasi?',
    answer:
      'Durasi konsultasi bervariasi tergantung paket yang dipilih, mulai dari sesi singkat 30 menit untuk konsultasi cepat hingga pendampingan penuh selama 2-4 minggu. Setiap sesi konsultasi dilakukan secara online melalui video call untuk kenyamanan Anda.',
    icon: Clock,
  },
  {
    id: 'faq-5',
    question: 'Apakah ada garansi kepuasan?',
    answer:
      'Tentu saja! Kami memberikan garansi kepuasan 100% untuk semua layanan kami. Jika Anda merasa hasil templat atau konsultasi tidak sesuai ekspektasi, kami akan melakukan revisi tanpa biaya tambahan hingga Anda benar-benar puas dengan hasilnya.',
    icon: ShieldCheck,
  },
  {
    id: 'faq-6',
    question: 'Bagaimana cara menggunakan Generator Judul AI?',
    answer:
      'Cukup pilih bidang studi, topik penelitian, dan metode yang diinginkan melalui dropdown yang tersedia, lalu klik tombol "Generate". Sistem AI kami akan menghasilkan beberapa rekomendasi judul skripsi yang relevan dan orisinal dalam hitungan detik.',
    icon: Sparkles,
  },
  {
    id: 'faq-7',
    question: 'Apakah data saya aman?',
    answer:
      'Keamanan data Anda adalah prioritas utama kami. Seluruh data pribadi dan dokumen akademik dienkripsi menggunakan standar keamanan tingkat tinggi dan disimpan di server yang aman. Kami tidak pernah membagikan informasi Anda kepada pihak ketiga tanpa izin.',
    icon: Lock,
  },
  {
    id: 'faq-8',
    question: 'Bagaimana cara memesan?',
    answer:
      'Anda dapat memesan langsung melalui website kami dengan memilih paket yang diinginkan, menyelesaikan pembayaran, dan mengisi form data yang diperlukan. Setelah pembayaran dikonfirmasi, Anda akan langsung menerima akses ke templat atau dijadwalkan sesi konsultasi.',
    icon: ShoppingBag,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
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
  return (
    <section className="relative py-20 lg:py-28 bg-cream overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-teal/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <h2 className="section-divider font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-3">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-charcoal/60 text-base sm:text-lg max-w-xl mx-auto">
            Temukan jawaban atas pertanyaan umum tentang layanan Pena Elit Akademika
          </p>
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
              {faqItems.map((item) => (
                <motion.div key={item.id} variants={itemVariants}>
                  <AccordionItem
                    value={item.id}
                    className="border-b border-teal/10 last:border-b-0 px-3 sm:px-5"
                  >
                    <AccordionTrigger className="py-4 sm:py-5 text-left text-sm sm:text-base font-semibold text-charcoal hover:text-teal-dark hover:no-underline group">
                      <span className="flex items-center gap-3">
                        <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-teal/10 flex items-center justify-center group-hover:bg-teal/15 transition-colors">
                          <item.icon className="w-4 h-4 text-teal-dark" />
                        </span>
                        <span>{item.question}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-sm sm:text-base text-charcoal/70 leading-relaxed pl-12 pr-2">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  );
}