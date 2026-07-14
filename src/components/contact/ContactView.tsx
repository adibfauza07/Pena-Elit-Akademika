'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';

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
    <div className="pt-24 pb-16 min-h-screen bg-gradient-to-b from-cream/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-teal-gradient flex items-center justify-center shadow-lg shadow-teal/20">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Hubungi Kami</h1>
            </div>
          </div>
          <p className="text-muted-foreground max-w-2xl ml-[52px]">
            Kami siap membantu perjalanan akademik Anda. Hubungi kami kapan saja.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="animated-border">
                <Card className="border-0 shadow-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-teal to-teal-dark p-5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
                    <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2 relative z-10">
                      <Send className="w-5 h-5" />
                      Kirim Pesan
                    </h2>
                    <p className="text-sm text-white/70 mt-1 relative z-10">Isi formulir di bawah dan kami akan merespon dalam 24 jam.</p>
                  </div>
                  <CardContent className="p-6 lg:p-8">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium">Nama</Label>
                          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-xl premium-input" placeholder="Nama lengkap" required />
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Email</Label>
                          <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 rounded-xl premium-input" placeholder="nama@email.com" required />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium">No. WhatsApp</Label>
                          <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5 rounded-xl premium-input" placeholder="+62 8xx" />
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Subjek</Label>
                          <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-1.5 rounded-xl premium-input" placeholder="Topik pesan" required />
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Pesan</Label>
                        <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tuliskan pesan Anda..." className="mt-1.5 min-h-[120px] rounded-xl premium-input" required />
                      </div>
                      <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-teal to-teal-dark hover:from-teal-dark hover:to-teal-dark text-white py-5 shadow-lg shadow-teal/20 font-semibold shimmer-btn rounded-xl">
                        <Send className="w-4 h-4 mr-2" />{loading ? 'Mengirim...' : 'Kirim Pesan'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            {/* Contact Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-teal to-teal-dark text-white border-0 shadow-xl overflow-hidden hover-lift">
                <CardContent className="p-6 space-y-5">
                  <h3 className="font-serif text-lg font-bold flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    Informasi Kontak
                  </h3>
                  {[
                    { icon: Mail, label: 'Email', value: 'adibfauza07@gmail.com' },
                    { icon: Phone, label: 'WhatsApp', value: '081770450775' },
                    { icon: MapPin, label: 'Alamat', value: 'Kp. Sukarata, Cipaisan, Purwakarta, Jawa Barat - 41113' },
                    { icon: Clock, label: 'Jam Operasional', value: 'Senin - Sabtu, 08:00 - 21:00 WIB' },
                  ].map((c) => (
                    <div key={c.label} className="flex items-start gap-3 bg-white/[0.06] rounded-xl p-3 hover:bg-white/[0.12] transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        <c.icon className="w-4 h-4 text-white/80" />
                      </div>
                      <div>
                        <p className="text-[11px] text-white/50 uppercase tracking-wider">{c.label}</p>
                        <p className="text-sm font-medium">{c.value}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Decorative Map Illustration - hidden on mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="hidden sm:block"
            >
              <Card className="border border-border/40 shadow-sm overflow-hidden hover-lift">
                <CardContent className="p-0">
                  <div className="relative h-40 bg-gradient-to-br from-teal-50 to-cream-dark flex items-center justify-center overflow-hidden">
                    {/* Decorative grid pattern */}
                    <div className="absolute inset-0 opacity-[0.08]" style={{
                      backgroundImage: 'linear-gradient(rgba(13,148,136,1) 1px, transparent 1px), linear-gradient(90deg, rgba(13,148,136,1) 1px, transparent 1px)',
                      backgroundSize: '24px 24px'
                    }} />
                    {/* Decorative roads */}
                    <div className="absolute inset-0">
                      <div className="absolute top-1/2 left-0 right-0 h-px bg-teal/15" />
                      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-teal/15" />
                      <div className="absolute top-1/3 left-0 right-0 h-px bg-teal/10 rotate-12 origin-left" />
                      <div className="absolute bottom-1/3 left-0 right-0 h-px bg-teal/10 -rotate-6 origin-left" />
                    </div>
                    {/* Pulsing pin */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-5 h-5 rounded-full bg-teal relative pulse-pin shadow-lg shadow-teal/30" />
                      <div className="w-2 h-2 rounded-full bg-teal-dark mt-1" />
                      <span className="text-[10px] text-teal font-medium mt-1.5 tracking-wide">Purwakarta, Jawa Barat</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Social Media Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <Card className="border border-border/40 shadow-sm hover-lift">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-charcoal mb-3 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-teal/10 flex items-center justify-center">
                      <Instagram className="w-3.5 h-3.5 text-teal" />
                    </div>
                    Ikuti Kami
                  </h3>
                  <div className="flex gap-2">
                    {[
                      { Icon: Instagram, label: 'Instagram', color: 'hover:bg-pink-500 hover:text-white hover:border-pink-500' },
                      { Icon: Facebook, label: 'Facebook', color: 'hover:bg-blue-600 hover:text-white hover:border-blue-600' },
                      { Icon: Twitter, label: 'Twitter', color: 'hover:bg-sky-500 hover:text-white hover:border-sky-500' },
                      { Icon: MessageCircle, label: 'WhatsApp', color: 'hover:bg-green-500 hover:text-white hover:border-green-500' },
                    ].map(({ Icon, label, color }) => (
                      <button
                        key={label}
                        className={`w-10 h-10 rounded-xl border border-border flex items-center justify-center transition-all duration-300 text-muted-foreground ${color}`}
                        title={label}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}