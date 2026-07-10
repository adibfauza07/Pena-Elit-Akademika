import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const createOrderSchema = z.object({
  userId: z.string().min(1, "User ID wajib diisi"),
  templateId: z.string().optional(),
  amount: z.number().positive("Jumlah harus lebih dari 0"),
  paymentMethod: z.string().min(1, "Metode pembayaran wajib diisi"),
});

const VALID_PAYMENT_METHODS = [
  "bank_transfer",
  "ewallet",
  "qris",
  "cod",
  "other",
];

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

    const order = await db.order.create({
      data: {
        userId: parsed.userId,
        templateId: parsed.templateId || null,
        amount: parsed.amount,
        paymentMethod: parsed.paymentMethod,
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