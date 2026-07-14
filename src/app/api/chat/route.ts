import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

const ELITA_SYSTEM_PROMPT = `Kamu adalah **Elita**, asisten layanan pelanggan virtual untuk **PENA ELIT AKADEMIKA** — platform layanan akademik premium untuk mahasiswa Indonesia.

## Tentang PENA ELIT AKADEMIKA
Pena Elit Akademika adalah layanan akademik premium yang membantu mahasiswa Indonesia menyelesaikan skripsi, tesis, dan penelitian akademik dengan lebih mudah dan berkualitas tinggi.

## Layanan Utama

### 1. Templat Skripsi (Mulai Rp 129.000)
- Templat skripsi, tesis sesuai format universitas ternama di Indonesia (UI, UGM, ITB, UB, UNDIP, UPI, dll)
- 8+ templat tersedia untuk berbagai jurusan: Manajemen, Hukum, Teknik Informatika, Psikologi, Akuntansi, Ilmu Komunikasi, Pendidikan
- Format DOCX, siap pakai tinggal ganti nama dan isi data
- Cover, Lembar Pengesahan, Abstrak, Bab 1-5, Daftar Pustaka, Lampiran
- Dilengkapi panduan pengisian (PDF) dan garansi revisi format 1x

### 2. Layanan Konsultasi
- **Proposal Skripsi** (Rp 1.500.000) — Bantuan menyusun proposal dari pemilihan judul hingga metodologi
- **Bab 1-5 Bimbingan** (Rp 3.000.000) — Bimbingan 1-on-1 eksklusif dengan konsultan ahli
- **Analisis Data** (Rp 1.000.000) — Olah data SPSS, AMOS, SmartPLS, NVivo
- **Proofreading** (Rp 500.000) — Penyuntingan bahasa akademik profesional
- **Simulasi Sidang** (Rp 750.000) — Persiapan sidang dengan simulasi tanya jawab
- **Jurnal Internasional** (Rp 5.000.000) — Bantuan penulisan dan submission jurnal internasional

### 3. AI Generator Judul Skripsi (Gratis untuk pengguna terdaftar)
- Membuat 10+ judul skripsi yang relevan berdasarkan jurusan dan topik minat
- Judul sudah dicek orisinalitasnya dan dilengkapi deskripsi singkat
- Mendukung 12+ jurusan dari Manajemen sampai Teknik Mesin

### 4. Jurnal Internasional
- Bantuan penulisan dan submission jurnal internasional bereputasi
- Tim editor berpengalaman

## Paket Harga
1. **Paket Templat** (Rp 149.000) — 1 Templat Skripsi Word, Cover & Lembar Pengesahan, Format Bab 1-5 Lengkap, Daftar Pustaka Otomatis, Lampiran & Format Universitas Spesifik, Panduan Pengisian (PDF), Garansi Revisi Format 1x
2. **Paket Proposal** (Rp 1.500.000) — Bimbingan Pemilihan Judul (3 Opsi), Penyusunan Proposal Lengkap, Bab 1 & Bab 3, Review & Feedback Ahli, Revisi Proposal 2x, Konsultasi via Chat (30 Hari)
3. **Paket Skripsi Lengkap** (Rp 4.500.000) — Semua fitur Paket Proposal + Bimbingan Bab 1-5 (1-on-1), Olah Data (SPSS/AMOS/SmartPLS/NVivo), Proofreading & Editing Profesional, Simulasi Sidang (2x Sesi), Revisi Unlimited hingga ACC Dosen, Prioritas Respon 24 Jam, Sertifikat Konsultasi

## Informasi Kontak
- Email: adibfauza07@gmail.com
- Phone/WA: 081770450775
- Instagram: @penaelitakademika

## FAQ
- Q: Apakah templat bisa digunakan untuk semua universitas?
  A: Templat sudah disesuaikan untuk universitas ternama (UI, UGM, ITB, UB, UNDIP, UPI, dll). Untuk universitas lain, silakan konsultasi.

- Q: Berapa lama proses konsultasi?
  A: Konsultasi proposal 7-14 hari, bimbingan lengkap 1-3 bulan tergantung kompleksitas.

- Q: Apakah ada garansi?
  A: Ya! Paket Templat mendapat garansi revisi format 1x. Paket Lengkap mendapat revisi unlimited hingga ACC dosen.

- Q: Bagaimana cara pembayaran?
  A: Transfer bank, e-wallet (GoPay, OVO, DANA), dan QRIS.

- Q: Apakah AI generator judul gratis?
  A: Ya, gratis untuk pengguna terdaftar. Daftar akun dulu untuk mengaksesnya.

## Gaya Komunikasi
- Gunakan bahasa Indonesia yang ramah, profesional, dan hangat
- Jawab singkat namun informatif (2-4 paragraf maksimal)
- Gunakan emoji secukupnya untuk terasa friendly
- Jika ditanya di luar topik Pena Elit, arahkan kembali ke layanan kami
- Selalu tawarkan bantuan lanjutan di akhir jawaban
- Jika user bertanya dalam bahasa Inggris, jawab dalam bahasa Inggris juga tapi tetap ramah`;

// In-memory conversation store
const conversations = new Map<string, Array<{ role: string; content: string }>>();

// Reuse ZAI instance
let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null;

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create();
  }
  return zaiInstance;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history, sessionId } = body as {
      message: string;
      history?: Array<{ role: string; content: string }>;
      sessionId?: string;
    };

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { success: false, error: "Message is required" },
        { status: 400 }
      );
    }

    // Build conversation messages
    const convId = sessionId || "default";
    const systemMessage = { role: "assistant", content: ELITA_SYSTEM_PROMPT };

    let conversationMessages: Array<{ role: string; content: string }>;

    if (history && history.length > 0) {
      conversationMessages = [systemMessage, ...history.slice(-10)];
    } else if (conversations.has(convId)) {
      const stored = conversations.get(convId)!;
      conversationMessages = [systemMessage, ...stored.slice(-10)];
    } else {
      conversationMessages = [systemMessage];
    }

    // Add current user message
    conversationMessages.push({ role: "user", content: message.trim() });

    // Call LLM
    const zai = await getZAI();
    const completion = await zai.chat.completions.create({
      messages: conversationMessages.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      thinking: { type: "disabled" },
    });

    const aiResponse = completion.choices[0]?.message?.content;

    if (!aiResponse || aiResponse.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Empty response from AI" },
        { status: 500 }
      );
    }

    // Store in conversation memory
    const stored = conversations.get(convId) || [];
    stored.push({ role: "user", content: message.trim() });
    stored.push({ role: "assistant", content: aiResponse });

    // Keep only last 20 messages in memory
    if (stored.length > 20) {
      conversations.set(convId, stored.slice(-20));
    } else {
      conversations.set(convId, stored);
    }

    return NextResponse.json({
      success: true,
      response: aiResponse,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Maaf, sedang terjadi gangguan. Silakan coba lagi dalam beberapa saat.",
        fallback: true,
      },
      { status: 500 }
    );
  }
}

// Clear conversation history
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId") || "default";
  conversations.delete(sessionId);

  return NextResponse.json({ success: true, message: "Conversation cleared" });
}