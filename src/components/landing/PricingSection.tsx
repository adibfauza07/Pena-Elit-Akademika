'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PRICING_DATA } from '@/data/mock-data';
import { useAppStore } from '@/store/app-store';
import { motion } from 'framer-motion';
import { Check, Crown, Zap, ArrowRight, Sparkles } from 'lucide-react';

export function Pricing() {
  const { setView, user } = useAppStore();

  const handleOrder = (pkg: typeof PRICING_DATA[0]) => {
    if (!user) {
      setView('login');
    } else {
      setView('templates');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Subtle background orbs */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-teal/[0.02] blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-64 h-64 rounded-full bg-gold/[0.02] blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider">
            Paket Harga Premium
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan akademik Anda. Semua paket sudah termasuk garansi kepuasan.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-start">
          {PRICING_DATA.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 100, damping: 20 }}
            >
              <Card className={`relative h-full flex flex-col overflow-hidden rounded-2xl transition-all duration-400 ${
                pkg.isPopular
                  ? 'border-2 border-gold/60 glow-gold scale-[1.03] shadow-2xl'
                  : 'bg-white border border-border/40 shadow-lg hover:shadow-xl hover:border-gold/30 hover:-translate-y-1'
              }`}>
                {pkg.isPopular && (
                  <>
                    {/* Top banner */}
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-white text-center py-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 z-20">
                      <Crown className="w-3.5 h-3.5" />
                      Best Value
                    </div>
                    {/* Save badge */}
                    <div className="absolute -top-1 right-4 z-30">
                      <div className="bg-gradient-to-br from-rose-500 to-rose-600 text-white text-[10px] font-bold px-3 py-1 rounded-b-lg shadow-lg shadow-rose-500/20 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        Hemat 25%
                      </div>
                    </div>
                    {/* Decorative glow behind card */}
                    <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-gold/10 via-transparent to-gold/5 -z-10" />
                  </>
                )}

                <CardHeader className={`text-center pb-2 ${pkg.isPopular ? 'pt-14' : 'pt-7'} px-6`}>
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

                <CardContent className="flex-1 pt-2 pb-6 px-6">
                  <ul className="space-y-1 mb-8">
                    {pkg.features.map((f, fi) => (
                      <li key={fi} className="pricing-feature flex items-start gap-2.5 text-sm">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          pkg.isPopular
                            ? 'bg-gold/10'
                            : 'bg-teal/10'
                        }`}>
                          <Check className={`w-3 h-3 ${pkg.isPopular ? 'text-gold-dark' : 'text-teal'}`} />
                        </div>
                        <span className="text-charcoal-light leading-snug">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => handleOrder(pkg)}
                    className={`w-full py-5 text-sm font-semibold rounded-xl transition-all duration-300 group ${
                      pkg.isPopular
                        ? 'bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:via-gold-light hover:to-gold text-white shadow-lg shadow-gold/25 hover:shadow-xl hover:shadow-gold/30'
                        : 'bg-teal-gradient hover:opacity-90 text-white shadow-lg shadow-teal/20 hover:shadow-xl hover:shadow-teal/25'
                    }`}
                  >
                    <Zap className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                    Pesan Sekarang
                    <ArrowRight className="w-4 h-4 ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}