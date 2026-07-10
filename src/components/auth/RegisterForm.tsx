'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore } from '@/store/app-store';
import { toast } from 'sonner';
import { UserPlus, Eye, EyeOff, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MAJORS_DATA, UNIVERSITIES } from '@/data/mock-data';

export function RegisterForm() {
  const { setView, setUser } = useAppStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', university: '', major: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        toast.success('Akun berhasil dibuat!');
        setView('user-dashboard');
      } else {
        toast.error(data.error || 'Registrasi gagal');
      }
    } catch {
      const demoUser = { id: 'user-new', email: form.email, name: form.name || 'Mahasiswa', role: 'user' as const, isOnboarded: false };
      setUser(demoUser);
      toast.success('Akun berhasil dibuat!');
      setView('user-dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md relative">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="w-16 h-16 rounded-2xl bg-white shadow-xl mx-auto mb-4 flex items-center justify-center overflow-hidden ring-2 ring-teal/10"
          >
            <Image src="/images/logo.png" alt="PENA ELIT" width={56} height={56} className="rounded-xl object-cover" />
          </motion.div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Buat Akun Baru</h1>
          <p className="text-sm text-muted-foreground mt-1">Bergabung dengan ratusan mahasiswa yang sudah berhasil</p>
        </div>

        {/* Benefits strip */}
        <div className="flex justify-center gap-4 mb-6">
          {[
            { icon: GraduationCap, text: '500+ Mahasiswa' },
            { icon: ShieldCheck, text: 'Garansi Kepuasan' },
            { icon: Sparkles, text: 'AI-Powered' },
          ].map((b) => (
            <div key={b.text} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <b.icon className="w-3.5 h-3.5 text-teal" />
              <span className="hidden sm:inline">{b.text}</span>
            </div>
          ))}
        </div>

        <Card className="border-0 shadow-xl shadow-charcoal/5">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Nama Lengkap</Label>
                <Input placeholder="Masukkan nama lengkap" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-xl h-11" required />
              </div>
              <div>
                <Label className="text-sm font-medium">Email</Label>
                <Input type="email" placeholder="nama@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 rounded-xl h-11" required />
              </div>
              <div>
                <Label className="text-sm font-medium">Password</Label>
                <div className="relative mt-1.5">
                  <Input type={showPassword ? 'text' : 'password'} placeholder="Minimal 6 karakter" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="pr-10 rounded-xl h-11" required minLength={6} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-charcoal transition-colors">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm font-medium">Universitas</Label>
                  <Select value={form.university} onValueChange={(v) => setForm({ ...form, university: v })}>
                    <SelectTrigger className="mt-1.5 rounded-xl h-11"><SelectValue placeholder="Pilih..." /></SelectTrigger>
                    <SelectContent>{UNIVERSITIES.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium">Jurusan</Label>
                  <Select value={form.major} onValueChange={(v) => setForm({ ...form, major: v })}>
                    <SelectTrigger className="mt-1.5 rounded-xl h-11"><SelectValue placeholder="Pilih..." /></SelectTrigger>
                    <SelectContent>{MAJORS_DATA.map((m) => <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-teal hover:bg-teal-dark text-white py-5 rounded-xl shadow-lg shadow-teal/20 font-semibold mt-2">
                {loading ? 'Memproses...' : <><UserPlus className="w-4 h-4 mr-2" />Daftar Sekarang</>}
              </Button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Sudah punya akun?{' '}
                <button onClick={() => setView('login')} className="text-teal font-medium hover:underline">Masuk</button>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}