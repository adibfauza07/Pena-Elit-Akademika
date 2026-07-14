import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const confirmSchema = z.object({
  orderId: z.string().min(1, "Order ID wajib diisi"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = confirmSchema.parse(body);

    const order = await db.order.findUnique({
      where: { id: parsed.orderId },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, error: "Pesanan tidak ditemukan" },
        { status: 404 }
      );
    }

    if (order.status === "paid" || order.status === "completed") {
      return NextResponse.json(
        { success: false, error: "Pesanan sudah dibayar sebelumnya" },
        { status: 400 }
      );
    }

    if (order.status === "cancelled") {
      return NextResponse.json(
        { success: false, error: "Pesanan sudah dibatalkan" },
        { status: 400 }
      );
    }

    await db.order.update({
      where: { id: parsed.orderId },
      data: {
        status: "paid",
        paidAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Pembayaran berhasil dikonfirmasi",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Validasi gagal", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Confirm payment error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengkonfirmasi pembayaran" },
      { status: 500 }
    );
  }
}