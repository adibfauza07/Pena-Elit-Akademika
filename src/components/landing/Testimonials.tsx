'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { TESTIMONIALS_DATA } from '@/data/mock-data';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-cream relative overflow-hidden texture-overlay">
      {/* Decorative gradient orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-teal/[0.03] blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full bg-gold/[0.03] blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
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
                  <Card className="h-full bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-400 overflow-hidden border-0 group relative">
                    {/* Gradient left border accent */}
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-teal via-teal-light to-gold opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                    {/* Quote watermark */}
                    <div className="quote-watermark">&ldquo;</div>

                    <CardContent className="p-6 relative z-10">
                      <p className="text-sm text-charcoal-light leading-relaxed mb-4 relative z-10">{t.comment}</p>
                      <div className="flex gap-0.5 mb-5">
                        {Array.from({ length: 5 }).map((_, si) => (
                          <Star
                            key={si}
                            className={`w-4 h-4 transition-all duration-300 ${si < t.rating ? 'text-gold fill-gold scale-100' : 'text-gray-200 scale-90'}`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                        {/* Avatar with gradient ring */}
                        <div className="avatar-gradient-ring shrink-0">
                          <Avatar className="w-10 h-10 border-0">
                            <AvatarFallback className="bg-cream text-teal text-sm font-semibold border-0">
                              {t.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-charcoal truncate">{t.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{t.major} &middot; {t.university}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="static translate-y-0 border-border/60 hover:border-teal hover:bg-teal/5 rounded-xl w-10 h-10 transition-all" />
              <CarouselNext className="static translate-y-0 border-border/60 hover:border-teal hover:bg-teal/5 rounded-xl w-10 h-10 transition-all" />
            </div>
          </Carousel>
        </motion.div>

        {/* University Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-xs text-muted-foreground/70 uppercase tracking-[0.2em] font-medium mb-6">Dipercaya oleh mahasiswa dari</p>
          <div className="flex flex-wrap justify-center gap-3 lg:gap-4">
            {['Universitas Indonesia', 'ITB', 'UGM', 'Universitas Airlangga', 'Universitas Brawijaya', 'UNDIP'].map((uni, i) => (
              <motion.div
                key={uni}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Badge variant="secondary" className="uni-badge px-5 py-2.5 text-xs font-medium text-charcoal-light bg-white rounded-xl cursor-default">
                  {uni}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}