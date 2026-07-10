import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const registerSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  university: z.string().optional(),
  major: z.string().optional(),
});

// DEMO ONLY: plaintext password storage
// In production, use bcryptjs for hashing
function hashPassword(password: string): string {
  // Simple hash for demo purposes only
  return `demo_hash_${password}`;
}

function verifyPassword(password: string, hash: string): boolean {
  return hash === `demo_hash_${password}`;
}

export { verifyPassword };

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = registerSchema.parse(body);

    // Cek apakah email sudah terdaftar
    const existingUser = await db.user.findUnique({
      where: { email: parsed.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "Email sudah terdaftar" },
        { status: 409 }
      );
    }

    const hashedPassword = hashPassword(parsed.password);

    const user = await db.user.create({
      data: {
        name: parsed.name,
        email: parsed.email,
        password: hashedPassword,
        university: parsed.university || null,
        major: parsed.major || null,
      },
    });

    // Kembalikan user tanpa password
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json(
      {
        success: true,
        data: userWithoutPassword,
        message: "Registrasi berhasil! Selamat datang di Pena Elit Akademika.",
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

    console.error("Register error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan saat registrasi" },
      { status: 500 }
    );
  }
}