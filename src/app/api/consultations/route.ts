import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const VALID_TYPES = [
  "Proposal",
  "Bab 1-5",
  "Olah Data",
  "Proofreading",
  "Sidang",
  "Jurnal Internasional",
];

const createConsultationSchema = z.object({
  userId: z.string().min(1, "User ID wajib diisi"),
  topic: z.string().min(3, "Topik minimal 3 karakter"),
  type: z.string().min(1, "Tipe konsultasi wajib diisi"),
  description: z.string().optional(),
  scheduledAt: z.string().optional(),
  price: z.number().min(0).optional(),
});

// POST - Buat permintaan konsultasi baru
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createConsultationSchema.parse(body);

    // Validasi tipe konsultasi
    if (!VALID_TYPES.includes(parsed.type)) {
      return NextResponse.json(
        {
          success: false,
          error: `Tipe konsultasi tidak valid. Pilihan: ${VALID_TYPES.join(", ")}`,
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

    const consultation = await db.consultation.create({
      data: {
        userId: parsed.userId,
        topic: parsed.topic,
        type: parsed.type,
        description: parsed.description || null,
        scheduledAt: parsed.scheduledAt
          ? new Date(parsed.scheduledAt)
          : null,
        price: parsed.price || 0,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            university: true,
            major: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: consultation,
        message: "Permintaan konsultasi berhasil dibuat! Tim kami akan segera menghubungi Anda.",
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

    console.error("Create consultation error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal membuat permintaan konsultasi" },
      { status: 500 }
    );
  }
}

// GET - Ambil daftar konsultasi user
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

    const consultations = await db.consultation.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: consultations,
    });
  } catch (error) {
    console.error("Get consultations error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data konsultasi" },
      { status: 500 }
    );
  }
}