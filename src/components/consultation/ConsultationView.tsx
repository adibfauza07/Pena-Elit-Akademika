'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CONSULTATION_TYPES } from '@/data/mock-data';
import { motion } from 'framer-motion';
import { FileText, BookOpen, BarChart3, CheckCircle, GraduationCap, Globe, Calendar, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { useState } from 'react';
import { toast } from 'sonner';

const ICON_MAP: Record<string, any> = { FileText, BookOpen, BarChart3, CheckCircle, GraduationCap, Globe };

export function ConsultationView() {
  const { user, setView } = useAppStore();
  const [selected, setSelected] = useState<typeof CONSULTATION_TYPES[0] | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = () => {
    if (!selected) return;
    toast.success('Permintaan konsultasi terkirim! Tim kami akan menghubungi Anda.');
    setSelected(null);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-2">Jasa Konsultasi Skripsi</h1>
          <p className="text-muted-foreground max-w-2xl">
            Bimbingan eksklusif 1-on-1 dengan konsultan ahli. Dari pemilihan judul hingga simulasi sidang.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONSULTATION_TYPES.map((c, i) => {
            const Icon = ICON_MAP[c.icon] || FileText;
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="card-premium h-full flex flex-col">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-teal" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-charcoal mb-2">{c.name}</h3>
                    <p className="text-sm text-muted-foreground flex-1 mb-4">{c.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <span className="text-lg font-bold text-charcoal">Rp{(c.price / 1000).toFixed(0)}k</span>
                      <Button
                        size="sm"
                        onClick={() => { setSelected(c); setForm({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', message: '' }); }}
                        className="bg-teal hover:bg-teal-dark text-white"
                      >
                        <Calendar className="w-4 h-4 mr-1.5" />Jadwalkan
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif">Jadwalkan Konsultasi - {selected?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label>Nama Lengkap</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Email</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5" />
              </div>
              <div>
                <Label>No. WhatsApp</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5" />
              </div>
            </div>
            <div>
              <Label>Deskripsi Kebutuhan</Label>
              <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Ceritakan kebutuhan konsultasi Anda..." className="mt-1.5 min-h-[100px]" />
            </div>
            <Button onClick={handleSubmit} className="w-full bg-teal hover:bg-teal-dark text-white">
              Kirim Permintaan <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}