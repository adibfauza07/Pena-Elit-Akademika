import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod/v4";
import ZAI from "z-ai-web-dev-sdk";

const generateTitlesSchema = z.object({
  major: z.string().min(2, "Jurusan wajib diisi"),
  specialization: z.string().min(2, "Keminatan wajib diisi"),
  userId: z.string().optional(),
});

const SYSTEM_PROMPT = `You are an academic expert specializing in Indonesian universities. You have deep knowledge of thesis/skripsi/tesis research trends, academic conventions, and requirements across various majors in Indonesian higher education institutions. You generate creative, feasible, and original thesis titles that follow proper Indonesian academic conventions. All your responses must be in Bahasa Indonesia.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = generateTitlesSchema.parse(body);

    const { major, specialization, userId } = parsed;

    // Gunakan z-ai-web-dev-sdk untuk generate judul
    const zai = await ZAI.create();

    const userPrompt = `Generate 7 creative, feasible, and original thesis titles (judul skripsi/tesis) for:
- Jurusan/Program Studi: ${major}
- Keminatan: ${specialization}

Each title should be:
1. Researchable and specific
2. Follow Indonesian academic conventions
3. Original and not commonly overused
4. Clear methodology indication where possible

Return as a JSON array of objects with this exact format:
[{"title": "string - judul penelitian lengkap", "description": "string - penjelasan singkat tentang fokus penelitian (1-2 kalimat)", "difficulty": "mudah" | "sedang" | "sulit"}]

IMPORTANT: Return ONLY the JSON array, no markdown, no explanation, no code blocks. Just the raw JSON.`;

    const response = await zai.chat.completions.create({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
    });

    const content = response.choices?.[0]?.message?.content || "";

    // Parse response - coba ekstrak JSON dari response
    let titles: Array<{
      title: string;
      description: string;
      difficulty: string;
    }>;

    try {
      // Coba parse langsung
      titles = JSON.parse(content);
    } catch {
      // Coba ekstrak JSON dari response yang mungkin ada markdown
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        titles = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Gagal memparse respons AI");
      }
    }

    // Validasi format
    if (!Array.isArray(titles) || titles.length === 0) {
      throw new Error("Format respons tidak valid");
    }

    // Simpan ke database AiGeneration jika userId tersedia
    if (userId) {
      try {
        await db.aiGeneration.create({
          data: {
            userId,
            major,
            specialization,
            prompt: userPrompt,
            result: JSON.stringify(titles),
          },
        });
      } catch (dbError) {
        console.error("Gagal menyimpan ke database, tetapi judul tetap dikembalikan:", dbError);
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        titles,
        major,
        specialization,
        generatedAt: new Date().toISOString(),
      },
      message: `${titles.length} judul berhasil di-generate untuk ${major} - ${specialization}`,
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

    console.error("AI Generate Titles error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal menghasilkan judul. Silakan coba lagi.",
      },
      { status: 500 }
    );
  }
}