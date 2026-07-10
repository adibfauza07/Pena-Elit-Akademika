import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET - Ambil semua pengguna (admin only)
export async function GET() {
  try {
    const users = await db.user.findMany({
      orderBy: { createdAt: "desc" },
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
        _count: {
          select: {
            orders: true,
            consultations: true,
            aiGenerations: true,
            reviews: true,
          },
        },
      },
    });

    const totalUsers = users.length;
    const adminCount = users.filter((u) => u.role === "admin").length;
    const onboardedCount = users.filter((u) => u.isOnboarded).length;

    return NextResponse.json({
      success: true,
      data: {
        users,
        summary: {
          total: totalUsers,
          admins: adminCount,
          onboarded: onboardedCount,
          newThisMonth: users.filter((u) => {
            const now = new Date();
            const thirtyDaysAgo = new Date(
              now.getTime() - 30 * 24 * 60 * 60 * 1000
            );
            return new Date(u.createdAt) >= thirtyDaysAgo;
          }).length,
        },
      },
    });
  } catch (error) {
    console.error("Get admin users error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data pengguna" },
      { status: 500 }
    );
  }
}