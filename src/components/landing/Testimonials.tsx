'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { TESTIMONIALS_DATA } from '@/data/mock-data';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4 section-divider">
            Apa Kata Mereka?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Telah membantu ratusan mahasiswa dari berbagai universitas ternama di Indonesia.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <Carousel opts={{ align: 'start', loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {TESTIMONIALS_DATA.map((t, i) => (
                <CarouselItem key={t.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="card-premium h-full border-0 shadow-md">
                    <CardContent className="p-6">
                      <Quote className="w-8 h-8 text-gold/30 mb-4" />
                      <p className="text-sm text-charcoal-light leading-relaxed mb-4">{t.comment}</p>
                      <div className="flex gap-0.5 mb-4">
                        {Array.from({ length: 5 }).map((_, si) => (
                          <Star
                            key={si}
                            className={`w-4 h-4 ${si < t.rating ? 'text-gold fill-gold' : 'text-gray-200'}`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 border-2 border-teal/20">
                          <AvatarFallback className="bg-teal/10 text-teal text-sm font-semibold">
                            {t.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                          <p className="text-xs text-muted-foreground">{t.major} &middot; {t.university}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="static translate-y-0 border-border hover:border-teal" />
              <CarouselNext className="static translate-y-0 border-border hover:border-teal" />
            </div>
          </Carousel>
        </motion.div>

        {/* University Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Dipercaya oleh mahasiswa dari</p>
          <div className="flex flex-wrap justify-center gap-4 lg:gap-8">
            {['Universitas Indonesia', 'ITB', 'UGM', 'Universitas Airlangga', 'Universitas Brawijaya', 'UNDIP'].map((uni) => (
              <Badge key={uni} variant="secondary" className="px-4 py-2 text-xs font-medium text-charcoal-light bg-white border border-border/50">
                {uni}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}