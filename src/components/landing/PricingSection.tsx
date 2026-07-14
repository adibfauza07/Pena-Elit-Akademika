'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PRICING_DATA } from '@/data/mock-data';
import { useAppStore } from '@/store/app-store';
import { motion, AnimatePresence } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { Check, Crown, Zap, ArrowRight, Sparkles, CheckCircle2, X, ChevronDown, Info } from 'lucide-react';

type CellValue = string;

interface ComparisonRow {
  feature: string;
  basic: CellValue;
  professional: CellValue;
  premium: CellValue;
  isCheck?: boolean;
}

interface ComparisonCategory {
  category: string;
  rows: ComparisonRow[];
}

const COMPARISON_DATA: ComparisonCategory[] = [
  {
    category: 'Templat Skripsi',
    rows: [
      { feature: 'Jumlah Templat', basic: '3', professional: '8', premium: 'Unlimited' },
      { feature: 'Format Universitas Spesifik', basic: '✓', professional: '✓', premium: '✓', isCheck: true },
      { feature: 'Revisi Format', basic: '1x', professional: '3x', premium: 'Unlimited' },
    ],
  },
  {
    category: 'Konsultasi',
    rows: [
      { feature: 'Sesi Konsultasi', basic: '0', professional: '2', premium: '5' },
      { feature: 'Olah Data', basic: '✗', professional: 'SPSS Dasar', premium: 'SPSS + AMOS' },
      { feature: 'Simulasi Sidang', basic: '✗', professional: '✗', premium: '✓', isCheck: true },
    ],
  },
  {
    category: 'Jurnal & Tugas',
    rows: [
      { feature: 'Bantuan Jurnal', basic: '✗', professional: 'Draft', premium: 'Full Support' },
      { feature: 'Proofreading', basic: '✗', professional: '1x', premium: '3x' },
      { feature: 'Tugas Kuliah', basic: '✗', professional: '2 Tugas', premium: '5 Tugas' },
    ],
  },
  {
    category: 'Fitur AI',
    rows: [
      { feature: 'Generator Judul AI', basic: '3 Judul', professional: '10 Judul', premium: 'Unlimited' },
      { feature: 'Riwayat AI', basic: '✗', professional: '✓', premium: '✓', isCheck: true },
    ],
  },
  {
    category: 'Support',
    rows: [
      { feature: 'Response Time', basic: '48 jam', professional: '24 jam', premium: '12 jam' },
      { feature: 'Garansi', basic: '7 hari', professional: '14 hari', premium: '30 hari' },
      { feature: 'Priority Support', basic: '✗', professional: '✓', premium: '✓', isCheck: true },
    ],
  },
];

function CellContent({ value, isCheck }: { value: CellValue; isCheck?: boolean }) {
  if (isCheck) {
    if (value === '✓') {
      return <CheckCircle2 className="w-5 h-5 text-teal mx-auto" />;
    }
    return <X className="w-5 h-5 text-muted-foreground/40 mx-auto" />;
  }
  if (value === '✗') {
    return <X className="w-5 h-5 text-muted-foreground/40 mx-auto" />;
  }
  return <span className="text-sm text-charcoal-light font-medium">{value}</span>;
}

function FloatingDots() {
  const dots = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${(i * 8.5 + 3) % 95}%`,
      top: `${(i * 13 + 7) % 90}%`,
      size: 3 + (i % 3),
      delay: i * 1.5,
      duration: 18 + (i % 5) * 2,
      opacity: 0.08 + (i % 3) * 0.04,
    })),
  []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((dot) => (
        <div
          key={dot.id}
          className="absolute rounded-full bg-teal"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            opacity: dot.opacity,
            animation: `float-dot ${6 + (dot.id % 3) * 2}s ease-in-out infinite ${dot.delay % 5}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Pricing() {
  const mounted = useMotionMounted();
  const { setView, user, startCheckout } = useAppStore();
  const [showComparison, setShowComparison] = useState(false);

  const handleOrder = (pkg: typeof PRICING_DATA[0]) => {
    if (!user) {
      setView('login');
    } else {
      startCheckout({
        type: 'package',
        id: pkg.id,
        name: `Paket ${pkg.name}`,
        price: pkg.price,
        details: { description: pkg.description },
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Floating dots background */}
      <FloatingDots />

      {/* Gradient orbs */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-teal/[0.03] blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-64 h-64 rounded-full bg-gold/[0.03] blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            initial={mounted ? { opacity: 0, y: 15 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-teal/30" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Investasi Cerdas</p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-teal/30" />
          </motion.div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider">
            Paket Harga Premium
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan akademik Anda. Semua paket sudah termasuk garansi kepuasan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-start">
          {PRICING_DATA.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={mounted ? { opacity: 0, y: 30 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 100, damping: 20 }}
            >
              <Card className={`relative h-full flex flex-col overflow-hidden rounded-2xl group ${
                pkg.isPopular
                  ? 'border-2 border-gold/60 glow-gold sm:scale-[1.03] shadow-2xl pricing-card-premium'
                  : 'bg-white border border-border/40 shadow-lg hover:shadow-xl hover:border-gold/30 hover:-translate-y-1 transition-all duration-400'
              }`}>
                {pkg.isPopular && (
                  <>
                    {/* Shimmer ribbon banner */}
                    <div className="absolute top-0 left-0 right-0 ribbon-shimmer text-white text-center py-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 z-20">
                      <Crown className="w-3.5 h-3.5" />
                      Paket Terpopuler
                    </div>
                    {/* Save badge with pulse */}
                    <div className="absolute -top-1 right-4 z-30">
                      <div className="bg-gradient-to-br from-rose-500 to-rose-600 text-white text-[10px] font-bold px-3 py-1 rounded-b-lg shadow-lg shadow-rose-500/20 flex items-center gap-1 badge-pulse">
                        <Sparkles className="w-2.5 h-2.5" />
                        Hemat 25%
                      </div>
                    </div>
                    {/* Decorative glow behind card */}
                    <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-gold/10 via-transparent to-gold/5 -z-10" />
                  </>
                )}

                <CardHeader className={`text-center pb-2 ${pkg.isPopular ? 'pt-14 sm:pt-14' : 'pt-7'} px-5 sm:px-6`}>
                  <CardTitle className="font-serif text-xl text-charcoal">{pkg.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{pkg.description}</p>
                  <div className="mt-6 mb-2">
                    <span className="text-xs text-muted-foreground/70 uppercase tracking-wider font-medium">Mulai dari</span>
                    <div className="flex items-baseline justify-center gap-1 mt-1">
                      <span className="text-sm text-muted-foreground">Rp</span>
                      <span className={`text-4xl font-serif font-bold ${pkg.isPopular ? 'text-gold-dark' : 'text-charcoal'}`}>
                        {(pkg.price / 1000).toLocaleString('id-ID')}
                      </span>
                      <span className="text-sm text-muted-foreground">rb</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 pt-2 pb-6 px-5 sm:px-6">
                  <ul className="space-y-1 mb-8">
                    {pkg.features.map((f, fi) => (
                      <motion.li
                        key={fi}
                        initial={mounted ? { opacity: 0, x: -10 } : false}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + fi * 0.08, duration: 0.3 }}
                        className="pricing-feature flex items-start gap-2.5 text-sm"
                      >
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          pkg.isPopular
                            ? 'bg-gold/10'
                            : 'bg-teal/10'
                        }`}>
                          <Check className={`w-3 h-3 ${pkg.isPopular ? 'text-gold-dark' : 'text-teal'}`} />
                        </div>
                        <span className="text-charcoal-light leading-snug">{f}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Hover reveal: extra info */}
                  <div className="overflow-hidden max-h-0 group-hover:max-h-10 transition-all duration-500 opacity-0 group-hover:opacity-100 -mt-4 mb-4">
                    <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <Info className="w-3 h-3" />
                      <span>{pkg.isPopular ? 'Termasuk 2 bonus eksklusif' : 'Bisa upgrade kapan saja'}</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => handleOrder(pkg)}
                    className={`w-full py-5 text-sm font-semibold rounded-xl transition-all duration-300 group/btn shimmer-btn ${
                      pkg.isPopular
                        ? 'bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:via-gold-light hover:to-gold text-white shadow-lg shadow-gold/25 hover:shadow-xl hover:shadow-gold/30'
                        : 'bg-teal-gradient hover:opacity-90 text-white shadow-lg shadow-teal/20 hover:shadow-xl hover:shadow-teal/25'
                    }`}
                  >
                    <Zap className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                    Pesan Sekarang
                    <ArrowRight className="w-4 h-4 ml-1.5 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison Table Toggle */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 flex justify-center"
        >
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border/60 bg-cream/50 hover:bg-cream text-charcoal hover:text-charcoal transition-all duration-300 hover:border-teal/30 hover:shadow-md"
          >
            <span className="text-sm font-medium">Lihat Detail Perbandingan</span>
            <motion.span
              animate={{ rotate: showComparison ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-teal transition-colors" />
            </motion.span>
          </button>
        </motion.div>

        {/* Feature Comparison Table */}
        <AnimatePresence>
          {showComparison && (
            <motion.div
              initial={mounted ? { opacity: 0, height: 0, marginTop: 0 } : false}
              animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="max-w-5xl mx-auto rounded-2xl border border-border/40 shadow-xl overflow-hidden bg-white">
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    {/* Header */}
                    <thead>
                      <tr className="border-b border-border/40">
                        <th className="text-left py-4 px-6 text-sm font-semibold text-charcoal w-[40%]">
                          Fitur
                        </th>
                        <th className="text-center py-4 px-4 text-sm font-semibold text-charcoal w-[20%]">
                          <span className="font-serif">Basic</span>
                        </th>
                        <th className="text-center py-4 px-4 text-sm font-semibold text-white bg-teal/90 w-[20%]">
                          <span className="font-serif">Professional</span>
                        </th>
                        <th className="text-center py-4 px-4 text-sm font-semibold text-charcoal w-[20%]">
                          <span className="font-serif">Premium</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_DATA.map((cat, catIdx) => (
                        <ComparisonTableBody
                          key={cat.category}
                          category={cat.category}
                          rows={cat.rows}
                          isFirst={catIdx === 0}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked Cards */}
                <div className="md:hidden p-4 space-y-4">
                  {COMPARISON_DATA.map((cat) => (
                    <div key={cat.category}>
                      <h4 className="font-serif text-base font-semibold text-charcoal mb-3 px-1">
                        {cat.category}
                      </h4>
                      <div className="space-y-3">
                        {cat.rows.map((row) => (
                          <div
                            key={row.feature}
                            className="rounded-xl border border-border/30 bg-cream/30 p-4"
                          >
                            <p className="text-sm font-medium text-charcoal mb-3">{row.feature}</p>
                            <div className="grid grid-cols-3 gap-2">
                              <div className="text-center">
                                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">Basic</p>
                                <CellContent value={row.basic} isCheck={row.isCheck} />
                              </div>
                              <div className="text-center bg-teal/10 rounded-lg py-1.5">
                                <p className="text-[10px] uppercase tracking-wider text-teal-dark mb-1.5 font-medium">Professional</p>
                                <CellContent value={row.professional} isCheck={row.isCheck} />
                              </div>
                              <div className="text-center">
                                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5 font-medium">Premium</p>
                                <CellContent value={row.premium} isCheck={row.isCheck} />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ComparisonTableBody({
  category,
  rows,
  isFirst,
}: {
  category: string;
  rows: ComparisonRow[];
  isFirst: boolean;
}) {
  return (
    <>
      {/* Category Header */}
      <tr className={!isFirst ? 'border-t border-border/30' : ''}>
        <td
          colSpan={4}
          className="py-3 px-6 bg-cream/50"
        >
          <span className="font-serif text-sm font-semibold text-charcoal/80">{category}</span>
        </td>
      </tr>
      {/* Rows */}
      {rows.map((row, rowIdx) => (
        <tr
          key={row.feature}
          className={`group transition-colors duration-200 hover:bg-teal/[0.03] ${
            rowIdx === rows.length - 1 ? 'border-b border-border/20' : ''
          }`}
        >
          <td className="py-3 px-6">
            <span className="text-sm text-charcoal-light">{row.feature}</span>
          </td>
          <td className="py-3 px-4 text-center">
            <CellContent value={row.basic} isCheck={row.isCheck} />
          </td>
          <td className="py-3 px-4 text-center bg-teal/[0.06] group-hover:bg-teal/[0.10] transition-colors duration-200">
            <CellContent value={row.professional} isCheck={row.isCheck} />
          </td>
          <td className="py-3 px-4 text-center">
            <CellContent value={row.premium} isCheck={row.isCheck} />
          </td>
        </tr>
      ))}
    </>
  );
}