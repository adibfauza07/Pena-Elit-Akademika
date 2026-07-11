'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Globe, CheckCircle, FileSearch, BookOpen, GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

const JURNAL_SERVICES = [
  { icon: Globe, title: 'Penulisan Jurnal Internasional', desc: 'Bantuan menyusun artikel jurnal internasional bereputasi (Scopus, SINTA). Dari drafting hingga submission.', price: '5.000k', features: ['Drafting artikel', 'Literature review', 'Formatting jurnal', 'Submission assistance'] },
  { icon: FileSearch, title: 'Proofreading & Editing', desc: 'Penyuntingan bahasa akademik yang profesional dan teliti. Memastikan kualitas tulisan Anda standar internasional.', price: '500k', features: ['Grammar check', 'Academic tone', 'Citation format', 'Plagiarism check'] },
  { icon: BookOpen, title: 'Bantuan Tugas Kuliah', desc: 'Dukungan untuk berbagai tugas kuliah: makalah, presentasi, studi kasus, dan tugas khusus lainnya.', price: '200k', features: ['Makalah akademik', 'PowerPoint', 'Studi kasus', 'Tugas spesial'] },
  { icon: GraduationCap, title: 'Tugas Akhir & Capstone', desc: 'Bantuan menyusun tugas akhir program diploma atau capstone project dengan standar profesional.', price: '1.500k', features: ['Proposal', 'Drafting', 'Review & revisi', 'Final editing'] },
];

const TRUST_JOURNALS = [
  'Scopus', 'SINTA', 'Google Scholar', 'DOAJ', 'Crossref', 'Turnitin'
];

export function JurnalView() {
  const { setView } = useAppStore();

  return (
    <div className="pt-24 pb-16 min-h-screen gradient-mesh-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Section Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
            <Sparkles className="w-4 h-4 text-gold" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
          </div>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-2">
            Jurnal & Tugas Kuliah
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dukungan profesional untuk jurnal internasional, proofreading, dan berbagai tugas kuliah Anda.
          </p>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-teal to-gold" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-8">
          {JURNAL_SERVICES.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="group relative h-full bg-white border border-transparent hover:border-teal/20 shadow-sm hover:shadow-xl hover:shadow-teal/[0.06] transition-all duration-400 hover:-translate-y-1 overflow-hidden">
                {/* Hover glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal/[0.02] to-gold/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <CardContent className="p-5 sm:p-8 relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 icon-pulse-hover group-hover:bg-gold/20 transition-colors duration-300">
                      <s.icon className="w-6 h-6 text-gold group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-charcoal">{s.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                    </div>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-charcoal-light">
                        <CheckCircle className="w-3.5 h-3.5 text-gold shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-border/50 group-hover:border-gold/20 transition-colors gap-3">
                    <span className="text-lg sm:text-xl font-bold text-charcoal">Mulai Rp {s.price}</span>
                    <Button onClick={() => { setView('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="bg-gold hover:bg-gold-dark text-white shimmer-btn rounded-xl min-h-[44px] w-full sm:w-auto">
                      Hubungi Kami <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <div className="text-center mb-6">
            <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-medium">Dipercaya & Terintegrasi Dengan</p>
          </div>
          <div className="flex items-center justify-center gap-3 sm:gap-6 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
            {TRUST_JOURNALS.map((journal) => (
              <div
                key={journal}
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-white border border-border/40 shadow-sm hover:shadow-md hover:border-teal/20 transition-all duration-300 hover:-translate-y-0.5 shrink-0 snap-center"
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-teal to-teal-light" />
                <span className="text-sm font-medium text-charcoal-light">{journal}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}