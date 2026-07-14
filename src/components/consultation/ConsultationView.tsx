'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CONSULTATION_TYPES } from '@/data/mock-data';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, BookOpen, BarChart3, CheckCircle, GraduationCap, Globe, Calendar, ArrowRight, Star, Users, Clock, Shield, Award, MessageSquare, Zap } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { useState } from 'react';
import { toast } from 'sonner';

import { LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = { FileText, BookOpen, BarChart3, CheckCircle, GraduationCap, Globe };

const TRUST_ITEMS = [
  { icon: Shield, title: 'Kerahasiaan Terjaga', desc: 'Semua data dan bahan konsultasi dijamin 100% rahasia.' },
  { icon: Award, title: 'Konsultan Bersertifikat', desc: 'Tim ahli dengan gelar minimal S2 dari universitas terkemuka.' },
  { icon: MessageSquare, title: 'Garansi Revisi', desc: 'Revisi tanpa batas hingga Anda puas dengan hasilnya.' },
  { icon: Zap, title: 'Respon Cepat 24 Jam', desc: 'Tim kami siap merespon kebutuhan Anda kapan saja.' },
];

export function ConsultationView() {
  const { user, setView, startCheckout } = useAppStore();
  const [selected, setSelected] = useState<typeof CONSULTATION_TYPES[0] | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = () => {
    if (!selected) return;
    if (!user) {
      toast.error('Silakan login terlebih dahulu untuk melakukan pemesanan.');
      setSelected(null);
      setView('login');
      return;
    }
    startCheckout({
      type: 'consultation',
      id: selected.id,
      name: `Konsultasi ${selected.name}`,
      price: selected.price,
      details: { topic: form.message || selected.description, phone: form.phone },
    });
    setSelected(null);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gradient-to-b from-cream/50 to-white relative overflow-hidden">
      {/* Decorative pattern background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, #0D9488 0.8px, transparent 0.8px)',
        backgroundSize: '28px 28px'
      }} />
      <div className="absolute top-20 right-0 w-72 h-72 bg-teal/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-gold/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
          className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-10"
        >
          {[
            { icon: Users, value: '50+', label: 'Konsultan Ahli' },
            { icon: Star, value: '4.9/5', label: 'Rating Layanan' },
            { icon: Clock, value: '24hr', label: 'Respon Cepat' },
          ].map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-4 text-center hover-lift">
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
                <Card className="group h-full flex flex-col bg-white/70 backdrop-blur-sm border border-transparent hover:border-teal/25 shadow-sm hover:shadow-xl hover:shadow-teal/[0.08] transition-all duration-400 hover:-translate-y-1.5 overflow-hidden relative">
                  {/* Animated gradient border on hover - top accent */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{
                    background: 'linear-gradient(135deg, rgba(13,148,136,0.08), rgba(212,168,83,0.06), rgba(13,148,136,0.04))',
                  }} />
                  <div className="h-1 bg-gradient-to-r from-teal via-gold to-teal-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <CardContent className="p-6 flex flex-col h-full relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center mb-4 group-hover:from-teal/20 group-hover:to-gold/10 transition-colors duration-300 icon-pulse-hover">
                      <Icon className="w-6 h-6 text-teal group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-charcoal mb-2">{c.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{c.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-border/40 group-hover:border-gold/20 transition-colors">
                      <div>
                        <span className="text-xs text-muted-foreground block">Mulai dari</span>
                        <span className="text-xl font-serif font-bold text-charcoal">Rp{(c.price / 1000).toFixed(0)}k</span>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => { setSelected(c); setForm({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', message: '' }); }}
                        className="bg-teal hover:bg-teal-dark text-white shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/30 transition-all shimmer-btn rounded-lg"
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

        {/* Mengapa Memilih Kami? Trust Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">Mengapa Memilih Kami?</h2>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">Keunggulan yang menjadikan Pena Elit pilihan terbaik untuk perjalanan akademik Anda.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_ITEMS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                className="glass-card rounded-xl p-6 text-center hover-lift group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-teal/20 transition-colors duration-300 icon-pulse-hover">
                  <item.icon className="w-6 h-6 text-teal" />
                </div>
                <h3 className="font-semibold text-sm text-charcoal mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Booking Dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <AnimatePresence>
          {selected && (
            <DialogContent className="w-full h-full sm:max-w-lg sm:max-h-[85vh] sm:rounded-2xl overflow-hidden">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="bg-gradient-to-r from-teal to-teal-dark p-4 sm:p-5 -mx-6 -mt-6 sm:-mx-6 sm:-mt-6 mb-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
                  <DialogHeader>
                    <DialogTitle className="font-serif text-white flex items-center gap-2 relative z-10 text-sm sm:text-base">
                      <Calendar className="w-5 h-5" />
                      Jadwalkan Konsultasi - {selected?.name}
                    </DialogTitle>
                  </DialogHeader>
                  <p className="text-sm text-white/70 mt-1 relative z-10">Isi formulir di bawah untuk menjadwalkan sesi konsultasi Anda.</p>
                </div>
                <div className="space-y-4 mt-2 px-0">
                  <div>
                    <Label className="text-sm font-medium">Nama Lengkap</Label>
                    <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-xl premium-input" placeholder="Masukkan nama lengkap" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Email</Label>
                      <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 rounded-xl premium-input" placeholder="nama@email.com" />
                    </div>
                    <div>
                      <Label className="text-sm font-medium">No. WhatsApp</Label>
                      <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5 rounded-xl premium-input" placeholder="+62 8xx" />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Deskripsi Kebutuhan</Label>
                    <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Ceritakan kebutuhan konsultasi Anda..." className="mt-1.5 min-h-[100px] rounded-xl premium-input" />
                  </div>
                  <Button onClick={handleSubmit} className="w-full bg-gradient-to-r from-teal to-teal-dark hover:from-teal-dark hover:to-teal-dark text-white py-5 shadow-lg shadow-teal/20 font-semibold shimmer-btn rounded-xl">
                    Kirim Permintaan <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            </DialogContent>
          )}
        </AnimatePresence>
      </Dialog>
    </div>
  );
}