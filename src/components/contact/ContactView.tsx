'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Instagram, Facebook, Twitter } from 'lucide-react';

export function ContactView() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success('Pesan Anda terkirim! Kami akan segera menghubungi Anda.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-2">Hubungi Kami</h1>
          <p className="text-muted-foreground">Kami siap membantu perjalanan akademik Anda. Hubungi kami kapan saja.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-8">
                <h2 className="font-serif text-xl font-bold text-charcoal mb-6">Kirim Pesan</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><Label>Nama</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5" required /></div>
                    <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5" required /></div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><Label>No. WhatsApp</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5" /></div>
                    <div><Label>Subjek</Label><Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-1.5" required /></div>
                  </div>
                  <div>
                    <Label>Pesan</Label>
                    <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tuliskan pesan Anda..." className="mt-1.5 min-h-[120px]" required />
                  </div>
                  <Button type="submit" disabled={loading} className="bg-teal hover:bg-teal-dark text-white">
                    <Send className="w-4 h-4 mr-2" />{loading ? 'Mengirim...' : 'Kirim Pesan'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-teal text-white border-0">
              <CardContent className="p-6 space-y-5">
                <h3 className="font-serif text-lg font-bold">Informasi Kontak</h3>
                {[
                  { icon: Mail, label: 'Email', value: 'info@penaelit.co.id' },
                  { icon: Phone, label: 'WhatsApp', value: '+62 812-3456-7890' },
                  { icon: MapPin, label: 'Alamat', value: 'Jakarta Selatan, DKI Jakarta, Indonesia' },
                  { icon: Clock, label: 'Jam Operasional', value: 'Senin - Sabtu, 08:00 - 21:00 WIB' },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-3">
                    <c.icon className="w-5 h-5 shrink-0 mt-0.5 text-white/80" />
                    <div>
                      <p className="text-xs text-white/60">{c.label}</p>
                      <p className="text-sm font-medium">{c.value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-charcoal mb-3">Ikuti Kami</h3>
                <div className="flex gap-2">
                  {[Instagram, Facebook, Twitter, Twitter].map((Icon, i) => (
                    <button key={i} className="w-10 h-10 rounded-lg border border-border hover:border-teal hover:bg-teal/5 flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}