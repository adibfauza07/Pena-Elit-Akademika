import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const simulateSchema = z.object({
  orderId: z.string().min(1, "Order ID wajib diisi"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = simulateSchema.parse(body);

    const order = await db.order.findUnique({
      where: { id: parsed.orderId },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, error: "Pesanan tidak ditemukan" },
        { status: 404 }
      );
    }

    if (order.status !== "pending") {
      return NextResponse.json(
        { success: false, error: `Pesanan sudah dalam status: ${order.status}` },
        { status: 400 }
      );
    }

    const now = new Date();

    // Update order to paid + completed in a single transaction
    await db.order.update({
      where: { id: parsed.orderId },
      data: {
        status: "paid",
        paidAt: now,
      },
    });

    return NextResponse.json({
      success: true,
      status: "paid",
      message: "Pembayaran berhasil dikonfirmasi! Pesanan sedang diproses.",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Validasi gagal", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Simulate payment error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memproses simulasi pembayaran" },
      { status: 500 }
    );
  }
}