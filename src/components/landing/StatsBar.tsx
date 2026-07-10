'use client';

import { motion } from 'framer-motion';
import { Users, Building2, FileText, ThumbsUp } from 'lucide-react';

const STATS = [
  { icon: Users, value: '500+', label: 'Mahasiswa Terbantu' },
  { icon: Building2, value: '50+', label: 'Universitas' },
  { icon: FileText, value: '1,000+', label: 'Templat Terjual' },
  { icon: ThumbsUp, value: '98%', label: 'Tingkat Kepuasan' },
];

export function StatsBar() {
  return (
    <section className="relative -mt-16 z-10 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="bg-white rounded-2xl shadow-xl shadow-charcoal/5 border border-border/50 p-6 lg:p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <stat.icon className="w-6 h-6 text-teal mx-auto mb-2" />
              <div className="text-2xl lg:text-3xl font-serif font-bold text-charcoal">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}