import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { TEMPLATES_DATA } from "@/data/mock-data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Cari di database
    const template = await db.template.findUnique({
      where: { id },
      include: {
        reviews: {
          where: { isApproved: true },
          take: 10,
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (template) {
      return NextResponse.json({
        success: true,
        data: template,
        source: "database",
      });
    }

    // Jika tidak ditemukan di database, cek data mock
    const mockTemplate = TEMPLATES_DATA.find((t) => t.id === id);
    if (mockTemplate) {
      return NextResponse.json({
        success: true,
        data: { ...mockTemplate, reviews: [] },
        source: "mock",
      });
    }

    return NextResponse.json(
      { success: false, error: "Templat tidak ditemukan" },
      { status: 404 }
    );
  } catch (error) {
    console.error("Get template detail error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil detail templat" },
      { status: 500 }
    );
  }
}