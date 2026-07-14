'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';

const sections = [
  {
    number: 1,
    title: 'Pendahuluan',
    content: [
      'Pena Elit Akademika ("kami", "kita", atau "Perusahaan") berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pribadi Anda ketika Anda mengunjungi situs web kami (penaelit.co.id), menggunakan layanan kami, atau berinteraksi dengan kami dalam bentuk apa pun.',
      'Dengan mengakses atau menggunakan layanan kami, Anda menyetujui praktik pengumpulan dan penggunaan informasi yang dijelaskan dalam Kebijakan Privasi ini. Kami mendorong Anda untuk membaca kebijakan ini dengan seksama agar Anda memahami cara kami menangani informasi Anda.',
      'Kebijakan ini disusun sesuai dengan peraturan perundang-undangan Republik Indonesia yang berlaku, termasuk namun tidak terbatas pada Undang-Undang Nomor 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP).',
    ],
  },
  {
    number: 2,
    title: 'Informasi yang Kami Kumpulkan',
    content: [
      'Kami mengumpulkan beberapa jenis informasi untuk menyediakan dan meningkatkan layanan kami kepada Anda. Informasi tersebut meliputi:',
      'Data Pribadi: Ketika Anda mendaftar akun, kami mengumpulkan nama lengkap, alamat email, nomor telepon, nama universitas, program studi, dan jenjang pendidikan Anda. Informasi ini diperlukan untuk memproses pendaftaran dan menyediakan layanan yang dipersonalisasi sesuai kebutuhan akademik Anda.',
      'Data Penggunaan: Kami secara otomatis mengumpulkan informasi mengenai bagaimana Anda berinteraksi dengan situs web dan layanan kami, termasuk halaman yang dikunjungi, waktu akses, durasi kunjungan, jenis perangkat yang digunakan, alamat IP, dan data lokasi umum. Data ini membantu kami memahami pola penggunaan dan meningkatkan pengalaman pengguna.',
      'Data Transaksi: Jika Anda melakukan pembelian, kami mengumpulkan informasi terkait transaksi seperti detail pesanan, metode pembayaran yang dipilih, riwayat pembelian, dan informasi penagihan. Data transaksi disimpan secara terenkripsi untuk memastikan keamanan.',
    ],
  },
  {
    number: 3,
    title: 'Penggunaan Informasi',
    content: [
      'Informasi yang kami kumpulkan digunakan untuk berbagai tujuan yang sah dan sesuai dengan ketentuan hukum yang berlaku. Kami menggunakan data pribadi Anda untuk memproses dan mengelola pesanan, menyediakan layanan konsultasi akademik, mengirimkan templat dan dokumen yang telah Anda beli, serta mengelola akun pengguna Anda.',
      'Selain itu, kami menggunakan informasi penggunaan Anda untuk menganalisis tren penggunaan, mengembangkan fitur baru, meningkatkan kualitas layanan, dan mempersonalisasi pengalaman Anda. Kami juga dapat menggunakan informasi kontak Anda untuk mengirimkan pemberitahuan penting terkait layanan, pembaruan produk, informasi promosi (dengan persetujuan Anda), dan respons terhadap pertanyaan atau keluhan yang Anda sampaikan.',
      'Kami tidak akan menggunakan data pribadi Anda untuk tujuan yang tidak relevan atau di luar cakupan yang dijelaskan dalam kebijakan ini tanpa memperoleh persetujuan tambahan dari Anda terlebih dahulu.',
    ],
  },
  {
    number: 4,
    title: 'Perlindungan Data',
    content: [
      'Kami menerapkan langkah-langkah keamanan teknis dan organisasional yang sesuai untuk melindungi data pribadi Anda dari akses tidak sah, pengungkapan, perubahan, atau penghancuran. Seluruh data sensitif, termasuk informasi pembayaran dan data pribadi pengguna, dienkripsi menggunakan protokol SSL/TLS selama transmisi dan disimpan dalam sistem yang terlindungi.',
      'Kami melakukan audit keamanan secara berkala, menerapkan kontrol akses berbasis peran (role-based access control), dan melatih seluruh staf kami mengenai praktik terbaik perlindungan data. Meskipun demikian, kami perlu menginformasikan bahwa tidak ada metode transmisi melalui internet atau penyimpanan elektronik yang sepenuhnya aman.',
      'Dalam hal terjadi insiden kebocoran data yang berpotensi membahayakan hak dan kebebasan Anda, kami akan memberitahu Anda dan otoritas yang berwenang dalam waktu 3x24 jam sesuai ketentuan UU PDP yang berlaku.',
    ],
  },
  {
    number: 5,
    title: 'Hak Pengguna',
    content: [
      'Sebagai pengguna, Anda memiliki beberapa hak terkait data pribadi Anda sesuai dengan peraturan perundang-undangan yang berlaku. Anda berhak untuk mengakses dan memperoleh salinan data pribadi Anda yang kami simpan, meminta perbaikan atau pembaruan data yang tidak akurat atau tidak lengkap.',
      'Anda juga berhak untuk meminta penghapusan data pribadi Anda dari sistem kami, kecuali jika penyimpanan data tersebut diperlukan untuk memenuhi kewajiban hukum, penyelesaian sengketa, atau pelaksanaan perjanjian. Anda dapat menarik persetujuan yang sebelumnya telah diberikan kapan saja, dan kami akan menghentikan pemrosesan data yang bergantung pada persetujuan tersebut.',
      'Untuk mengajukan permintaan terkait hak-hak Anda, silakan hubungi tim Perlindungan Data kami melalui email adibfauza07@gmail.com. Kami akan merespons permintaan Anda dalam waktu paling lambat 14 hari kerja.',
    ],
  },
  {
    number: 6,
    title: 'Cookie & Teknologi Pelacakan',
    content: [
      'Situs web kami menggunakan cookie dan teknologi pelacakan serupa untuk meningkatkan pengalaman pengguna, menganalisis lalu lintas, dan mempersonalisasi konten. Cookie adalah file teks kecil yang disimpan di perangkat Anda ketika Anda mengunjungi situs kami.',
      'Kami menggunakan beberapa jenis cookie: cookie esensial yang diperlukan untuk fungsi dasar situs, cookie fungsional yang mengingat preferensi Anda, cookie analitik yang membantu kami memahami bagaimana pengunjung berinteraksi dengan situs, dan cookie pemasaran yang digunakan untuk menampilkan iklan yang relevan.',
      'Anda dapat mengatur preferensi cookie melalui pengaturan browser Anda. Perlu diperhatikan bahwa menonaktifkan cookie tertentu dapat mempengaruhi fungsionalitas situs web kami. Kami juga menggunakan Google Analytics untuk menganalisis penggunaan situs, dan Anda dapat menginstal ekstensi opt-out Google Analytics untuk menolak pelacakan tersebut.',
    ],
  },
  {
    number: 7,
    title: 'Pihak Ketiga',
    content: [
      'Kami dapat membagikan informasi Anda kepada pihak ketiga yang terbatas dalam konteks berikut: penyedia layanan pembayaran yang memproses transaksi keuangan Anda, penyedia layanan hosting dan infrastruktur teknologi yang membantu kami menjalankan platform, serta mitra konsultan akademik yang terlibat langsung dalam penyediaan layanan kepada Anda.',
      'Seluruh pihak ketiga yang menerima data Anda diwajibkan untuk mematuhi standar perlindungan data yang setara dan hanya menggunakan informasi sesuai dengan instruksi kami. Kami tidak menjual, menyewakan, atau memperdagangkan data pribadi Anda kepada pihak ketiga untuk tujuan pemasaran mereka sendiri.',
      'Kami juga dapat mengungkapkan informasi Anda jika diwajibkan oleh hukum, perintah pengadilan, atau proses hukum lainnya, atau ketika kami percaya bahwa pengungkapan tersebut diperlukan untuk melindungi hak, keselamatan, dan keamanan kami, pengguna kami, atau publik.',
    ],
  },
  {
    number: 8,
    title: 'Perubahan Kebijakan',
    content: [
      'Kami berhak untuk memperbarui atau mengubah Kebijakan Privasi ini kapan saja guna mencerminkan perubahan dalam praktik kami atau persyaratan hukum yang berlaku. Setiap perubahan akan dipublikasikan di halaman ini dengan tanggal pembaruan yang direvisi.',
      'Jika terdapat perubahan material yang signifikan, kami akan berupaya memberikan pemberitahuan kepada Anda melalui email atau pemberitahuan di situs web kami sebelum perubahan tersebut berlaku efektif. Kami menyarankan Anda untuk meninjau halaman ini secara berkala agar selalu mengetahui informasi terbaru mengenai praktik privasi kami.',
      'Penggunaan layanan kami secara berkelanjutan setelah perubahan kebijakan berlaku dianggap sebagai persetujuan Anda terhadap kebijakan yang telah diperbarui.',
    ],
  },
  {
    number: 9,
    title: 'Hubungi Kami',
    content: [
      'Jika Anda memiliki pertanyaan, keluhan, atau permintaan terkait Kebijakan Privasi ini atau praktik penanganan data pribadi kami, silakan hubungi kami melalui informasi kontak berikut:',
      'Tim Perlindungan Data — Pena Elit Akademika\nEmail: adibfauza07@gmail.com\nTelepon: 081770450775\nAlamat: Kp. Sukarata, Cipaisan, Purwakarta, Jawa Barat - 41113',
      'Kami berkomitmen untuk menanggap setiap pertanyaan atau permintaan Anda dengan serius dan akan berusaha memberikan respons yang komprehensif dalam waktu 14 hari kerja.',
    ],
  },
];

export function PrivacyPolicyView() {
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
              <Shield className="w-6 h-6 text-teal" />
            </div>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-3">
            Kebijakan Privasi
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