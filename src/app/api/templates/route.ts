import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { TEMPLATES_DATA } from "@/data/mock-data";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const major = searchParams.get("major");
    const university = searchParams.get("university");
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "12", 10);

    const where: Record<string, unknown> = { isActive: true };

    if (category) {
      where.category = category;
    }
    if (major) {
      where.major = major;
    }
    if (university) {
      where.university = university;
    }
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
        { major: { contains: search } },
      ];
    }

    // Ambil data dari database
    const total = await db.template.count({ where });
    const templates = await db.template.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    // Jika database kosong, gunakan data mock
    if (total === 0 && !category && !major && !university && !search) {
      const filteredMock = TEMPLATES_DATA;
      const mockTotal = filteredMock.length;
      const mockPaged = filteredMock.slice(
        (page - 1) * limit,
        page * limit
      );

      return NextResponse.json({
        success: true,
        data: {
          templates: mockPaged,
          pagination: {
            total: mockTotal,
            page,
            limit,
            totalPages: Math.ceil(mockTotal / limit),
          },
          source: "mock",
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        templates,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
        source: "database",
      },
    });
  } catch (error) {
    console.error("Get templates error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data templat" },
      { status: 500 }
    );
  }
}