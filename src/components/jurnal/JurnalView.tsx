'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Globe, CheckCircle, FileSearch, BookOpen, GraduationCap, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

const JURNAL_SERVICES = [
  { icon: Globe, title: 'Penulisan Jurnal Internasional', desc: 'Bantuan menyusun artikel jurnal internasional bereputasi (Scopus, SINTA). Dari drafting hingga submission.', price: '5.000k', features: ['Drafting artikel', 'Literature review', 'Formatting jurnal', 'Submission assistance'] },
  { icon: FileSearch, title: 'Proofreading & Editing', desc: 'Penyuntingan bahasa akademik yang profesional dan teliti. Memastikan kualitas tulisan Anda standar internasional.', price: '500k', features: ['Grammar check', 'Academic tone', 'Citation format', 'Plagiarism check'] },
  { icon: BookOpen, title: 'Bantuan Tugas Kuliah', desc: 'Dukungan untuk berbagai tugas kuliah: makalah, presentasi, studi kasus, dan tugas khusus lainnya.', price: '200k', features: ['Makalah akademik', 'PowerPoint', 'Studi kasus', 'Tugas spesial'] },
  { icon: GraduationCap, title: 'Tugas Akhir & Capstone', desc: 'Bantuan menyusun tugas akhir program diploma atau capstone project dengan standar profesional.', price: '1.500k', features: ['Proposal', 'Drafting', 'Review & revisi', 'Final editing'] },
];

export function JurnalView() {
  const { setView } = useAppStore();

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-2">Jurnal & Tugas Kuliah</h1>
          <p className="text-muted-foreground max-w-2xl">
            Dukungan profesional untuk jurnal internasional, proofreading, dan berbagai tugas kuliah Anda.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {JURNAL_SERVICES.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="card-premium h-full">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                      <s.icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-charcoal">{s.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                    </div>
                  </div>
                  <ul className="grid grid-cols-2 gap-2 mb-6">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-charcoal-light">
                        <CheckCircle className="w-3.5 h-3.5 text-gold shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="text-xl font-bold text-charcoal">Mulai Rp {s.price}</span>
                    <Button onClick={() => { setView('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="bg-gold hover:bg-gold-dark text-white">
                      Hubungi Kami <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}