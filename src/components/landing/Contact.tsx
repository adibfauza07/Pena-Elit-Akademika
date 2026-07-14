'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function Contact() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ title: 'Mohon lengkapi semua field yang wajib diisi.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast({ title: 'Pesan terkirim!', description: 'Kami akan menghubungi Anda segera.' });
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal section-divider pb-4">
            Hubungi Kami
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Ada pertanyaan? Tim kami siap membantu Anda 24/7
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Form */}
          <Card className="lg:col-span-3 border border-border">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Nama Lengkap *</Label>
                    <Input
                      id="contact-name"
                      placeholder="Nama Anda"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="bg-cream/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email *</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="email@contoh.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="bg-cream/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-phone">Nomor Telepon</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="08xxxxxxxxxx"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="bg-cream/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-msg">Pesan *</Label>
                  <Textarea
                    id="contact-msg"
                    placeholder="Tuliskan pertanyaan atau kebutuhan Anda..."
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="bg-cream/50 resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-teal hover:bg-teal-dark text-white font-semibold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 w-4 h-4" />
                      Kirim Pesan
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="card-premium bg-cream/30">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-teal" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal text-sm mb-1">Email</h4>
                  <p className="text-sm text-muted-foreground">adibfauza07@gmail.com</p>
                </div>
              </CardContent>
            </Card>
            <Card className="card-premium bg-cream/30">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold-dark" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal text-sm mb-1">WhatsApp</h4>
                  <p className="text-sm text-muted-foreground">081770450775</p>
                </div>
              </CardContent>
            </Card>
            <Card className="card-premium bg-cream/30">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-teal" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal text-sm mb-1">Lokasi</h4>
                  <p className="text-sm text-muted-foreground">
                    Kp. Sukarata, Cipaisan, Purwakarta,
                    <br />
                    Jawa Barat - 41113
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}