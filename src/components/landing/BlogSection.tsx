'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { ArrowRight, Clock, BookOpen, Diamond } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

interface Article {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  gradient: string;
  accentClass: string;
  accentText: string;
  badgeText: string;
  hoverBorder: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: '10 Tips Menulis Bab 1 Skripsi yang Membuat Dosen Pemberi Nilai A',
    category: 'Tips Skripsi',
    excerpt:
      'Pelajari teknik menulis latar belakang, rumusan masalah, dan tujuan penelitian yang persuasif dan akademis...',
    author: 'Dr. Rina Wijaya',
    date: '15 Jun 2025',
    readTime: '5 min baca',
    gradient: 'from-teal-600 via-teal-500 to-teal-300',
    accentClass: 'bg-teal',
    accentText: 'text-teal',
    badgeText: 'text-teal-dark',
    hoverBorder: 'hover:border-teal/60',
  },
  {
    id: 2,
    title: 'Panduan Lengkap Olah Data SPSS untuk Pemula',
    category: 'Panduan Akademik',
    excerpt:
      'Dari input data hingga interpretasi output SPSS. Panduan step-by-step dengan contoh kasus nyata...',
    author: 'Prof. Ahmad Fauzi',
    date: '10 Jun 2025',
    readTime: '8 min baca',
    gradient: 'from-amber-600 via-yellow-500 to-gold-light',
    accentClass: 'bg-gold',
    accentText: 'text-gold',
    badgeText: 'text-gold-dark',
    hoverBorder: 'hover:border-gold/60',
  },
  {
    id: 3,
    title: 'Cara Menyiapkan Sidang Skripsi: Dari Presentasi Hingga Q&A',
    category: 'Karier & Pengembangan',
    excerpt:
      'Tips persiapan slide, latihan presentasi, dan strategi menjawab pertanyaan dosen penguji dengan percaya diri...',
    author: 'M. Hasbi Ashidiqi',
    date: '5 Jun 2025',
    readTime: '6 min baca',
    gradient: 'from-emerald-600 via-emerald-500 to-emerald-300',
    accentClass: 'bg-emerald-500',
    accentText: 'text-emerald-600',
    badgeText: 'text-emerald-700',
    hoverBorder: 'hover:border-emerald-400/60',
  },
];

export function BlogSection() {
  const mounted = useMotionMounted();
  const { setView, setSelectedArticleId } = useAppStore();

  const handleArticleClick = (id: number) => {
    setSelectedArticleId(id);
    setView('blog-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden" data-blog-section>
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #2D3748 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Decorative gradient orbs */}
      <div className="absolute top-10 right-0 w-72 h-72 rounded-full bg-teal/[0.03] blur-3xl" />
      <div className="absolute bottom-10 left-0 w-64 h-64 rounded-full bg-gold/[0.03] blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 lg:mb-16">
          <motion.div
            initial={mounted ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-teal/40" />
              <Diamond className="w-3.5 h-3.5 text-gold/60" />
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-teal/40" />
            </div>
          </motion.div>
          <motion.h2
            initial={mounted ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider"
          >
            Artikel & Tips Akademik
          </motion.h2>
          <motion.p
            initial={mounted ? { opacity: 0, y: 15 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            Panduan terbaru untuk sukses di dunia akademik
          </motion.p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {articles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={mounted ? { opacity: 0, y: 30 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <div
                className="relative group h-full cursor-pointer"
                onClick={() => handleArticleClick(article.id)}
                data-blog-card
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleArticleClick(article.id); } }}
              >
                {/* Gradient border hint on hover */}
                <div
                  className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-transparent via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 ${
                    i === 0
                      ? 'group-hover:from-teal/30 group-hover:to-teal/10'
                      : i === 1
                        ? 'group-hover:from-gold/30 group-hover:to-gold/10'
                        : 'group-hover:from-emerald-400/30 group-hover:to-emerald-400/10'
                  }`}
                />
                <Card
                  className={`relative bg-white h-full border border-border/40 rounded-2xl overflow-hidden transition-all duration-500 shadow-sm ${article.hoverBorder} group-hover:shadow-2xl group-hover:shadow-charcoal/[0.08] group-hover:-translate-y-2`}
                >
                  {/* Thumbnail placeholder with gradient */}
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${article.gradient} opacity-90`}
                    />
                    {/* Decorative overlay pattern */}
                    <div
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle, white 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                    {/* Subtle book icon watermark */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="w-16 h-16 text-white/20" />
                    </div>
                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`inline-flex items-center bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold ${article.badgeText}`}
                      >
                        {article.category}
                      </span>
                    </div>
                    {/* Read time badge */}
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 text-[11px] font-medium text-charcoal-light">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-5 sm:p-6 flex flex-col flex-1">
                    {/* Title */}
                    <h3 className="font-serif text-lg font-bold text-charcoal leading-snug mb-3 line-clamp-2 group-hover:text-teal-dark transition-colors duration-300">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-2">
                      {article.excerpt}
                    </p>

                    {/* Author & Date */}
                    <div className="mt-auto pt-4 border-t border-border/30 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        {/* Author avatar placeholder */}
                        <div
                          className={`w-8 h-8 rounded-full bg-gradient-to-br ${article.gradient} flex items-center justify-center shrink-0`}
                        >
                          <span className="text-white text-xs font-bold">
                            {article.author
                              .split(' ')
                              .filter((_, idx) => idx === 0 || idx === 1)
                              .map((n) => n[0])
                              .join('')}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-charcoal truncate">
                            {article.author}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            {article.date}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Read more link */}
                    <span
                      className={`inline-flex items-center gap-1.5 mt-4 text-sm font-semibold ${article.accentText} group-hover:underline underline-offset-4 transition-all duration-300 group/link`}
                    >
                      Baca Selengkapnya
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-300" />
                    </span>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 lg:mt-14"
        >
          <Button
            variant="outline"
            className="border-teal/40 text-teal hover:bg-teal hover:text-white hover:border-teal font-semibold px-8 py-5 rounded-xl shadow-md shadow-teal/10 hover:shadow-lg hover:shadow-teal/20 transition-all duration-300 hover:scale-[1.02] group w-full sm:w-auto"
          >
            Lihat Semua Artikel
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}