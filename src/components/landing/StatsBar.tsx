'use client';

import { motion } from 'framer-motion';
import { Users, Building2, FileText, ThumbsUp } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const STATS = [
  { icon: Users, value: '500+', label: 'Mahasiswa Terbantu' },
  { icon: Building2, value: '50+', label: 'Universitas' },
  { icon: FileText, value: '1,000+', label: 'Templat Terjual' },
  { icon: ThumbsUp, value: '98%', label: 'Tingkat Kepuasan' },
];

export function StatsBar() {
  return (
    <section className="relative -mt-16 z-10 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="bg-white rounded-2xl shadow-xl shadow-charcoal/5 border border-border/50 p-2 sm:p-3">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-center gap-3 sm:gap-4 py-4 px-4 sm:px-6 ${i < STATS.length - 1 ? 'lg:border-r lg:border-border/60' : ''} ${i < 2 ? 'border-b border-border/40 sm:border-b-0' : ''}`}
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center shrink-0">
                <stat.icon className="w-5 h-5 text-teal" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-serif font-bold text-charcoal leading-tight">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}