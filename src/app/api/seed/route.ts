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

    // === Seed Users ===
    // Cek apakah user admin sudah ada
    const adminExists = await db.user.findFirst({
      where: { role: "admin" },
    });

    if (!adminExists) {
      const admin = await db.user.create({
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
      results.users = 1;
      console.log("✅ Admin user created:", admin.email);
    }

    // Cek apakah user demo sudah ada
    const demoUserExists = await db.user.findFirst({
      where: { email: "demo@penaelit.com" },
    });

    if (!demoUserExists) {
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

      // Buat beberapa sample order untuk user demo
      const seededTemplates = await db.template.findMany({
        take: 2,
      });

      if (seededTemplates.length > 0) {
        await db.order.createMany({
          data: [
            {
              userId: demoUser.id,
              templateId: seededTemplates[0]?.id,
              amount: 149000,
              status: "completed",
              paymentMethod: "bank_transfer",
              paidAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            },
            {
              userId: demoUser.id,
              templateId: seededTemplates[1]?.id,
              amount: 249000,
              status: "paid",
              paymentMethod: "ewallet",
              paidAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            },
          ],
        });
      }

      // Buat sample konsultasi
      await db.consultation.create({
        data: {
          userId: demoUser.id,
          topic: "Bantuan Analisis Data SPSS",
          type: "Olah Data",
          description:
            "Saya butuh bantuan untuk olah data penelitian kuantitatif menggunakan SPSS. Data sudah siap, perlu bantuan uji validitas, reliabilitas, dan regresi.",
          status: "completed",
          price: 1000000,
          scheduledAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          notes: "Data berhasil dianalisis. Hasil uji validitas dan reliabilitas sudah ok.",
        },
      });

      results.users = (results.users || 0) + 1;
      console.log("✅ Demo user created:", demoUser.email);
    }

    // Buat user tambahan untuk data demo
    const additionalUsers = [
      {
        name: "Anisa Rahma",
        email: "anisa@mahasiswa.ac.id",
        password: demoHash("anisa123"),
        university: "Universitas Indonesia",
        major: "Manajemen",
        isOnboarded: true,
      },
      {
        name: "Budi Santoso",
        email: "budi@mahasiswa.ac.id",
        password: demoHash("budi123"),
        university: "Institut Teknologi Bandung",
        major: "Teknik Informatika",
        isOnboarded: true,
      },
      {
        name: "Cindy Wijaya",
        email: "cindy@mahasiswa.ac.id",
        password: demoHash("cindy123"),
        university: "Universitas Gadjah Mada",
        major: "Psikologi",
        isOnboarded: true,
      },
    ];

    for (const userData of additionalUsers) {
      const exists = await db.user.findFirst({
        where: { email: userData.email },
      });
      if (!exists) {
        await db.user.create({ data: userData });
        results.users = (results.users || 0) + 1;
      }
    }

    // === Seed Templates ===
    const existingTemplateCount = await db.template.count();
    if (existingTemplateCount === 0) {
      const templateData = TEMPLATES_DATA.map((t) => ({
        id: t.id,
        title: t.title,
        description: t.description,
        category: t.category,
        major: t.major,
        specialization: t.specialization,
        university: t.university,
        format: t.format,
        price: t.price,
        samplePages: t.samplePages,
        downloads: t.downloads,
        rating: t.rating,
        isActive: true,
      }));

      const createdTemplates = await db.template.createMany({
        data: templateData,
        skipDuplicates: true,
      });

      results.templates = createdTemplates.count;
      console.log(`✅ ${createdTemplates.count} templates created`);
    }

    // === Seed Pricing Packages ===
    const existingPricingCount = await db.pricingPackage.count();
    if (existingPricingCount === 0) {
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
        skipDuplicates: true,
      });

      results.pricingPackages = createdPricing.count;
      console.log(`✅ ${createdPricing.count} pricing packages created`);
    }

    // === Seed Site Config ===
    const siteConfigs = [
      {
        key: "site_name",
        value: "Pena Elit Akademika",
      },
      {
        key: "site_description",
        value:
          "Layanan akademik premium untuk mahasiswa Indonesia - Templat Skripsi, Konsultasi, dan AI Generator Judul",
      },
      {
        key: "site_email",
        value: "info@penaelit.com",
      },
      {
        key: "site_phone",
        value: "0812-3456-7890",
      },
      {
        key: "site_whatsapp",
        value: "6281234567890",
      },
    ];

    for (const config of siteConfigs) {
      const exists = await db.siteConfig.findUnique({
        where: { key: config.key },
      });
      if (!exists) {
        await db.siteConfig.create({ data: config });
      }
    }

    results.siteConfigs = siteConfigs.length;
    console.log(`✅ Site configs checked`);

    return NextResponse.json({
      success: true,
      data: {
        message: "Database berhasil di-seed dengan data demo!",
        results,
        details: {
          users: `Admin: admin@penaelit.com / admin123, Demo: demo@penaelit.com / demo123`,
          templates: `${TEMPLATES_DATA.length} templat dari data mock`,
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