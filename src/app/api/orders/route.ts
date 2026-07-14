import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const createOrderSchema = z.object({
  userId: z.string().min(1, "User ID wajib diisi"),
  templateId: z.string().optional(),
  consultationId: z.string().optional(),
  amount: z.number().positive("Jumlah harus lebih dari 0"),
  paymentMethod: z.string().min(1, "Metode pembayaran wajib diisi"),
  paymentCategory: z.string().min(1, "Kategori pembayaran wajib diisi"),
  itemName: z.string().min(1, "Nama item wajib diisi"),
  itemType: z.string().min(1, "Tipe item wajib diisi"),
  itemDetails: z.string().optional(),
});

const VALID_PAYMENT_METHODS = [
  "qris",
  "gopay",
  "ovo",
  "dana",
  "shopeepay",
  "linkaja",
  "bca",
  "bri",
  "mandiri",
  "bni",
  "bsi",
  "permata",
  "btn",
  "danamon",
  "cimb",
  "mega",
  "panin",
  "maybank",
  "bukopin",
];

const VALID_PAYMENT_CATEGORIES = ["qris", "ewallet", "bank_transfer"] as const;

const BANK_VA_PREFIXES: Record<string, string> = {
  bca: "8810",
  bri: "1088",
  mandiri: "8900",
  bni: "8800",
  bsi: "9170",
  permata: "7210",
  btn: "20001",
  danamon: "7800",
  cimb: "8001",
  mega: "4213",
  panin: "9770",
  maybank: "8913",
  bukopin: "4410",
};

function generateRandomDigits(length: number): string {
  const digits: string[] = [];
  for (let i = 0; i < length; i++) {
    digits.push(Math.floor(Math.random() * 10).toString());
  }
  return digits.join("");
}

function generateRandomAlphanumeric(length: number): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function generateVaNumber(paymentCategory: string, paymentMethod: string): string {
  if (paymentCategory === "bank_transfer") {
    const prefix = BANK_VA_PREFIXES[paymentMethod.toLowerCase()];
    if (prefix) {
      // prefix length varies (4 for most, 5 for BTN)
      const randomLength = 14 - prefix.length;
      return prefix + generateRandomDigits(randomLength);
    }
    // Fallback: generate a generic 16-digit VA number
    return generateRandomDigits(16);
  }

  // For ewallet or qris
  return "PEA" + generateRandomAlphanumeric(12);
}

// POST - Buat pesanan baru
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createOrderSchema.parse(body);

    // Validasi metode pembayaran
    if (!VALID_PAYMENT_METHODS.includes(parsed.paymentMethod)) {
      return NextResponse.json(
        {
          success: false,
          error: `Metode pembayaran tidak valid. Pilihan: ${VALID_PAYMENT_METHODS.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // Validasi kategori pembayaran
    if (!VALID_PAYMENT_CATEGORIES.includes(parsed.paymentCategory as (typeof VALID_PAYMENT_CATEGORIES)[number])) {
      return NextResponse.json(
        {
          success: false,
          error: `Kategori pembayaran tidak valid. Pilihan: ${VALID_PAYMENT_CATEGORIES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // Cek apakah user ada
    const user = await db.user.findUnique({
      where: { id: parsed.userId },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Pengguna tidak ditemukan" },
        { status: 404 }
      );
    }

    // Jika templateId diberikan, cek apakah template ada
    if (parsed.templateId) {
      const template = await db.template.findUnique({
        where: { id: parsed.templateId },
      });
      if (!template) {
        return NextResponse.json(
          { success: false, error: "Templat tidak ditemukan" },
          { status: 404 }
        );
      }
    }

    // Jika consultationId diberikan, cek apakah konsultasi ada
    if (parsed.consultationId) {
      const consultation = await db.consultation.findUnique({
        where: { id: parsed.consultationId },
      });
      if (!consultation) {
        return NextResponse.json(
          { success: false, error: "Konsultasi tidak ditemukan" },
          { status: 404 }
        );
      }
    }

    // Generate VA number and expiry
    const vaNumber = generateVaNumber(parsed.paymentCategory, parsed.paymentMethod);
    const expiryAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now

    const order = await db.order.create({
      data: {
        userId: parsed.userId,
        templateId: parsed.templateId || null,
        consultationId: parsed.consultationId || null,
        amount: parsed.amount,
        paymentMethod: parsed.paymentMethod,
        paymentCategory: parsed.paymentCategory,
        vaNumber,
        expiryAt,
        itemName: parsed.itemName,
        itemType: parsed.itemType,
        itemDetails: parsed.itemDetails || null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        template: {
          select: {
            id: true,
            title: true,
            category: true,
            price: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: order,
        message: "Pesanan berhasil dibuat! Silakan lanjutkan pembayaran.",
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: "Validasi gagal",
          details: error.issues,
        },
        { status: 400 }
      );
    }

    console.error("Create order error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal membuat pesanan" },
      { status: 500 }
    );
  }
}

// GET - Ambil daftar pesanan user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Parameter userId wajib diisi" },
        { status: 400 }
      );
    }

    const orders = await db.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        template: {
          select: {
            id: true,
            title: true,
            category: true,
            major: true,
            university: true,
            price: true,
          },
        },
      },
    });

    // Hitung total pendapatan dari pesanan yang sudah dibayar
    const totalSpent = orders
      .filter((o) => o.status === "paid" || o.status === "completed")
      .reduce((sum, o) => sum + o.amount, 0);

    return NextResponse.json({
      success: true,
      data: {
        orders,
        summary: {
          total: orders.length,
          pending: orders.filter((o) => o.status === "pending").length,
          paid: orders.filter((o) => o.status === "paid").length,
          completed: orders.filter((o) => o.status === "completed").length,
          cancelled: orders.filter((o) => o.status === "cancelled").length,
          expired: orders.filter((o) => o.status === "expired").length,
          totalSpent,
        },
      },
    });
  } catch (error) {
    console.error("Get orders error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data pesanan" },
      { status: 500 }
    );
  }
}