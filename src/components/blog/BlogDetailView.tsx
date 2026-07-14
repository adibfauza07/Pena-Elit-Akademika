'use client';

import { useAppStore } from '@/store/app-store';
import { articles } from './article-data';
import {
  ArrowLeft,
  Clock,
  Calendar,
  Link2,
  MessageCircle,
  Share2,
  Copy,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-5 bg-teal/[0.04] border-l-4 border-l-teal rounded-r-xl p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-5 h-5 rounded-full bg-teal/10 flex items-center justify-center mt-0.5">
          <span className="text-teal text-xs font-bold">!</span>
        </div>
        <div className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

function BlockQuote({
  text,
  attribution,
}: {
  text: string;
  attribution?: string;
}) {
  return (
    <blockquote className="my-6 border-l-4 border-l-gold pl-5 sm:pl-6 py-1">
      <p className="font-serif text-base sm:text-lg italic text-charcoal/70 leading-relaxed">
        &ldquo;{text}&rdquo;
      </p>
      {attribution && (
        <footer className="mt-2 text-sm text-charcoal/50 font-medium">
          &mdash; {attribution}
        </footer>
      )}
    </blockquote>
  );
}

function renderContent(content: any[]) {
  return content.map((block, idx) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p
            key={idx}
            className="text-base text-charcoal/75 leading-relaxed mb-4"
          >
            {block.text}
          </p>
        );
      case 'heading':
        return (
          <h3
            key={idx}
            className="font-serif text-xl font-semibold text-charcoal mt-8 mb-4"
          >
            {block.text}
          </h3>
        );
      case 'bullet':
        return (
          <ul key={idx} className="my-4 space-y-2.5">
            {block.items.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-base text-charcoal/75 leading-relaxed">
                <span className="shrink-0 w-2 h-2 rounded-full bg-teal mt-2.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
      case 'numbered':
        return (
          <ol key={idx} className="my-4 space-y-2.5">
            {block.items.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-base text-charcoal/75 leading-relaxed">
                <span className="shrink-0 w-7 h-7 rounded-full bg-teal/10 text-teal text-sm font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span className="pt-0.5">{item}</span>
              </li>
            ))}
          </ol>
        );
      case 'tip':
        return <TipBox key={idx}>{block.text}</TipBox>;
      case 'quote':
        return <BlockQuote key={idx} text={block.text} attribution={block.attribution} />;
      default:
        return null;
    }
  });
}

function TableOfContents({
  sections,
  activeId,
}: {
  sections: { id: string; title: string }[];
  activeId: string | null;
}) {
  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-24">
      <h4 className="text-sm font-bold text-charcoal uppercase tracking-wider mb-4">
        Daftar Isi
      </h4>
      <ul className="space-y-1">
        {sections.map((section) => (
          <li key={section.id}>
            <button
              onClick={() => handleClick(section.id)}
              className={`text-left text-sm leading-snug py-1.5 px-3 rounded-lg transition-all duration-200 w-full block hover:bg-teal/5 ${
                activeId === section.id
                  ? 'text-teal font-semibold bg-teal/5 border-l-2 border-l-teal'
                  : 'text-charcoal/60 hover:text-charcoal border-l-2 border-l-transparent'
              }`}
            >
              {section.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function RelatedArticles({ currentId }: { currentId: number }) {
  const { setView, setSelectedArticleId } = useAppStore();
  const related = articles.filter((a) => a.id !== currentId).slice(0, 2);

  const handleClick = (id: number) => {
    setSelectedArticleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mt-8">
      <h4 className="text-sm font-bold text-charcoal uppercase tracking-wider mb-4">
        Artikel Terkait
      </h4>
      <div className="space-y-3">
        {related.map((article) => (
          <button
            key={article.id}
            onClick={() => handleClick(article.id)}
            className="w-full text-left group p-3 rounded-xl border border-border/30 hover:border-teal/30 hover:bg-teal/[0.02] transition-all duration-300"
          >
            <p className="text-sm font-semibold text-charcoal group-hover:text-teal-dark transition-colors leading-snug line-clamp-2">
              {article.title}
            </p>
            <p className="text-xs text-muted-foreground mt-1.5">
              {article.author} &middot; {article.readTime}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState('');

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setUrl(window.location.href);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleCopy = useCallback(() => {
    if (!url) return;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      toast.success('Link berhasil disalin!');
      setTimeout(() => setCopied(false), 2000);
    });
  }, [url]);

  const shareLinks = [
    {
      label: 'WhatsApp',
      icon: MessageCircle,
      color: 'hover:bg-emerald-500 hover:text-white hover:border-emerald-500',
      onClick: () => {
        const wUrl = `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`;
        window.open(wUrl, '_blank');
      },
    },
    {
      label: 'Twitter',
      icon: Share2,
      color: 'hover:bg-sky-500 hover:text-white hover:border-sky-500',
      onClick: () => {
        const tUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        window.open(tUrl, '_blank');
      },
    },
    {
      label: 'Facebook',
      icon: Share2,
      color: 'hover:bg-blue-600 hover:text-white hover:border-blue-600',
      onClick: () => {
        const fUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        window.open(fUrl, '_blank');
      },
    },
    {
      label: copied ? 'Tersalin' : 'Salin Link',
      icon: copied ? CheckCircle2 : Copy,
      color: copied
        ? 'bg-teal/10 text-teal border-teal/30'
        : 'hover:bg-charcoal hover:text-white hover:border-charcoal',
      onClick: handleCopy,
    },
  ];

  return (
    <div className="flex flex-wrap gap-2 mt-4 sm:mt-6">
      {shareLinks.map((link) => (
        <Button
          key={link.label}
          variant="outline"
          size="sm"
          onClick={link.onClick}
          className={`gap-2 rounded-lg text-xs font-medium transition-all duration-300 min-h-[40px] ${link.color}`}
        >
          <link.icon className="w-3.5 h-3.5" />
          {link.label}
        </Button>
      ))}
    </div>
  );
}

export function BlogDetailView() {
  const { selectedArticleId, goBack, setSelectedArticleId, setView } = useAppStore();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const article = articles.find((a) => a.id === selectedArticleId);

  useEffect(() => {
    if (!article) return;

    const handleScroll = () => {
      const sections = article.sections.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return { id: s.id, top: Infinity };
        return { id: s.id, top: el.getBoundingClientRect().top };
      });

      const current = sections.reduce((closest, section) => {
        if (section.top <= 120 && section.top > closest.top) return section;
        return closest;
      }, sections[0]);

      if (current) setActiveSection(current.id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article]);

  // If no article found, redirect back
  useEffect(() => {
    if (selectedArticleId === null || !article) {
      goBack();
    }
  }, [selectedArticleId, article, goBack]);

  if (!article) return null;

  const tocSections = article.sections.map((s) => ({
    id: s.id,
    title: s.title,
  }));

  return (
    <article className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <button
              onClick={() => {
                setSelectedArticleId(null);
                goBack();
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/60 hover:text-teal transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </button>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime} baca
            </div>
          </div>
        </div>
      </div>

      {/* Hero header */}
      <div className="relative overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${article.gradient} opacity-[0.07]`}
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Category badge */}
            <span
              className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold border mb-6 ${article.categoryColor}`}
            >
              {article.category}
            </span>

            {/* Title */}
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-charcoal leading-tight mb-6">
              {article.title}
            </h1>

            {/* Author info */}
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${article.gradient} flex items-center justify-center shrink-0`}
              >
                <span className="text-white text-xs font-bold">
                  {article.authorInitials}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-charcoal">
                  {article.author}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative gradient divider */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-0.5 bg-gradient-to-r from-teal via-gold to-transparent rounded-full" />
      </div>

      {/* Main content area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Article content */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex-1 max-w-3xl"
          >
            {/* Excerpt */}
            <p className="text-base sm:text-lg text-charcoal/60 leading-relaxed mb-8 sm:mb-10 font-medium italic">
              {article.excerpt}
            </p>

            {/* Sections */}
            {article.sections.map((section, sectionIdx) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mb-5 mt-10 first:mt-0">
                  {sectionIdx > 0 && (
                    <span className="text-teal mr-2">{String(sectionIdx + 1).padStart(2, '0')}</span>
                  )}
                  {section.title}
                </h2>
                {renderContent(section.content)}
                {sectionIdx < article.sections.length - 1 && (
                  <div className="border-b border-border/20 my-8" />
                )}
              </section>
            ))}

            {/* Author bio card */}
            <div className="mt-10 sm:mt-12 p-4 sm:p-6 bg-gradient-to-br from-cream/50 to-cream/20 rounded-2xl border border-border/30">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${article.gradient} flex items-center justify-center shrink-0`}
                >
                  <span className="text-white font-bold text-sm">
                    {article.authorInitials}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm mb-0.5">
                    {article.author}
                  </p>
                  <p className="text-sm text-charcoal/60 leading-relaxed">
                    {article.authorBio}
                  </p>
                </div>
              </div>
            </div>

            {/* Share buttons */}
            <div className="mt-8">
              <h4 className="text-sm font-bold text-charcoal mb-2">
                Bagikan Artikel Ini
              </h4>
              <ShareButtons title={article.title} />
            </div>

            {/* Back to articles button */}
            <div className="mt-10 pt-8 border-t border-border/20">
              <Button
                onClick={() => {
                  setSelectedArticleId(null);
                  setView('landing');
                  setTimeout(() => {
                    const el = document.querySelector('[data-blog-section]');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }, 100);
                }}
                variant="outline"
                className="border-teal/40 text-teal hover:bg-teal hover:text-white hover:border-teal font-semibold rounded-xl px-6 py-5 transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Artikel
              </Button>
            </div>
          </motion.div>

          {/* Sidebar — desktop only */}
          <aside className="hidden lg:block w-64 shrink-0">
            <TableOfContents
              sections={tocSections}
              activeId={activeSection}
            />
            <div className="border-t border-border/20 mt-8 pt-8">
              <RelatedArticles currentId={article.id} />
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile: TOC and related at bottom */}
      <div className="lg:hidden max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <div className="border-t border-border/20 pt-8">
          <TableOfContents sections={tocSections} activeId={activeSection} />
          <RelatedArticles currentId={article.id} />
        </div>
      </div>
    </article>
  );
}