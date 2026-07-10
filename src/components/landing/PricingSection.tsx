'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PRICING_DATA } from '@/data/mock-data';
import { useAppStore } from '@/store/app-store';
import { motion } from 'framer-motion';
import { Check, Crown, Zap } from 'lucide-react';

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
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider">
            Paket Harga Premium
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan akademik Anda. Semua paket sudah termasuk garansi kepuasan.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PRICING_DATA.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className={`relative h-full flex flex-col overflow-hidden ${
                pkg.isPopular
                  ? 'border-2 border-gold shadow-xl shadow-gold/10 scale-[1.02]'
                  : 'card-premium border border-border/50 shadow-md'
              }`}>
                {pkg.isPopular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-gold to-gold-light text-white text-center py-1.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5">
                    <Crown className="w-3.5 h-3.5" />
                    Best Value
                  </div>
                )}
                <CardHeader className={`text-center pb-4 ${pkg.isPopular ? 'pt-12' : ''}`}>
                  <CardTitle className="font-serif text-xl">{pkg.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-2">{pkg.description}</p>
                  <div className="mt-6">
                    <span className="text-xs text-muted-foreground">Mulai dari</span>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-sm text-muted-foreground">Rp</span>
                      <span className="text-4xl font-serif font-bold text-charcoal">
                        {(pkg.price / 1000).toLocaleString('id-ID')}
                      </span>
                      <span className="text-sm text-muted-foreground">rb</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 pt-0">
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.isPopular ? 'text-gold' : 'text-teal'}`} />
                        <span className="text-charcoal-light">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => handleOrder(pkg)}
                    className={`w-full py-5 text-sm font-semibold ${
                      pkg.isPopular
                        ? 'bg-gold hover:bg-gold-dark text-white shadow-lg shadow-gold/20'
                        : 'bg-teal hover:bg-teal-dark text-white'
                    }`}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Pesan Sekarang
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