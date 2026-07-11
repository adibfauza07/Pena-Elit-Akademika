export interface ArticleContent {
  id: number;
  title: string;
  category: string;
  categoryColor: string;
  author: string;
  authorInitials: string;
  authorBio: string;
  date: string;
  readTime: string;
  gradient: string;
  excerpt: string;
  sections: ArticleSection[];
}

export interface ArticleSection {
  id: string;
  title: string;
  content: SectionContent[];
}

export type SectionContent =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'bullet'; items: string[] }
  | { type: 'numbered'; items: string[] }
  | { type: 'tip'; text: string }
  | { type: 'quote'; text: string; attribution?: string };

export const articles: ArticleContent[] = [
  {
    id: 1,
    title: '10 Tips Menulis Bab 1 Skripsi yang Membuat Dosen Pemberi Nilai A',
    category: 'Tips Skripsi',
    categoryColor: 'bg-teal/10 text-teal-dark border-teal/20',
    author: 'Dr. Rina Wijaya',
    authorInitials: 'RW',
    authorBio: 'Dosen pembimbing skripsi dengan pengalaman 15 tahun di bidang metodologi penelitian. telah membimbing lebih dari 200 mahasiswa hingga berhasil mempertahankan skripsi dengan predikat cum laude.',
    date: '15 Juni 2025',
    readTime: '10 menit',
    gradient: 'from-teal-600 via-teal-500 to-teal-300',
    excerpt: 'Pelajari teknik menulis latar belakang, rumusan masalah, dan tujuan penelitian yang persuasif dan akademis...',
    sections: [
      {
        id: 'pendahuluan',
        title: 'Pendahuluan',
        content: [
          {
            type: 'paragraph',
            text: 'Bab 1 atau Bab Pendahuluan merupakan bab pertama dan paling krusial dalam skripsi Anda. Bab ini menjadi "jendela" pertama yang dilihat dosen pembimbing dan penguji untuk menilai kualitas penelitian Anda secara keseluruhan. Banyak mahasiswa menganggap sepele bab ini, padahal kualitas Bab 1 menentukan persepsi dosen terhadap keseluruhan skripsi.',
          },
          {
            type: 'paragraph',
            text: 'Sebuah Bab 1 yang baik harus mampu menjawab pertanyaan fundamental: mengapa penelitian ini penting? Apa masalah yang ingin diselesaikan? Bagaimana penelitian ini akan dilakukan? Dan apa kontribusi yang diharapkan? Jika kelima sub-bab dalam Bab 1 Anda mampu menjawab pertanyaan-pertanyaan ini dengan jelas, nilai A bukan lagi impian melainkan keniscayaan.',
          },
          {
            type: 'quote',
            text: 'Bab 1 yang baik adalah bab yang membuat pembaca berkata: "Ah, sekarang saya mengerti mengapa penelitian ini perlu dilakukan." Tanpa itu, seluruh skripsi Anda kehilangan fondasinya.',
            attribution: 'Prof. Dr. Surya Dharma, Pakar Metodologi Penelitian UI',
          },
        ],
      },
      {
        id: 'tip-1-latar-belakang',
        title: 'Tip 1: Kuasai Teknik Menulis Latar Belakang yang "Funnel"',
        content: [
          {
            type: 'paragraph',
            text: 'Latar belakang bukan sekadar uraian panjang tentang topik Anda. Gunakan teknik "corong" (funnel approach) yang dimulai dari konteks paling luas, lalu semakin menyempit menuju masalah spesifik yang Anda teliti. Pendekatan ini membantu pembaca memahami urgensi penelitian secara bertahap.',
          },
          {
            type: 'numbered',
            items: [
              'Mulailah dari gambaran umum bidang ilmu atau fenomena yang diteliti. Misalnya, jika Anda meneliti tentang pemasaran digital, mulailah dengan tren transformasi digital secara global.',
              'Persempit ke konteks nasional atau industri spesifik yang relevan dengan penelitian Anda. Gunakan data statistik terbaru dari BPS, lembaga pemerintah, atau sumber kredibel lainnya.',
              'Identifikasi celah (gap) antara kondisi ideal dan kondisi aktual. Di sinilah Anda mulai menunjukkan adanya masalah yang perlu diteliti.',
              'Akhiri dengan pernyataan yang mengarahkan langsung ke rumusan masalah. Setiap paragraf terakhir harus membaca seperti jembatan natural menuju pertanyaan penelitian.',
            ],
          },
          {
            type: 'tip',
            text: 'Gunakan minimal 8-10 referensi terkini (5 tahun terakhir) dalam latar belakang. Dosen pembimbing sangat memperhatikan kekinian referensi karena menunjukkan bahwa Anda mengikuti perkembangan terbaru di bidang tersebut.',
          },
        ],
      },
      {
        id: 'tip-2-rumusan-masalah',
        title: 'Tip 2: Rumuskan Masalah yang Tajam dan Terukur',
        content: [
          {
            type: 'paragraph',
            text: 'Rumusan masalah adalah jantung dari Bab 1. Banyak mahasiswa gagal di tahap ini karena rumusan masalah mereka terlalu luas, terlalu samar, atau tidak dapat dijawab melalui metode penelitian yang tersedia. Rumusan masalah yang baik harus memenuhi kriteria SMART: Specific, Measurable, Achievable, Relevant, dan Time-bound.',
          },
          {
            type: 'paragraph',
            text: 'Hindari rumusan masalah yang dimulai dengan "Bagaimana cara..." karena cenderung terlalu luas. Ganti dengan rumusan yang lebih spesifik seperti "Seberapa besar pengaruh variabel X terhadap variabel Y pada populasi Z di periode W?" Format seperti ini langsung memberikan petunjuk tentang desain penelitian yang akan Anda gunakan.',
          },
          {
            type: 'bullet',
            items: [
              'Gunakan kata tanya "Apakah", "Bagaimana", "Seberapa besar" sesuai jenis penelitian Anda',
              'Pastikan setiap rumusan masalah bisa diuji secara empiris',
              'Batasi jumlah rumusan masalah antara 2-5 pertanyaan',
              'Setiap rumusan harus saling terkait namun tidak tumpang tindih',
              'Rumusan utama harus langsung menjawab gap penelitian yang Anda identifikasi di latar belakang',
            ],
          },
        ],
      },
      {
        id: 'tip-3-tujuan-manfaat',
        title: 'Tip 3: Tujuan dan Manfaat Harus Sinkron dengan Rumusan Masalah',
        content: [
          {
            type: 'paragraph',
            text: 'Banyak mahasiswa menulis tujuan penelitian yang tidak selaras dengan rumusan masalah. Ini adalah kesalahan fatal yang sering ditegur dosen penguji. Setiap rumusan masalah harus memiliki tujuan yang sesuai satu-satu. Jika rumusan masalah pertama bertanya tentang pengaruh X terhadap Y, maka tujuan pertama harus adalah "menganalisis pengaruh X terhadap Y".',
          },
          {
            type: 'paragraph',
            text: 'Untuk sub-bab manfaat penelitian, bagi menjadi dua kategori: manfaat teoretis dan manfaat praktis. Manfaat teoretis menjelaskan kontribusi ilmiah Anda terhadap pengembangan teori yang ada, sedangkan manfaat praktis menjelaskan bagaimana hasil penelitian dapat diterapkan di dunia nyata oleh pemangku kepentingan terkait.',
          },
          {
            type: 'tip',
            text: 'Jangan pernah menulis "manfaat bagi peneliti sendiri" sebagai satu-satunya manfaat praktis. Ini menunjukkan bahwa penelitian Anda tidak memiliki dampak yang lebih luas. Pikirkan: siapa lagi yang akan diuntungkan dari temuan Anda?',
          },
        ],
      },
      {
        id: 'tip-4-sistematika',
        title: 'Tip 4: Sistematika Penulisan yang Bukan Sekadar Copy-Paste',
        content: [
          {
            type: 'paragraph',
            text: 'Sub-bab sistematika penulisan sering dianggap sebagai bagian "formalitas" oleh banyak mahasiswa. Akibatnya, mereka hanya menyalin template dari senior tanpa memahami isinya. Padahal sistematika penulisan yang baik menunjukkan penguasaan Anda terhadap alur logis penelitian.',
          },
          {
            type: 'paragraph',
            text: 'Tuliskan sistematika dengan gaya bahasa yang bervariasi, bukan monoton "Bab I membahas... Bab II membahas...". Gunakan kata kerja yang beragam seperti "menguraikan", "menganalisis", "menguji", "mendeskripsikan", "menjelaskan" sesuai dengan substansi masing-masing bab. Setiap deskripsi bab harus ringkas (2-3 kalimat) namun cukup informatif untuk memberikan gambaran isi bab tersebut.',
          },
        ],
      },
      {
        id: 'tip-5-6',
        title: 'Tip 5-6: Batasan Penelitian dan Definisi Operasional',
        content: [
          {
            type: 'paragraph',
            text: 'Tip 5 - Batasan Penelitian yang Jelas: Batasan penelitian bukan berarti Anda mengakui kelemahan penelitian. Justru sebaliknya, batasan menunjukkan kesadaran ilmiah Anda tentang ruang lingkup penelitian yang realistis dan terkendali. Tentukan dengan jelas: aspek apa yang diteliti, populasi dan sampel, lokasi dan waktu, serta variabel yang menjadi fokus.',
          },
          {
            type: 'paragraph',
            text: 'Tip 6 - Definisi Operasional yang Presisi: Setiap variabel dalam penelitian harus didefinisikan secara operasional. Definisi ini harus menjelaskan bagaimana variabel tersebut diukur atau diobservasi dalam konteks penelitian Anda. Jangan hanya memberikan definisi kamus — dosen ingin melihat bagaimana Anda menerjemahkan konsep teoretis menjadi indikator yang dapat diukur.',
          },
          {
            type: 'quote',
            text: 'Definisi operasional yang buruk adalah akar dari semua masalah metodologi. Jika Anda tidak bisa mendefinisikan variabel dengan jelas, bagaimana Anda bisa mengukurnya?',
            attribution: 'Dr. Bambang Susilo, Guru Besar Universitas Gadjah Mada',
          },
        ],
      },
      {
        id: 'tip-7-8',
        title: 'Tip 7-8: Kerangka Teori dan Kerangka Konseptual',
        content: [
          {
            type: 'paragraph',
            text: 'Tip 7 - Kerangka Teori yang Relevan: Pilih teori yang benar-benar relevan dengan topik penelitian, bukan teori yang paling terkenal. Jelaskan mengapa teori tersebut paling tepat digunakan untuk menjawab rumusan masalah Anda. Bandingkan dengan teori alternatif jika ada, dan berikan alasan ilmiah mengapa Anda memilih teori tertentu.',
          },
          {
            type: 'tip',
            text: 'Sertakan minimal 2-3 teori utama dan 3-5 penelitian terdahulu yang mendukung kerangka teori Anda. Tampilkan dalam bentuk narasi yang mengalir, bukan sekadar daftar teori satu per satu.',
          },
          {
            type: 'paragraph',
            text: 'Tip 8 - Kerangka Konseptual yang Visual: Kerangka konseptual harus divisualisasikan dalam bentuk diagram atau model yang menunjukkan hubungan antar variabel. Gunakan software seperti Microsoft Visio, draw.io, atau bahkan PowerPoint untuk membuat diagram yang rapi dan profesional. Pastikan setiap panah dan hubungan dalam diagram memiliki penjelasan naratif yang mendampinginya.',
          },
        ],
      },
      {
        id: 'tip-9-10',
        title: 'Tip 9-10: Hipotesis dan Kesalahan Umum',
        content: [
          {
            type: 'paragraph',
            text: 'Tip 9 - Hipotesis yang Teruji: Jika penelitian Anda menggunakan pendekatan kuantitatif, tuliskan hipotesis penelitian yang jelas dan dapat diuji secara statistik. Hipotesis harus dinyatakan dalam bentuk pernyataan, bukan pertanyaan. Gunakan format "H1: Terdapat pengaruh signifikan variabel X terhadap variabel Y" atau "H1: Variabel X berpengaruh positif terhadap variabel Y".',
          },
          {
            type: 'paragraph',
            text: 'Tip 10 - Hindari 5 Kesalahan Fatal Berikut:',
          },
          {
            type: 'bullet',
            items: [
              'Menggunakan data referensi yang sudah kedaluwarsa (lebih dari 10 tahun) tanpa alasan yang kuat',
              'Menulis rumusan masalah yang tidak bisa dijawab oleh metode penelitian yang dipilih',
              'Lupa menyelaraskan tujuan penelitian dengan rumusan masalah (satu-satu)',
              'Menulis latar belakang terlalu panjang tanpa fokus (lebih dari 15 halaman)',
              'Mendefinisikan variabel secara konseptual tanpa definisi operasional yang jelas',
            ],
          },
        ],
      },
      {
        id: 'kesimpulan',
        title: 'Kesimpulan',
        content: [
          {
            type: 'paragraph',
            text: 'Menulis Bab 1 skripsi yang berkualitas bukan tentang kemampuan menulis sastra, melainkan tentang kemampuan berpikir logis dan sistematis. Setiap sub-bab harus saling terhubung seperti mata rantai yang tidak bisa diputus. Latar belakang mengarah ke rumusan masalah, rumusan masalah menentukan tujuan, tujuan membutuhkan metode, dan semua komponen harus didukung oleh teori yang relevan.',
          },
          {
            type: 'paragraph',
            text: 'Dengan menerapkan 10 tips di atas secara konsisten, Anda tidak hanya akan mendapatkan nilai A untuk Bab 1, tetapi juga membangun fondasi yang kuat untuk seluruh skripsi Anda. Ingat, Bab 1 yang baik adalah investasi yang menghemat waktu Anda di bab-bab selanjutnya karena arah penelitian sudah terang dan jelas.',
          },
          {
            type: 'tip',
            text: 'Setelah selesai menulis Bab 1, baca ulang dengan mata segar keesokan harinya. Tanyakan pada diri sendiri: "Jika saya dosen penguji, apakah saya yakin penelitian ini penting dan layak dilakukan?" Jika jawabannya ya, Anda siap melanjutkan ke Bab 2.',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Panduan Lengkap Olah Data SPSS untuk Pemula',
    category: 'Panduan Akademik',
    categoryColor: 'bg-amber-50 text-amber-800 border-amber-200',
    author: 'Prof. Ahmad Fauzi',
    authorInitials: 'AF',
    authorBio: 'Guru Besar Statistika Terapan di Universitas Indonesia dengan keahlian khusus dalam analisis data kuantitatif. Penulis 5 buku referensi statistik dan telah menjadi konsultan data untuk lebih dari 50 institusi.',
    date: '10 Juni 2025',
    readTime: '12 menit',
    gradient: 'from-amber-600 via-yellow-500 to-gold-light',
    excerpt: 'Dari input data hingga interpretasi output SPSS. Panduan step-by-step dengan contoh kasus nyata...',
    sections: [
      {
        id: 'pendahuluan-spss',
        title: 'Mengapa SPSS dan Apa Itu SPSS?',
        content: [
          {
            type: 'paragraph',
            text: 'SPSS (Statistical Package for the Social Sciences) adalah perangkat lunak statistik yang paling banyak digunakan di dunia akademik Indonesia untuk analisis data kuantitatif. Software ini dikembangkan pertama kali oleh Norman H. Nie pada tahun 1968 dan kini dimiliki oleh IBM. SPSS menjadi pilihan utama karena antarmukanya yang user-friendly, sehingga mahasiswa tanpa latar belakang programming pun dapat menggunakannya dengan mudah.',
          },
          {
            type: 'paragraph',
            text: 'Dalam konteks skripsi, SPSS digunakan untuk menguji hipotesis penelitian melalui berbagai teknik analisis seperti uji validitas, uji reliabilitas, uji asumsi klasik, analisis regresi, uji-t, ANOVA, dan banyak lagi. Panduan ini akan membahas setiap tahap secara sistematis, mulai dari memasukkan data hingga menafsirkan output yang dihasilkan.',
          },
          {
            type: 'tip',
            text: 'Pastikan Anda menggunakan SPSS versi 26 atau lebih baru. Versi terbaru memiliki fitur yang lebih lengkap dan antarmuka yang lebih stabil. Versi student license biasanya tersedia di lab komputer kampus Anda.',
          },
        ],
      },
      {
        id: 'input-data',
        title: 'Tahap 1: Input Data yang Benar',
        content: [
          {
            type: 'paragraph',
            text: 'Langkah pertama dan paling mendasar adalah memasukkan data ke SPSS dengan format yang benar. Banyak mahasiswa mengalami kesalahan di tahap ini karena tidak memahami konsep Variable View dan Data View di SPSS. Kedua tampilan ini memiliki fungsi yang sangat berbeda namun saling melengkapi.',
          },
          {
            type: 'heading',
            text: 'Memahami Variable View',
          },
          {
            type: 'paragraph',
            text: 'Di Variable View, Anda mendefinisikan setiap variabel penelitian Anda. Berikut konfigurasi yang perlu diperhatikan untuk setiap variabel:',
          },
          {
            type: 'bullet',
            items: [
              'Name: Gunakan singkatan tanpa spasi (misal: "motivasi_kerja", bukan "Motivasi Kerja"). Maksimal 8 karakter untuk kompatibilitas penuh.',
              'Type: Pilih "Numeric" untuk data angka dan "String" untuk data teks. Sebagian besar variabel dalam penelitian kuantitatif menggunakan tipe Numeric.',
              'Label: Tuliskan nama variabel lengkap yang akan muncul di output (misal: "Motivasi Kerja Karyawan")',
              'Values: Tentukan kategori untuk variabel nominal/ordinal (misal: 1 = Laki-laki, 2 = Perempuan)',
              'Measure: Pilih Scale (interval/rasio), Ordinal, atau Nominal sesuai jenis data Anda',
            ],
          },
          {
            type: 'heading',
            text: 'Memahami Data View',
          },
          {
            type: 'paragraph',
            text: 'Setelah variabel dikonfigurasi di Variable View, beralih ke Data View untuk memasukkan data aktual. Setiap baris mewakili satu responden, dan setiap kolom mewakili satu variabel. Pastikan tidak ada sel yang kosong — gunakan kode khusus seperti 99 atau -1 untuk missing values, dan tentukan hal ini di Variable View.',
          },
          {
            type: 'tip',
            text: 'Selalu backup data Anda secara berkala. Gunakan "Save As" dengan penamaan versi (misal: "data_v1.sav", "data_v2.sav") setiap kali ada perubahan signifikan. Kehilangan data yang sudah di-input adalah mimpi buruk yang bisa dihindari dengan kebiasaan ini.',
          },
        ],
      },
      {
        id: 'uji-validitas',
        title: 'Tahap 2: Uji Validitas Instrumen',
        content: [
          {
            type: 'paragraph',
            text: 'Sebelum menganalisis data, Anda harus memastikan bahwa instrumen penelitian (kuesioner) Anda benar-benar mengukur apa yang seharusnya diukur. Inilah yang disebut validitas. Uji validitas yang paling umum digunakan adalah korelasi Pearson Product Moment, di mana setiap butir pertanyaan dikorelasikan dengan skor total variabelnya.',
          },
          {
            type: 'heading',
            text: 'Langkah-langkah Uji Validitas di SPSS:',
          },
          {
            type: 'numbered',
            items: [
              'Buka menu Analyze > Correlate > Bivariate',
              'Pindahkan semua butir pertanyaan variabel dan skor total ke kotak Variables',
              'Pilih Pearson pada Correlation Coefficients',
              'Centang "Two-tailed" pada Test of Significance',
              'Klik OK untuk menjalankan analisis',
              'Periksa output: nilai r hitung > r tabel (atau Sig. < 0.05) berarti butir tersebut valid',
            ],
          },
          {
            type: 'paragraph',
            text: 'Nilai r tabel bergantung pada jumlah responden (n). Untuk n=30, r tabel pada signifikansi 5% adalah 0.361. Untuk n=100, r tabel turun menjadi 0.197. Artinya, semakin besar sampel, semakin mudah sebuah butir dinyatakan valid. Jangan lupa bahwa butir yang tidak valid harus dieliminasi dari analisis selanjutnya.',
          },
        ],
      },
      {
        id: 'uji-reliabilitas',
        title: 'Tahap 3: Uji Reliabilitas',
        content: [
          {
            type: 'paragraph',
            text: 'Jika validitas menguji apakah instrumen mengukur hal yang tepat, maka reliabilitas menguji konsistensi pengukuran. Instrumen yang reliabel akan menghasilkan hasil yang relatif sama jika digunakan berulang kali pada kondisi yang sama. Koefisien reliabilitas yang paling populer adalah Cronbach\'s Alpha.',
          },
          {
            type: 'heading',
            text: 'Interpretasi Nilai Cronbach\'s Alpha:',
          },
          {
            type: 'bullet',
            items: [
              'α < 0.60: Tidak reliabel (perlu revisi total instrumen)',
              '0.60 ≤ α < 0.70: Cukup reliabel (dapat diterima untuk penelitian eksploratif)',
              '0.70 ≤ α < 0.80: Reliabel (standar minimum untuk sebagian besar jurnal)',
              '0.80 ≤ α < 0.90: Sangat reliabel (ideal untuk penelitian konfirmatori)',
              'α ≥ 0.90: Sangat tinggi (hati-hati, bisa jadi ada redundansi antar butir)',
            ],
          },
          {
            type: 'tip',
            text: 'Nilai Cronbach\'s Alpha yang terlalu tinggi (di atas 0.95) bisa menjadi tanda peringatan. Hal ini mungkin mengindikasikan adanya redundansi berlebihan antar butir pertanyaan, yang berarti beberapa butir mengukur hal yang persis sama. Pertimbangkan untuk menggabungkan atau mengeliminasi butir-butir yang sangat mirip.',
          },
        ],
      },
      {
        id: 'uji-asumsi-klasik',
        title: 'Tahap 4: Uji Asumsi Klasik',
        content: [
          {
            type: 'paragraph',
            text: 'Sebelum melakukan analisis regresi, Anda wajib menguji asumsi klasik terlebih dahulu. Pelanggaran asumsi klasik dapat menyebabkan estimasi parameter menjadi bias dan tidak efisien. Ada empat uji asumsi klasik yang harus dilakukan secara berurutan.',
          },
          {
            type: 'heading',
            text: 'Uji Normalitas',
          },
          {
            type: 'paragraph',
            text: 'Uji normalitas memastikan bahwa data berdistribusi normal. Gunakan uji Kolmogorov-Smirnov atau Shapiro-Wilk melalui menu Analyze > Descriptive Statistics > Explore. Jika nilai Sig. > 0.05, data berdistribusi normal. Untuk sampel besar (n > 50), gunakan juga histogram dan Q-Q plot sebagai pelengkap karena uji K-S cenderung sensitif pada sampel besar.',
          },
          {
            type: 'heading',
            text: 'Uji Multikolinearitas',
          },
          {
            type: 'paragraph',
            text: 'Uji multikolinearitas memeriksa apakah ada korelasi tinggi antar variabel independen. Akses melalui Analyze > Regression > Linear, lalu klik "Statistics" dan centang "Collinearity diagnostics". Nilai Tolerance > 0.10 dan VIF < 10 menunjukkan tidak ada multikolinearitas.',
          },
          {
            type: 'heading',
            text: 'Uji Heteroskedastisitas',
          },
          {
            type: 'paragraph',
            text: 'Uji heteroskedastisitas memeriksa apakah varians residual konstan. Gunakan Uji Glejser melalui Analyze > Regression > Linear, kemudian simpan residual (Save > Unstandardized Residuals). Selanjutnya, absolute residual dikorelasikan dengan variabel independen. Jika Sig. > 0.05, tidak ada heteroskedastisitas.',
          },
          {
            type: 'quote',
            text: 'Banyak mahasiswa mengabaikan uji asumsi klasik karena dianggap merepotkan. Padahal, 80% komentar dosen penguji pada sidang skripsi berkaitan dengan pelanggaran asumsi klasik. Jangan pernah melewatkan tahap ini.',
            attribution: 'Prof. Ahmad Fauzi',
          },
        ],
      },
      {
        id: 'analisis-regresi',
        title: 'Tahap 5: Analisis Regresi Linear',
        content: [
          {
            type: 'paragraph',
            text: 'Setelah semua asumsi klasik terpenuhi, Anda siap melakukan analisis regresi. Regresi linear berganda adalah teknik yang paling sering digunakan dalam skripsi karena kemampuannya menganalisis pengaruh beberapa variabel independen terhadap satu variabel dependen secara simultan maupun parsial.',
          },
          {
            type: 'numbered',
            items: [
              'Buka Analyze > Regression > Linear',
              'Masukkan variabel dependen ke kotak "Dependent"',
              'Masukkan variabel independen ke kotak "Independent(s)"',
              'Klik "Statistics" dan centang: Estimates, Confidence Intervals, Model Fit, R Squared Change, Descriptives, Collinearity Diagnostics',
              'Klik "Plots" dan pindahkan ZRESID ke Y dan ZPRED ke X, centang "Normal probability plot"',
              'Klik OK dan analisis output yang dihasilkan',
            ],
          },
          {
            type: 'paragraph',
            text: 'Dari output regresi, perhatikan beberapa nilai kunci: Koefisien Determinasi (R²) menunjukkan seberapa besar variasi variabel dependen yang bisa dijelaskan oleh variabel independen. Nilai F (uji simultan) menunjukkan apakah secara bersama-sama variabel independen berpengaruh signifikan. Nilai t (uji parsial) menunjukkan pengaruh masing-masing variabel independen secara individual.',
          },
          {
            type: 'tip',
            text: 'Jangan lupa untuk menafsirkan koefisien regresi dalam konteks penelitian Anda, bukan hanya menyebutkan angka. Misalnya, bukan hanya "koefisien regresi sebesar 0.456 dengan signifikansi 0.001", tetapi "setiap peningkatan satu unit variabel X akan meningkatkan variabel Y sebesar 0.456 unit, dengan tingkat keyakinan 99.9%".',
          },
        ],
      },
      {
        id: 'interpretasi-output',
        title: 'Tahap 6: Interpretasi Output dan Menulis Hasil',
        content: [
          {
            type: 'paragraph',
            text: 'Tahap terakhir dan paling menentukan adalah menafsirkan output SPSS dan menuliskannya dalam format akademik yang benar. Interpretasi yang buruk akan membuat seluruh proses analisis data menjadi sia-sia. Berikut panduan menulis hasil analisis yang baik.',
          },
          {
            type: 'bullet',
            items: [
              'Selalu mulai dengan deskripsi karakteristik responden (analisis deskriptif) sebelum masuk ke analisis inferensial',
              'Sajikan tabel output SPSS yang relevan saja — jangan menempel semua output mentah',
              'Interpretasikan nilai signifikansi (Sig. / p-value) dengan jelas: Sig. < 0.05 = signifikan, Sig. ≥ 0.05 = tidak signifikan',
              'Hubungkan setiap temuan statistik dengan teori yang Anda paparkan di Bab 2',
              'Jelaskan implikasi praktis dari setiap temuan, bukan hanya implikasi statistik',
              'Gunakan bahasa yang konsisten: jika hipotesis diterima, jelaskan mengapa; jika ditolak, jelaskan kemungkinan alasannya',
            ],
          },
          {
            type: 'paragraph',
            text: 'Dengan mengikuti enam tahap di atas secara sistematis, Anda akan mampu mengolah data penelitian dengan SPSS secara mandiri dan menghasilkan analisis yang meyakinkan. Kunci utamanya adalah pemahaman konseptual di balik setiap uji statistik, bukan sekadar menghafal langkah-langkah teknis di SPSS.',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Cara Menyiapkan Sidang Skripsi: Dari Presentasi Hingga Q&A',
    category: 'Karier & Pengembangan',
    categoryColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    author: 'M. Hasbi Ashidiqi',
    authorInitials: 'HA',
    authorBio: 'Konsultan akademik profesional dan trainer presentasi dengan pengalaman mempersiapkan lebih dari 300 mahasiswa menghadapi sidang skripsi. Lulusan cum laude dari ITB dengan predikat sangat memuaskan.',
    date: '5 Juni 2025',
    readTime: '9 menit',
    gradient: 'from-emerald-600 via-emerald-500 to-emerald-300',
    excerpt: 'Tips persiapan slide, latihan presentasi, dan strategi menjawab pertanyaan dosen penguji dengan percaya diri...',
    sections: [
      {
        id: 'pendahuluan-sidang',
        title: 'Mengapa Persiapan Sidang Sangat Menentukan',
        content: [
          {
            type: 'paragraph',
            text: 'Sidang skripsi adalah momen paling menentukan dalam perjalanan akademik Anda. Semua kerja keras selama berbulan-bulan meneliti, menulis, dan merevisi skripsi akan dinilai dalam hitungan jam. Namun, banyak mahasiswa yang menghabiskan seluruh energi mereka untuk menulis skripsi tanpa mempersiapkan sidang dengan sama seriusnya. Hasilnya, meskipun skripsi berkualitas, presentasi yang buruk bisa menurunkan nilai secara signifikan.',
          },
          {
            type: 'paragraph',
            text: 'Berdasarkan pengalaman saya memandu ratusan mahasiswa menghadapi sidang, saya menemukan bahwa kunci keberhasilan sidang bukan hanya di konten skripsi, melainkan di tiga hal: persiapan presentasi yang matang, kemampuan menjawab pertanyaan dengan strategis, dan pengelolaan kecerdasan emosional selama sidang berlangsung. Panduan ini akan menguraikan ketiga aspek tersebut secara detail.',
          },
          {
            type: 'quote',
            text: 'Sidang skripsi bukan ujian tertulis yang bisa Anda kerjakan dalam diam. Ini adalah ujian komunikasi ilmiah — seberapa baik Anda bisa menyampaikan, mempertahankan, dan mendiskusikan penelitian Anda di depan pakar di bidangnya.',
            attribution: 'M. Hasbi Ashidiqi',
          },
        ],
      },
      {
        id: 'persiapan-slide',
        title: 'Persiapan Slide Presentasi yang Profesional',
        content: [
          {
            type: 'paragraph',
            text: 'Slide presentasi adalah pendamping visual utama Anda selama sidang. Slide yang baik bukan yang paling banyak isinya, melainkan yang paling efektif dalam membantu audiens memahami pesan Anda. Berikut prinsip-prinsip desain slide yang harus Anda ikuti.',
          },
          {
            type: 'heading',
            text: 'Struktur Slide yang Ideal (15-20 slide untuk 20-30 menit):',
          },
          {
            type: 'numbered',
            items: [
              'Slide 1: Halaman judul — judul skripsi, nama, NIM, pembimbing, tanggal sidang. Desain harus bersih dan profesional.',
              'Slide 2: Outline presentasi — berikan gambaran singkat tentang apa yang akan Anda sampaikan.',
              'Slide 3-5: Latar belakang dan rumusan masalah — jelaskan dengan ringkas mengapa penelitian ini penting.',
              'Slide 6-7: Tinjauan pustaka dan kerangka teori — hanya teori utama yang relevan langsung dengan penelitian.',
              'Slide 8: Metodologi — desain penelitian, populasi/sampel, teknik pengumpulan data, teknik analisis.',
              'Slide 9-12: Hasil penelitian — ini adalah bagian terpenting. Sajikan temuan dengan grafik, tabel, atau diagram yang jelas.',
              'Slide 13-14: Pembahasan — hubungkan temuan dengan teori dan penelitian terdahulu.',
              'Slide 15: Kesimpulan dan saran — rangkum temuan utama dalam 3-5 poin.',
              'Slide 16: Daftar pustaka utama — hanya referensi yang paling sering dikutip.',
              'Slide 17: Halaman penutup — "Terima Kasih" dengan informasi kontak.',
            ],
          },
          {
            type: 'tip',
            text: 'Gunakan font minimal 24pt untuk body text dan 36pt untuk heading. Dosen penguji duduk di belakang ruangan dan harus bisa membaca slide Anda tanpa menyipitkan mata. Gunakan kontras warna yang tinggi: teks gelap di latar terang, atau sebaliknya.',
          },
        ],
      },
      {
        id: 'latihan-presentasi',
        title: 'Teknik Presentasi yang Memukau',
        content: [
          {
            type: 'paragraph',
            text: 'Memiliki slide yang bagus tidak cukup jika presentasi Anda monoton dan membosankan. Dosen penguji sering kali menilai bukan hanya dari isi, tetapi juga dari cara Anda menyampaikannya. Berikut teknik-teknik presentasi yang akan membuat Anda tampil percaya diri dan profesional.',
          },
          {
            type: 'bullet',
            items: [
              'Latihan minimal 5 kali sebelum sidang — latihan di depan cermin, lalu di depan teman, dan terakhir di ruangan yang mirip ruang sidang jika memungkinkan',
              'Kuasai timing — alokasikan waktu yang proporsional untuk setiap bagian. Bagian hasil dan pembahasan mendapat porsi terbesar (40-50% total waktu)',
              'Gunakan teknik "Signposting" — berikan petunjuk transisi antar bagian: "Selanjutnya saya akan menjelaskan...", "Setelah melihat latar belakang, mari kita bahas metodologi..."',
              'Jangan membaca slide — slide adalah pendamping visual, bukan teleprompter. Gunakan kata kunci di slide dan jelaskan secara lisan',
              'Variasikan intonasi suara — hindari nada monoton. Tekankan kata-kata kunci, berjeda di poin penting, dan sesuaikan volume suara',
              'Gunakan gestur tubuh yang natural — berdiri tegak, lakukan kontak mata dengan seluruh penguji (jangan hanya fokus ke pembimbing), dan gunakan gerakan tangan yang terukur untuk menekankan poin',
            ],
          },
        ],
      },
      {
        id: 'strategi-qa',
        title: 'Strategi Menghadapi Sesi Tanya Jawab',
        content: [
          {
            type: 'paragraph',
            text: 'Sesi tanya jawab adalah bagian yang paling ditakuti oleh sebagian besar mahasiswa, namun justru di sinilah Anda bisa menunjukkan pemahaman mendalam tentang penelitian Anda. Dengan persiapan yang tepat, sesi Q&A bisa berubah dari momen menakutkan menjadi kesempatan untuk bersinar.',
          },
          {
            type: 'heading',
            text: 'Antisipasi 5 Jenis Pertanyaan Dosen Penguji:',
          },
          {
            type: 'paragraph',
            text: 'Berdasarkan pengamatan saya, pertanyaan dosen penguji biasanya masuk dalam lima kategori berikut:',
          },
          {
            type: 'numbered',
            items: [
              'Pertanyaan tentang landasan teori: "Mengapa Anda memilih teori X dan bukan teori Y?" — Siapkan perbandingan minimal 2-3 teori alternatif dan alasan pemilihan Anda.',
              'Pertanyaan tentang metodologi: "Mengapa menggunakan sampel sebesar itu?" — Siapkan justifikasi berdasarkan rumusan Slovin, Krejcie-Morgan, atau pertimbangan teoretis lainnya.',
              'Pertanyaan tentang hasil yang tidak sesuai hipotesis: "Mengapa hipotesis 2 Anda ditolak?" — Jangan panik. Jelaskan secara akademis mengapa hasil bisa berbeda dari ekspektasi, dan rujuk ke penelitian terdahulu yang memiliki temuan serupa.',
              'Pertanyaan tentang keterbatasan: "Apa saja keterbatasan penelitian Anda?" — Jawab dengan jujur dan profesional. Tunjukkan bahwa keterbatasan adalah kesempatan untuk penelitian selanjutnya.',
              'Pertanyaan implikasi: "Apa kontribusi praktis dari penelitian ini?" — Hubungkan temuan Anda dengan kebutuhan nyata industri atau kebijakan yang relevan.',
            ],
          },
          {
            type: 'tip',
            text: 'Teknik "Pause and Reflect": Ketika mendapat pertanyaan sulit, jangan langsung menjawab. Ambil 2-3 detik untuk memproses pertanyaan. Anda bisa mengulang pertanyaan tersebut untuk membeli waktu: "Jadi yang Bapak/Ibu tanyakan adalah mengapa..." Ini menunjukkan bahwa Anda mendengarkan dengan saksama dan berpikir sebelum menjawab.',
          },
        ],
      },
      {
        id: 'persiapan-hari-h',
        title: 'Persiapan Hari-H Sidang',
        content: [
          {
            type: 'paragraph',
            text: 'Persiapan di hari sidang sama pentingnya dengan persiapan jangka panjang. Berikut checklist yang harus Anda lakukan di hari-H:',
          },
          {
            type: 'bullet',
            items: [
              'Datang minimal 30 menit sebelum sidang untuk menyiapkan laptop, adaptor, dan menguji proyektor',
              'Bawa cadangan presentasi di flashdisk dan juga unggah ke email/cloud storage sebagai backup',
              'Siapkan skripsi cetak minimal 3 eksemplar (untuk pembimbing dan penguji 1 dan 2) beserta lembar penilaian yang sudah ditandatangani',
              'Gunakan pakaian formal dan rapi — pakaian resmi sesuai ketentuan kampus (biasanya kemeja putih, jas hitam, celana/k rok hitam, dan sepatu tertutup)',
              'Bawa air minum — mulut kering karena nervous adalah hal wajar dan air minum bisa menjadi "alasan" untuk berjeda sejenak',
              'Matikan atau silent semua notifikasi ponsel',
              'Lakukan pemanasan suara — baca satu paragraf skripsi dengan suara keras untuk memanaskan vokal',
            ],
          },
          {
            type: 'quote',
            text: 'Tidak ada persiapan yang berlebihan untuk sidang skripsi. Lebih baik Anda terlalu siap dan mendapat pertanyaan yang mudah, daripada kurang siap dan mendapat pertanyaan yang di luar dugaan.',
          attribution: 'Tips dari seorang dosen penguji senior',
          },
        ],
      },
      {
        id: 'kelola-emosi',
        title: 'Mengelola Kecemasan dan Emosi Selama Sidang',
        content: [
          {
            type: 'paragraph',
            text: 'Rasa nervous sebelum sidang adalah hal yang sangat wajar. Bahkan dosen profesor pun merasakan gugup ketika presentasi di depan audiens baru. Yang membedakan adalah bagaimana Anda mengelola kecemasan tersebut agar tidak mengganggu performa Anda.',
          },
          {
            type: 'paragraph',
            text: 'Teknik pernapasan 4-7-8 sangat efektif untuk menenangkan diri sebelum sidang dimulai: hirup napas melalui hidung selama 4 detik, tahan selama 7 detik, lalu hembuskan melalui mulut selama 8 detik. Ulangi 3-4 kali. Teknik ini mengaktifkan sistem parasimpatik yang bertanggung jawab untuk relaksasi tubuh.',
          },
          {
            type: 'paragraph',
            text: 'Selama presentasi, fokus pada materi dan pesan yang ingin Anda sampaikan, bukan pada penilaian dosen. Bayangkan Anda sedang "berbagi" temuan menarik dengan rekan sejawat, bukan "diperiksa" oleh otoritas. Perubahan mindset ini sederhana namun sangat powerful dalam mengurangi kecemasan.',
          },
          {
            type: 'tip',
            text: 'Jika Anda membuat kesalahan selama presentasi (salah ucap, lupa poin, dll.), jangan berhenti atau menunjukkan kepanikan. Ambil napas, senyum ringan, dan lanjutkan. Dosen penguji jauh lebih menghargai mahasiswa yang bisa mengelola kesalahan dengan elegan dibanding yang sempurna tapi kaku.',
          },
        ],
      },
      {
        id: 'kesimpulan-sidang',
        title: 'Penutup: Kesuksesan Sidang Dimulai dari Persiapan',
        content: [
          {
            type: 'paragraph',
            text: 'Sidang skripsi bukan momen yang harus ditakuti, melainkan momen yang harus diantisipasi. Ini adalah kesempatan Anda untuk menunjukkan kepada dunia akademik bahwa Anda layak menyandang gelar sarjana. Dengan persiapan presentasi yang matang, pemahaman mendalam tentang setiap aspek penelitian, dan pengelolaan emosi yang baik, Anda akan mampu melewati sidang dengan hasil yang memuaskan.',
          },
          {
            type: 'paragraph',
            text: 'Ingat, dosen penguji bukan musuh Anda. Mereka ingin melihat Anda berhasil karena keberhasilan mahasiswa juga mencerminkan kualitas pembimbingan mereka. Berikan yang terbaik, percaya pada proses yang sudah Anda lalui, dan yakin bahwa kerja keras Anda selama ini tidak akan sia-sia. Selamat bersidang!',
          },
        ],
      },
    ],
  },
];