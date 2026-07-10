import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PENA ELIT AKADEMIKA - Jasa Skripsi Premium & Konsultasi Akademik",
  description: "Satu-satunya partner Anda untuk Templat Skripsi Siap Pakai, Konsultasi Ahli, dan Dukungan Jurnal Internasional. Lulus Tepat Waktu dengan Kualitas Elit.",
  keywords: ["jasa skripsi premium", "templat skripsi word ganti nama", "konsultan skripsi ahli", "jurnal internasional skripsi", "generator judul skripsi AI", "PENA ELIT AKADEMIKA"],
  authors: [{ name: "PENA ELIT AKADEMIKA" }],
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    title: "PENA ELIT AKADEMIKA - Jalan Pintas Menuju Kelulusan Premium",
    description: "Templat Skripsi Siap Pakai, Konsultasi Ahli, dan Dukungan Jurnal Internasional.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
          <Toaster />
          <SonnerToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}