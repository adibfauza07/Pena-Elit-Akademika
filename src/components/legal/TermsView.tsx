'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';

const sections = [
  {
    number: 1,
    title: 'Penerimaan Syarat',
    content: [
      'Dengan mengakses dan/atau menggunakan situs web serta layanan yang disediakan oleh Pena Elit Akademika ("Perusahaan"), Anda menyatakan bahwa Anda telah membaca, memahami, dan menyetujui untuk terikat oleh Syarat dan Ketentuan ini. Jika Anda tidak menyetujui seluruh atau sebagian dari syarat-syarat ini, Anda tidak diperkenankan menggunakan layanan kami.',
      'Syarat dan Ketentuan ini berlaku untuk seluruh pengunjung, pengguna, dan pelanggan situs web penaelit.co.id serta semua layanan yang ditawarkan, termasuk namun tidak terbatas pada layanan konsultasi akademik, penjualan templat skripsi, generator judul AI, dan layanan jurnal. Perusahaan berhak untuk mengubah syarat dan ketentuan ini kapan saja tanpa pemberitahuan terlebih dahulu.',
      'Anda dianggap sebagai pengguna yang memahami bahwa layanan yang kami sediakan bersifat pendukung akademik dan bukan merupakan jaminan kelulusan dari institusi pendidikan manapun. Hasil akhir tetap bergantung pada usaha dan dedikasi masing-masing pengguna.',
    ],
  },
  {
    number: 2,
    title: 'Layanan Kami',
    content: [
      'Pena Elit Akademika menyediakan berbagai layanan akademik yang meliputi penyediaan templat skripsi dan tugas akhir yang telah disesuaikan dengan format universitas di Indonesia, layanan konsultasi dengan konsultan berpengalaman, generator judul penelitian berbasis kecerdasan buatan, serta layanan bantuan penulisan jurnal dan tugas akademik lainnya.',
      'Seluruh konten akademik yang kami sediakan, termasuk templat dan materi panduan, bersifat referensial dan ditujukan sebagai panduan penyusunan karya tulis ilmiah. Pengguna bertanggung jawab penuh untuk melakukan penelitian asli, analisis data, dan penulisan karya ilmiah mereka sendiri. Kami menentang segala bentuk plagiarisme dan pelanggaran integritas akademik.',
      'Kami berupaya untuk selalu menyediakan layanan dengan kualitas terbaik. Namun, Perusahaan tidak menjamin bahwa situs web akan selalu tersedia tanpa gangguan, bebas dari kesalahan, atau bahwa hasil dari layanan konsultasi akan memenuhi ekspektasi spesifik pengguna.',
    ],
  },
  {
    number: 3,
    title: 'Hak dan Kewajiban Pengguna',
    content: [
      'Sebagai pengguna layanan Pena Elit Akademika, Anda memiliki hak untuk mengakses seluruh fitur layanan yang telah Anda langgani atau beli, mendapatkan dukungan teknis dan akademik sesuai dengan paket layanan yang dipilih, serta menyampaikan masukan, saran, atau keluhan terkait kualitas layanan kami.',
      'Anda berkewajiban untuk memberikan informasi yang akurat dan lengkap saat mendaftar akun, menjaga kerahasiaan kredensial akun Anda, tidak menggunakan layanan kami untuk tujuan yang melanggar hukum atau bertentangan dengan ketentuan akademik, serta tidak mendistribusikan, menyalin, atau memperjualbelikan materi yang Anda peroleh dari platform kami tanpa izin tertulis dari Perusahaan.',
      'Pelanggaran terhadap kewajiban pengguna dapat mengakibatkan penghentian akun, pemblokiran akses, dan tindakan hukum yang diperlukan sesuai dengan peraturan perundang-undangan yang berlaku.',
    ],
  },
  {
    number: 4,
    title: 'Hak Kekayaan Intelektual',
    content: [
      'Seluruh konten yang tersedia di situs web Pena Elit Akademika, termasuk namun tidak terbatas pada teks, grafis, logo, ikon, gambar, klip audio, unduhan digital, dan kompilasi data, merupakan milik Pena Elit Akademika atau pemberi lisensinya dan dilindungi oleh hukum hak cipta Indonesia dan perjanjian internasional terkait.',
      'Templat dan materi yang dibeli oleh pengguna diberikan lisensi penggunaan terbatas untuk keperluan pribadi dan akademik pengguna yang bersangkutan. Lisensi ini tidak bersifat eksklusif, tidak dapat dialihkan, dan tidak memberikan hak kepada pengguna untuk memodifikasi, mendistribusikan, atau memperdagangkan kembali materi tersebut dalam bentuk apa pun.',
      'Pengguna dilarang keras untuk menggunakan merek dagang, logo, atau identitas visual Pena Elit Akademika tanpa izin tertulis. Setiap penggunaan yang tidak sah akan ditindak sesuai dengan ketentuan hukum yang berlaku.',
    ],
  },
  {
    number: 5,
    title: 'Pembayaran dan Refund',
    content: [
      'Seluruh pembayaran untuk layanan Pena Elit Akademika dilakukan melalui metode pembayaran yang tersedia di platform kami, termasuk transfer bank, e-wallet, dan metode pembayaran digital lainnya. Harga yang tertera sudah termasuk pajak kecuali dinyatakan lain. Perusahaan berhak mengubah harga layanan kapan saja dengan pemberitahuan yang memadai.',
      'Kebijakan pengembalian dana (refund) kami berlaku sebagai berikut: pengembalian dana dapat diajukan dalam waktu 7 hari kalender setelah pembelian jika layanan yang diberikan tidak sesuai dengan deskripsi yang tercantum. Pengembalian dana tidak berlaku untuk layanan konsultasi yang telah dilaksanakan, templat yang telah diunduh, atau layanan AI yang telah digunakan. Proses pengembalian dana memerlukan waktu 5-14 hari kerja.',
      'Jika terjadi kesalahan teknis yang mengakibatkan pembayaran ganda atau pembayaran gagal namun dana telah terpotong, silakan hubungi tim layanan pelanggan kami. Kami akan segera menyelesaikan masalah tersebut dan memastikan dana Anda dikembalikan secara penuh.',
    ],
  },
  {
    number: 6,
    title: 'Batasan Tanggung Jawab',
    content: [
      'Pena Elit Akademika berupaya untuk memastikan bahwa seluruh informasi dan layanan yang kami sediakan akurat dan dapat diandalkan. Namun, kami tidak memberikan jaminan, baik tersurat maupun tersirat, mengenai keakuratan, kelengkapan, keandalan, atau ketersediaan layanan kami.',
      'Perusahaan tidak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, atau konsekuensial yang timbul dari penggunaan atau ketidakmampuan untuk menggunakan layanan kami, termasuk namun tidak terbatas pada kehilangan data, kehilangan keuntungan, atau kerugian akademik. Tanggung jawab maksimum kami terbatas pada jumlah yang telah Anda bayarkan untuk layanan terkait.',
      'Kami juga tidak bertanggung jawab atas konten atau layanan pihak ketiga yang dapat diakses melalui tautan di situs web kami. Penggunaan layanan pihak ketiga tunduk pada syarat dan ketentuan masing-masing penyedia layanan tersebut.',
    ],
  },
  {
    number: 7,
    title: 'Ganti Rugi',
    content: [
      'Anda setuju untuk membebaskan dan melindungi Pena Elit Akademika, para pendiri, direksi, karyawan, agen, dan afiliasinya dari segala klaim, tuntutan, kerugian, biaya, dan pengeluaran (termasuk biaya hukum yang wajar) yang timbul dari atau terkait dengan pelanggaran Anda terhadap Syarat dan Ketentuan ini, penggunaan layanan kami yang tidak sesuai, atau pelanggaran hak pihak ketiga mana pun oleh Anda.',
      'Kewajiban ganti rugi ini akan bertahan meskipun hubungan antara Anda dan Perusahaan telah berakhir. Perusahaan akan memberitahu Anda secara wajar mengenai klaim apa pun yang tunduk pada kewajiban ganti rugi ini.',
    ],
  },
  {
    number: 8,
    title: 'Perubahan Layanan',
    content: [
      'Pena Elit Akademika berhak untuk mengubah, memodifikasi, menangguhkan, atau menghentikan layanan atau fitur apa pun, baik secara keseluruhan maupun sebagian, kapan saja tanpa pemberitahuan terlebih dahulu. Kami akan berupaya memberikan pemberitahuan yang wajar untuk perubahan besar yang mempengaruhi pengalaman pengguna secara signifikan.',
      'Dalam hal penghentian layanan, kami akan memastikan bahwa pengguna memiliki akses yang memadai untuk mengunduh konten yang telah mereka beli selama periode transisi yang wajar. Kewajiban keuangan yang telah terjadi sebelum penghentian layanan tetap berlaku dan harus diselesaikan sesuai dengan ketentuan yang berlaku.',
      'Perusahaan tidak bertanggung jawab atas kerugian yang timbul akibat perubahan atau penghentian layanan, sepanjang perubahan tersebut dilakukan secara wajar dan sesuai dengan ketentuan hukum yang berlaku.',
    ],
  },
  {
    number: 9,
    title: 'Hukum yang Berlaku',
    content: [
      'Syarat dan Ketentuan ini diatur dan ditafsirkan sesuai dengan hukum Negara Republik Indonesia. Setiap perselisihan yang timbul dari atau terkait dengan Syarat dan Ketentuan ini akan diselesaikan melalui musyawarah untuk mufakat terlebih dahulu.',
      'Apabila musyawarah tidak menghasilkan kesepakatan dalam waktu 30 hari kalender, kedua belah pihak sepakat untuk menyelesaikan perselisihan melalui Pengadilan Negeri Purwakarta. Para pengguna tetap memiliki hak untuk mengajukan penyelesaian sengketa melalui lembaga penyelesaian sengketa alternatif yang diakui oleh pemerintah Republik Indonesia.',
      'Ketentuan dalam Syarat dan Ketentuan ini yang dinyatakan tidak sah oleh pengadilan yang berwenang tidak akan mempengaruhi keabsahan dari ketentuan lainnya, yang akan tetap berlaku dan dapat dilaksanakan secara penuh.',
    ],
  },
  {
    number: 10,
    title: 'Hubungi Kami',
    content: [
      'Jika Anda memiliki pertanyaan, saran, atau keluhan terkait Syarat dan Ketentuan ini, silakan hubungi kami melalui informasi kontak berikut:',
      'Tim Layanan Pelanggan — Pena Elit Akademika\nEmail: adibfauza07@gmail.com\nTelepon: 081770450775\nWhatsApp: 081770450775\nAlamat: Kp. Sukarata, Cipaisan, Purwakarta, Jawa Barat - 41113',
      'Kami berkomitmen untuk merespons setiap pertanyaan dan permintaan Anda dalam waktu 1x24 jam pada hari kerja. Kami menghargai umpan balik dari pengguna dan akan terus berupaya meningkatkan kualitas layanan kami.',
    ],
  },
];

export function TermsView() {
  const { goBack } = useAppStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      {/* Subtle dot pattern background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, hsl(var(--muted-foreground) / 0.07) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={goBack}
            className="text-muted-foreground hover:text-charcoal -ml-2 gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Kembali</span>
          </Button>
        </motion.div>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal/10">
              <FileText className="w-6 h-6 text-teal" />
            </div>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-3">
            Syarat &amp; Ketentuan
          </h1>
          <p className="text-sm text-muted-foreground">
            Terakhir diperbarui: Januari 2025
          </p>
          <div className="mt-6 h-px bg-gradient-to-r from-teal/30 via-border to-transparent" />
        </motion.div>

        {/* Sections */}
        <div className="space-y-10">
          {sections.map((section, index) => (
            <motion.section
              key={section.number}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + index * 0.04 }}
              className="scroll-mt-24"
            >
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <span className="inline-flex items-center justify-center rounded-full bg-teal/10 text-teal w-7 h-7 sm:w-8 sm:h-8 shrink-0 text-xs sm:text-sm font-semibold mt-0.5">
                  {section.number}
                </span>
                <h2 className="font-serif text-xl font-semibold text-charcoal">
                  {section.title}
                </h2>
              </div>
              <div className="space-y-3 pl-0 sm:pl-12">
                {section.content.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm text-muted-foreground leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* Bottom separator */}
        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <p className="text-center text-xs text-muted-foreground mt-8">
          &copy; {new Date().getFullYear()} Pena Elit Akademika. Seluruh hak cipta dilindungi undang-undang.
        </p>
      </div>
    </div>
  );
}