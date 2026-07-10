import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const updateProfileSchema = z.object({
  userId: z.string().min(1, "User ID wajib diisi"),
  name: z.string().optional(),
  university: z.string().optional(),
  major: z.string().optional(),
  phone: z.string().optional(),
  bio: z.string().optional(),
  avatar: z.string().optional(),
});

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = updateProfileSchema.parse(body);

    const { userId, ...updateData } = parsed;

    // Hapus field yang undefined/null agar tidak diupdate
    const dataToUpdate: Record<string, string | null> = {};
    for (const [key, value] of Object.entries(updateData)) {
      if (value !== undefined && value !== null && value !== "") {
        dataToUpdate[key] = value;
      }
    }

    // Jika ada update, tandai isOnboarded = true
    if (Object.keys(dataToUpdate).length > 0) {
      dataToUpdate.isOnboarded = true;
    }

    const user = await db.user.update({
      where: { id: userId },
      data: dataToUpdate,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        university: true,
        major: true,
        phone: true,
        avatar: true,
        bio: true,
        isOnboarded: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: user,
      message: "Profil berhasil diperbarui!",
    });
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

    console.error("Update profile error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui profil" },
      { status: 500 }
    );
  }
}