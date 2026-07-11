import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { TEMPLATES_DATA, PRICING_DATA, CONSULTATION_TYPES } from "@/data/mock-data";

// DEMO ONLY: plaintext password hashing
function demoHash(password: string): string {
  return `demo_hash_${password}`;
}

export async function POST() {
  try {
    const results: Record<string, number> = {};

    // ============================================
    // STEP 1: Delete all existing data (reverse FK order)
    // ============================================
    console.log("🗑️  Clearing existing data...");

    await db.order.deleteMany();
    await db.review.deleteMany();
    await db.consultation.deleteMany();
    await db.aiGeneration.deleteMany();
    await db.template.deleteMany();
    await db.pricingPackage.deleteMany();
    await db.siteConfig.deleteMany();
    await db.user.deleteMany();

    console.log("✅ All existing data cleared");

    // ============================================
    // STEP 2: Seed Users (2 users: 1 admin, 1 regular)
    // ============================================
    console.log("👤 Seeding users...");

    const adminUser = await db.user.create({
      data: {
        name: "Admin Pena Elit",
        email: "admin@penaelit.com",
        password: demoHash("admin123"),
        role: "admin",
        university: "Universitas Indonesia",
        major: "Manajemen",
        phone: "081234567890",
        bio: "Administrator Pena Elit Akademika",
        isOnboarded: true,
      },
    });

    const demoUser = await db.user.create({
      data: {
        name: "Mahasiswa Demo",
        email: "demo@penaelit.com",
        password: demoHash("demo123"),
        role: "user",
        university: "Universitas Gadjah Mada",
        major: "Teknik Informatika",
        phone: "081298765432",
        bio: "Akun demo untuk mahasiswa",
        isOnboarded: true,
      },
    });

    results.users = 2;
    console.log("✅ 2 users created");

    // ============================================
    // STEP 3: Seed Templates (8 from mock data)
    // ============================================
    console.log("📄 Seeding templates...");

    const templateData = TEMPLATES_DATA.map((t) => ({
      id: t.id,
      title: t.title,
      description: t.description,
      category: t.category,
      major: t.major,
      specialization: t.specialization,
      university: t.university,
      format: t.format,
      coverImage: t.coverImage || null,
      price: t.price,
      samplePages: t.samplePages,
      downloads: t.downloads,
      rating: t.rating,
      isActive: true,
    }));

    const createdTemplates = await db.template.createMany({
      data: templateData,
    });

    results.templates = createdTemplates.count;
    console.log(`✅ ${createdTemplates.count} templates created`);

    // Fetch all templates to get their DB IDs for linking
    const allTemplates = await db.template.findMany();
    const tplMap = new Map(allTemplates.map((t) => [t.id, t]));

    // ============================================
    // STEP 4: Seed Pricing Packages (3 from mock data)
    // ============================================
    console.log("💰 Seeding pricing packages...");

    const pricingData = PRICING_DATA.map((p, index) => ({
      name: p.name,
      description: p.description,
      price: p.price,
      features: JSON.stringify(p.features),
      isPopular: p.isPopular,
      sortOrder: index,
      isActive: true,
    }));

    const createdPricing = await db.pricingPackage.createMany({
      data: pricingData,
    });

    results.pricingPackages = createdPricing.count;
    console.log(`✅ ${createdPricing.count} pricing packages created`);

    // ============================================
    // STEP 5: Seed Orders (6 demo orders for demo user)
    // ============================================
    console.log("🛒 Seeding orders...");

    const now = Date.now();
    const DAY = 24 * 60 * 60 * 1000;

    const ordersData = [
      {
        userId: demoUser.id,
        templateId: allTemplates[0]?.id,
        amount: 149000,
        status: "completed",
        paymentMethod: "bank_transfer",
        paidAt: new Date(now - 21 * DAY),
      },
      {
        userId: demoUser.id,
        templateId: allTemplates[1]?.id,
        amount: 149000,
        status: "completed",
        paymentMethod: "ewallet",
        paidAt: new Date(now - 14 * DAY),
      },
      {
        userId: demoUser.id,
        templateId: allTemplates[2]?.id,
        amount: 179000,
        status: "paid",
        paymentMethod: "bank_transfer",
        paidAt: new Date(now - 5 * DAY),
      },
      {
        userId: demoUser.id,
        templateId: allTemplates[3]?.id,
        amount: 149000,
        status: "pending",
        paymentMethod: null,
        paidAt: null,
      },
      {
        userId: demoUser.id,
        templateId: allTemplates[4]?.id,
        amount: 149000,
        status: "cancelled",
        paymentMethod: null,
        paidAt: null,
      },
      {
        userId: demoUser.id,
        templateId: allTemplates[5]?.id,
        amount: 249000,
        status: "completed",
        paymentMethod: "qris",
        paidAt: new Date(now - 3 * DAY),
      },
    ];

    const createdOrders = await db.order.createMany({
      data: ordersData,
    });

    results.orders = createdOrders.count;
    console.log(`✅ ${createdOrders.count} orders created`);

    // ============================================
    // STEP 6: Seed Consultations (4 demo consultations)
    // ============================================
    console.log("📋 Seeding consultations...");

    const consultationsData = [
      {
        userId: demoUser.id,
        topic: "Bantuan Analisis Data SPSS",
        type: "Olah Data",
        description:
          "Saya butuh bantuan untuk olah data penelitian kuantitatif menggunakan SPSS. Data sudah siap, perlu bantuan uji validitas, reliabilitas, dan regresi.",
        status: "completed",
        price: 1000000,
        scheduledAt: new Date(now - 10 * DAY),
        completedAt: new Date(now - 8 * DAY),
        notes:
          "Data berhasil dianalisis. Hasil uji validitas dan reliabilitas sudah ok.",
      },
      {
        userId: demoUser.id,
        topic: "Review Proposal Bab 1 dan 3",
        type: "Proposal Skripsi",
        description:
          "Mohon review proposal skripsi saya untuk Bab 1 (Pendahuluan) dan Bab 3 (Metodologi Penelitian). Fokus pada rumusan masalah dan metode yang digunakan.",
        status: "completed",
        price: 1500000,
        scheduledAt: new Date(now - 15 * DAY),
        completedAt: new Date(now - 13 * DAY),
        notes:
          "Proposal sudah direview. Beberapa saran perbaikan pada rumusan masalah dan kerangka konseptual.",
      },
      {
        userId: demoUser.id,
        topic: "Proofreading Bab 4 dan 5",
        type: "Proofreading",
        description:
          "Saya perlu proofreading untuk Bab 4 (Hasil Penelitian) dan Bab 5 (Pembahasan) skripsi saya. Mohon cek tata bahasa, ejaan, dan konsistensi format.",
        status: "scheduled",
        price: 500000,
        scheduledAt: new Date(now + 2 * DAY),
        completedAt: null,
        notes: null,
      },
      {
        userId: demoUser.id,
        topic: "Simulasi Sidang Akhir",
        type: "Simulasi Sidang",
        description:
          "Saya ingin mengikuti simulasi sidang untuk persiapan sidang akhir minggu depan. Mohon bantuan persiapan presentasi dan simulasi tanya jawab.",
        status: "requested",
        price: 750000,
        scheduledAt: null,
        completedAt: null,
        notes: null,
      },
    ];

    const createdConsultations = await db.consultation.createMany({
      data: consultationsData,
    });

    results.consultations = createdConsultations.count;
    console.log(`✅ ${createdConsultations.count} consultations created`);

    // ============================================
    // STEP 7: Seed AI Generations (5 demo records)
    // ============================================
    console.log("🤖 Seeding AI generations...");

    const aiGenerationsData = [
      {
        userId: demoUser.id,
        major: "Teknik Informatika",
        specialization: "Data Science",
        prompt: "Pengaruh machine learning terhadap prediksi churn pelanggan",
        result: JSON.stringify([
          "Pengaruh Algoritma Random Forest dalam Prediksi Churn Pelanggan pada Industri E-Commerce di Indonesia",
          "Analisis Perbandingan Metode Gradient Boosting dan Logistic Regression untuk Deteksi Churn Pelanggan",
          "Implementasi Deep Learning Neural Network pada Model Prediksi Customer Retention Startup Fintech",
          "Pengembangan Model Prediksi Churn Pelanggan Menggunakan Ensemble Learning dan Feature Engineering",
          "Analisis Sentimen Media Sosial dan Pengaruhnya terhadap Prediksi Churn Pelanggan Telekomunikasi",
        ]),
      },
      {
        userId: demoUser.id,
        major: "Teknik Informatika",
        specialization: "Cyber Security",
        prompt: "Keamanan siber pada sistem IoT rumah tangga",
        result: JSON.stringify([
          "Analisis Kerentanan Keamanan Sistem Internet of Things (IoT) pada Perangkat Rumah Pintar",
          "Implementasi Protokol Keamanan Blockchain untuk Perlindungan Data pada Smart Home IoT",
          "Perancangan Intrusion Detection System Berbasis Machine Learning untuk Jaringan IoT Rumah Tangga",
          "Studi Komparatif Metode Enkripsi End-to-End pada Komunikasi Perangkat IoT Smart Home",
          "Pengembangan Framework Keamanan Multi-Layer untuk Ekosistem IoT pada Hunian Residensial",
        ]),
      },
      {
        userId: demoUser.id,
        major: "Manajemen",
        specialization: "Manajemen Keuangan",
        prompt: "Dampak fintech terhadap inklusi keuangan",
        result: JSON.stringify([
          "Pengaruh Adopsi Financial Technology (Fintech) Lending terhadap Inklusi Keuangan UMKM di Jawa Barat",
          "Analisis Dampak Mobile Payment terhadap Perilaku Keuangan Mahasiswa Generasi Z di Kota Jakarta",
          "Peran Fintech Crowdfunding dalam Meningkatkan Akses Pendanaan UMKM Pasca Pandemi COVID-19",
          "Studi Efektivitas Financial Literacy Program Berbasis Aplikasi Fintech terhadap Pengelolaan Keuangan Remaja",
          "Analisis Regulasi dan Tantangan Implementasi Open Banking terhadap Inklusi Keuangan Digital di Indonesia",
        ]),
      },
      {
        userId: demoUser.id,
        major: "Psikologi",
        specialization: "Psikologi Klinis",
        prompt: "Dampak media sosial terhadap kesehatan mental remaja",
        result: JSON.stringify([
          "Pengaruh Penggunaan Media Sosial Instagram terhadap Tingkat Body Dysmorphic Disorder pada Remaja Putri",
          "Hubungan antara Fear of Missing Out (FoMO) di Media Sosial dengan Tingkat Kecemasan Sosial Remaja",
          "Efektivitas Intervensi Mindfulness Berbasis Aplikasi dalam Mengurangi Gejala Depresi Akibat Cyberbullying",
          "Analisis Peran Parental Mediation dalam Memediasi Pengaruh Screen Time Media Sosial terhadap Kualitas Tidur Remaja",
          "Studi Fenomenologi Pengalaman Social Comparison pada Remaja Pengguna TikTok dan Dampaknya terhadap Self-Esteem",
        ]),
      },
      {
        userId: demoUser.id,
        major: "Hukum",
        specialization: "Hukum Bisnis",
        prompt: "Perlindungan hukum data pribadi di era digital",
        result: JSON.stringify([
          "Analisis Implementasi Undang-Undang Pelindungan Data Pribadi terhadap Praktik Data Broker di Indonesia",
          "Perlindungan Hukum Konsumen atas Kebocoran Data Pribadi pada Platform E-Commerce: Studi Kasus",
          "Tinjauan Yuridis Penggunaan Data Biometrik oleh Perusahaan Fintech Ditinjau dari UU PDP",
          "Komparasi Regulasi Perlindungan Data Pribadi Indonesia dan GDPR Uni Eropa dalam Konteks Transaksi Digital",
          "Tanggung Jawab Hukum Platform Digital atas Penyalahgunaan Data Pribadi Pengguna oleh Pihak Ketiga",
        ]),
      },
    ];

    const createdAiGenerations = await db.aiGeneration.createMany({
      data: aiGenerationsData,
    });

    results.aiGenerations = createdAiGenerations.count;
    console.log(`✅ ${createdAiGenerations.count} AI generations created`);

    // ============================================
    // STEP 8: Seed Reviews (for demo orders)
    // ============================================
    console.log("⭐ Seeding reviews...");

    const reviewsData = [
      {
        userId: demoUser.id,
        templateId: allTemplates[0]?.id,
        rating: 5,
        comment:
          "Templatnya sangat lengkap dan sesuai format UI. Tinggal ganti nama dan isi data, langsung ACC dosen tanpa revisi format!",
        isApproved: true,
      },
      {
        userId: demoUser.id,
        templateId: allTemplates[1]?.id,
        rating: 5,
        comment:
          "Format UGM-nya akurat banget. Panduan pengisian juga sangat membantu. Recommended!",
        isApproved: true,
      },
      {
        userId: demoUser.id,
        templateId: allTemplates[2]?.id,
        rating: 5,
        comment:
          "Untuk Teknik Informatika ITB, templat ini termasuk contoh kode dan diagram UML yang sangat berguna.",
        isApproved: true,
      },
      {
        userId: demoUser.id,
        templateId: allTemplates[5]?.id,
        rating: 4,
        comment:
          "Templat tesis yang cukup baik. Contoh analisis kualitatifnya membantu, tapi bisa ditambah lagi contoh kuantitatif.",
        isApproved: true,
      },
    ];

    const createdReviews = await db.review.createMany({
      data: reviewsData,
    });

    results.reviews = createdReviews.count;
    console.log(`✅ ${createdReviews.count} reviews created`);

    // ============================================
    // STEP 9: Seed Site Config
    // ============================================
    console.log("⚙️  Seeding site configs...");

    const siteConfigs = [
      { key: "site_name", value: "Pena Elit Akademika" },
      {
        key: "site_description",
        value:
          "Layanan akademik premium untuk mahasiswa Indonesia - Templat Skripsi, Konsultasi, dan AI Generator Judul",
      },
      { key: "site_email", value: "info@penaelit.com" },
      { key: "site_phone", value: "0812-3456-7890" },
      { key: "site_whatsapp", value: "6281234567890" },
      {
        key: "site_address",
        value:
          "Jl. Akademika No. 42, Gedung Pena Elit Lt. 3, Jakarta Selatan 12345",
      },
      {
        key: "site_instagram",
        value: "@penaelitakademika",
      },
    ];

    await db.siteConfig.createMany({
      data: siteConfigs,
    });

    results.siteConfigs = siteConfigs.length;
    console.log(`✅ ${siteConfigs.length} site configs created`);

    // ============================================
    // DONE
    // ============================================
    console.log("🎉 Database seeding complete!");

    return NextResponse.json({
      success: true,
      data: {
        message: "Database berhasil di-seed dengan data demo!",
        results,
        details: {
          users: "Admin: admin@penaelit.com / admin123, Demo: demo@penaelit.com / demo123",
          templates: `${TEMPLATES_DATA.length} templat dari data mock`,
          orders: `${createdOrders.count} order demo (berbagai status)`,
          consultations: `${createdConsultations.count} konsultasi demo`,
          aiGenerations: `${createdAiGenerations.count} generasi AI demo`,
          reviews: `${createdReviews.count} review demo`,
          pricingPackages: `${PRICING_DATA.length} paket harga`,
          siteConfigs: `${siteConfigs.length} konfigurasi situs`,
        },
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal meng-seed database",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}