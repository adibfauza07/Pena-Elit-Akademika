'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CONSULTATION_TYPES } from '@/data/mock-data';
import { motion } from 'framer-motion';
import { FileText, BookOpen, BarChart3, CheckCircle, GraduationCap, Globe, Calendar, ArrowRight, Star, Users, Clock } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { useState } from 'react';
import { toast } from 'sonner';

import { LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = { FileText, BookOpen, BarChart3, CheckCircle, GraduationCap, Globe };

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
    <div className="pt-24 pb-16 min-h-screen bg-gradient-to-b from-cream/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-teal-gradient flex items-center justify-center shadow-lg shadow-teal/20">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Jasa Konsultasi Skripsi</h1>
            </div>
          </div>
          <p className="text-muted-foreground max-w-2xl ml-[52px]">
            Bimbingan eksklusif 1-on-1 dengan konsultan ahli. Dari pemilihan judul hingga simulasi sidang.
          </p>
        </motion.div>

        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-10 max-w-2xl"
        >
          {[
            { icon: Users, value: '50+', label: 'Konsultan Ahli' },
            { icon: Star, value: '4.9/5', label: 'Rating Layanan' },
            { icon: Clock, value: '24hr', label: 'Respon Cepat' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-border/40 p-4 text-center shadow-sm">
              <s.icon className="w-5 h-5 text-teal mx-auto mb-1.5" />
              <p className="text-lg font-serif font-bold text-charcoal">{s.value}</p>
              <p className="text-[11px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONSULTATION_TYPES.map((c, i) => {
            const Icon = ICON_MAP[c.icon] || FileText;
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
              >
                <Card className="group h-full flex flex-col border border-border/40 hover:border-teal/30 bg-white shadow-sm hover:shadow-xl hover:shadow-teal/5 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  {/* Top accent bar */}
                  <div className="h-1 bg-gradient-to-r from-teal to-teal-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center mb-4 group-hover:from-teal/15 group-hover:to-teal/10 transition-colors">
                      <Icon className="w-6 h-6 text-teal" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-charcoal mb-2">{c.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{c.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-border/40">
                      <div>
                        <span className="text-xs text-muted-foreground block">Mulai dari</span>
                        <span className="text-xl font-serif font-bold text-charcoal">Rp{(c.price / 1000).toFixed(0)}k</span>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => { setSelected(c); setForm({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', message: '' }); }}
                        className="bg-teal hover:bg-teal-dark text-white shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/30 transition-all"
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

      {/* Booking Dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg border-0 shadow-2xl">
          <div className="bg-gradient-to-r from-teal to-teal-dark p-5 -mx-6 -mt-6 mb-4 rounded-t-xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-white flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Jadwalkan Konsultasi - {selected?.name}
              </DialogTitle>
            </DialogHeader>
            <p className="text-sm text-white/70 mt-1">Isi formulir di bawah untuk menjadwalkan sesi konsultasi Anda.</p>
          </div>
          <div className="space-y-4 mt-2">
            <div>
              <Label className="text-sm font-medium">Nama Lengkap</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-xl" placeholder="Masukkan nama lengkap" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Email</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 rounded-xl" placeholder="nama@email.com" />
              </div>
              <div>
                <Label className="text-sm font-medium">No. WhatsApp</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5 rounded-xl" placeholder="+62 8xx" />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium">Deskripsi Kebutuhan</Label>
              <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Ceritakan kebutuhan konsultasi Anda..." className="mt-1.5 min-h-[100px] rounded-xl" />
            </div>
            <Button onClick={handleSubmit} className="w-full bg-teal hover:bg-teal-dark text-white py-5 shadow-lg shadow-teal/20 font-semibold">
              Kirim Permintaan <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}