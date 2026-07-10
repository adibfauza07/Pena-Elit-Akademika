import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET - Dashboard statistik admin
export async function GET() {
  try {
    // Ambil semua data secara paralel untuk performa
    const [
      totalUsers,
      totalTemplates,
      totalOrders,
      totalConsultations,
      totalAiGenerations,
      totalReviews,
      paidOrders,
      activeTemplates,
      recentOrders,
      recentUsers,
      ordersByStatus,
      templatesByCategory,
    ] = await Promise.all([
      // Total pengguna
      db.user.count(),

      // Total templat
      db.template.count(),

      // Total pesanan
      db.order.count(),

      // Total konsultasi
      db.consultation.count(),

      // Total AI generations
      db.aiGeneration.count(),

      // Total review
      db.review.count(),

      // Pesanan yang sudah dibayar
      db.order.findMany({
        where: { status: { in: ["paid", "completed"] } },
        select: { amount: true },
      }),

      // Templat aktif
      db.template.count({ where: { isActive: true } }),

      // 5 pesanan terbaru
      db.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, name: true, email: true } },
          template: { select: { id: true, title: true, category: true } },
        },
      }),

      // 5 user terbaru
      db.user.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          university: true,
          major: true,
          createdAt: true,
        },
      }),

      // Pesanan berdasarkan status
      db.order.groupBy({
        by: ["status"],
        _count: { status: true },
      }),

      // Templat berdasarkan kategori
      db.template.groupBy({
        by: ["category"],
        _count: { category: true },
      }),
    ]);

    // Hitung total pendapatan
    const totalRevenue = paidOrders.reduce((sum, o) => sum + o.amount, 0);

    // Konsultasi berdasarkan status
    const consultationsByStatus = await db.consultation.groupBy({
      by: ["status"],
      _count: { status: true },
    });

    return NextResponse.json({
      success: true,
      data: {
        overview: {
          totalUsers,
          totalTemplates,
          activeTemplates,
          totalOrders,
          totalConsultations,
          totalAiGenerations,
          totalReviews,
          totalRevenue,
        },
        ordersByStatus: ordersByStatus.map((item) => ({
          status: item.status,
          count: item._count.status,
        })),
        consultationsByStatus: consultationsByStatus.map((item) => ({
          status: item.status,
          count: item._count.status,
        })),
        templatesByCategory: templatesByCategory.map((item) => ({
          category: item.category,
          count: item._count.category,
        })),
        recent: {
          orders: recentOrders,
          users: recentUsers,
        },
      },
    });
  } catch (error) {
    console.error("Get admin stats error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil statistik dashboard" },
      { status: 500 }
    );
  }
}