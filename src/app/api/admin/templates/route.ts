import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const VALID_CATEGORIES = ["Skripsi", "Tesis", "Disertasi"];

const createTemplateSchema = z.object({
  title: z.string().min(5, "Judul minimal 5 karakter"),
  description: z.string().optional(),
  category: z.string().min(1, "Kategori wajib diisi"),
  major: z.string().min(2, "Jurusan wajib diisi"),
  specialization: z.string().optional(),
  university: z.string().optional(),
  format: z.string().default("DOCX"),
  coverImage: z.string().optional(),
  price: z.number().min(0).default(0),
  fileUrl: z.string().optional(),
  samplePages: z.number().int().min(0).default(50),
  isActive: z.boolean().default(true),
});

const updateTemplateSchema = z.object({
  id: z.string().min(1, "ID wajib diisi"),
  title: z.string().min(5).optional(),
  description: z.string().optional(),
  category: z.string().min(1).optional(),
  major: z.string().min(2).optional(),
  specialization: z.string().optional(),
  university: z.string().optional(),
  format: z.string().optional(),
  coverImage: z.string().optional(),
  price: z.number().min(0).optional(),
  fileUrl: z.string().optional(),
  samplePages: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

// GET - Ambil semua templat (admin, termasuk non-aktif)
export async function GET() {
  try {
    const templates = await db.template.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: {
            orders: true,
            reviews: true,
          },
        },
      },
    });

    const totalTemplates = templates.length;
    const activeTemplates = templates.filter((t) => t.isActive).length;

    return NextResponse.json({
      success: true,
      data: {
        templates,
        summary: {
          total: totalTemplates,
          active: activeTemplates,
          inactive: totalTemplates - activeTemplates,
        },
      },
    });
  } catch (error) {
    console.error("Get admin templates error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data templat" },
      { status: 500 }
    );
  }
}

// POST - Buat templat baru
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createTemplateSchema.parse(body);

    if (!VALID_CATEGORIES.includes(parsed.category)) {
      return NextResponse.json(
        {
          success: false,
          error: `Kategori tidak valid. Pilihan: ${VALID_CATEGORIES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    const template = await db.template.create({
      data: {
        title: parsed.title,
        description: parsed.description || null,
        category: parsed.category,
        major: parsed.major,
        specialization: parsed.specialization || null,
        university: parsed.university || null,
        format: parsed.format,
        coverImage: parsed.coverImage || null,
        price: parsed.price,
        fileUrl: parsed.fileUrl || null,
        samplePages: parsed.samplePages,
        isActive: parsed.isActive,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: template,
        message: "Templat berhasil dibuat!",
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

    console.error("Create template error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal membuat templat" },
      { status: 500 }
    );
  }
}

// PUT - Update templat
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = updateTemplateSchema.parse(body);

    const { id, ...updateData } = parsed;

    // Cek apakah templat ada
    const existing = await db.template.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Templat tidak ditemukan" },
        { status: 404 }
      );
    }

    const template = await db.template.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      data: template,
      message: "Templat berhasil diperbarui!",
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

    console.error("Update template error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui templat" },
      { status: 500 }
    );
  }
}

// DELETE - Hapus templat
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Parameter id wajib diisi" },
        { status: 400 }
      );
    }

    // Cek apakah templat ada
    const existing = await db.template.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Templat tidak ditemukan" },
        { status: 404 }
      );
    }

    // Soft delete - set isActive = false
    const template = await db.template.update({
      where: { id },
      data: { isActive: false },
    });

    return NextResponse.json({
      success: true,
      data: template,
      message: "Templat berhasil dinonaktifkan!",
    });
  } catch (error) {
    console.error("Delete template error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus templat" },
      { status: 500 }
    );
  }
}