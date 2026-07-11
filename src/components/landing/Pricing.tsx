'use client';

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { PRICING_DATA } from '@/data/mock-data';
import { useAppStore } from '@/store/app-store';

function formatRupiah(n: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
}

export function PricingCards() {
  const { setView } = useAppStore();

  return (
    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
      {PRICING_DATA.map((pkg) => (
        <Card
          key={pkg.id}
          className={`relative card-premium overflow-hidden flex flex-col ${
            pkg.isPopular
              ? 'border-2 border-gold shadow-lg scale-[1.02] md:scale-105'
              : 'border border-border'
          }`}
        >
          {pkg.isPopular && (
            <div className="absolute top-0 right-0">
              <div className="bg-gold text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                Best Value
              </div>
            </div>
          )}

          <CardHeader className="p-6 pb-2">
            <h3 className="font-serif text-xl font-bold text-charcoal">{pkg.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{pkg.description}</p>
          </CardHeader>

          <CardContent className="p-6 pt-2 flex-1">
            <div className="mb-6">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                {formatRupiah(pkg.price)}
              </span>
            </div>
            <ul className="space-y-3">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-teal mt-0.5 shrink-0" />
                  <span className="text-sm text-charcoal-light">{f}</span>
                </li>
              ))}
            </ul>
          </CardContent>

          <CardFooter className="p-6 pt-2">
            <Button
              className={`w-full font-semibold ${
                pkg.isPopular
                  ? 'bg-gold hover:bg-gold-dark text-white'
                  : 'bg-teal hover:bg-teal-dark text-white'
              }`}
              onClick={() => setView('register')}
            >
              Pilih Paket
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}