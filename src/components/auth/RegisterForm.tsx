'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore } from '@/store/app-store';
import { toast } from 'sonner';
import { UserPlus, Eye, EyeOff, GraduationCap, ShieldCheck, Sparkles, ArrowRight, Mail, Lock, User, Building2, BookOpen, Chrome, Github } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MAJORS_DATA, UNIVERSITIES } from '@/data/mock-data';

export function RegisterForm() {
  const { setView, setUser } = useAppStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', university: '', major: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) {
      toast.error('Silakan setujui syarat dan ketentuan');
      return;
    }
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

  const handleSocialRegister = (provider: string) => {
    const demoUser = { id: `user-${provider}`, email: `user@${provider}.com`, name: 'Pengguna Baru', role: 'user' as const, isOnboarded: false };
    setUser(demoUser);
    toast.success(`Registrasi via ${provider === 'google' ? 'Google' : 'GitHub'} berhasil! (Demo)`);
    setView('user-dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal/[0.04] rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/[0.04] rounded-full blur-[100px]" />
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'radial-gradient(circle, #2D3748 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg relative z-10"
      >
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            className="w-16 h-16 rounded-2xl bg-white shadow-xl mx-auto mb-4 flex items-center justify-center overflow-hidden ring-2 ring-teal/10 hover:ring-teal/25 transition-all duration-300 cursor-pointer"
            onClick={() => { setView('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <Image src="/images/logo.png" alt="PENA ELIT" width={56} height={56} className="rounded-xl object-cover" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-2xl font-bold text-charcoal"
          >
            Buat Akun Baru
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-muted-foreground mt-1.5"
          >
            Bergabung dengan ratusan mahasiswa yang sudah berhasil
          </motion.p>
        </div>

        {/* Benefits strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex justify-center gap-5 mb-6"
        >
          {[
            { icon: GraduationCap, text: '500+ Mahasiswa', color: 'text-teal' },
            { icon: ShieldCheck, text: 'Garansi Kepuasan', color: 'text-gold-dark' },
            { icon: Sparkles, text: 'AI-Powered', color: 'text-teal' },
          ].map((b) => (
            <div key={b.text} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className={`w-6 h-6 rounded-lg bg-cream flex items-center justify-center`}>
                <b.icon className={`w-3.5 h-3.5 ${b.color}`} />
              </div>
              <span className="hidden sm:inline font-medium">{b.text}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="border-0 shadow-xl shadow-charcoal/[0.06] rounded-2xl overflow-hidden">
            {/* Top accent line */}
            <div className="h-1 bg-gradient-to-r from-teal via-gold to-teal" />

            <CardContent className="p-7 sm:p-8">
              {/* Social Register Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02, borderColor: 'rgba(226,217,204,1)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSocialRegister('google')}
                  className="flex items-center justify-center gap-2.5 h-11 rounded-xl border border-border/60 bg-white hover:bg-cream/50 text-sm font-medium text-charcoal transition-all duration-200 group"
                >
                  <Chrome className="w-4 h-4 text-charcoal-light group-hover:text-teal transition-colors" />
                  Daftar dengan Google
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, borderColor: 'rgba(226,217,204,1)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSocialRegister('github')}
                  className="flex items-center justify-center gap-2.5 h-11 rounded-xl border border-border/60 bg-white hover:bg-cream/50 text-sm font-medium text-charcoal transition-all duration-200 group"
                >
                  <Github className="w-4 h-4 text-charcoal-light group-hover:text-charcoal transition-colors" />
                  Daftar dengan GitHub
                </motion.button>
              </div>

              {/* Divider */}
              <div className="relative flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-border/60" />
                <span className="text-xs text-muted-foreground/70 uppercase tracking-widest font-medium">atau daftar manual</span>
                <div className="flex-1 h-px bg-border/60" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-charcoal-light flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-muted-foreground" />
                    Nama Lengkap
                  </Label>
                  <Input
                    placeholder="Masukkan nama lengkap"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="mt-1.5 rounded-xl h-11 border-border/60 focus:border-teal focus:ring-teal/20 transition-all"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-charcoal-light flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                    Email
                  </Label>
                  <Input
                    type="email"
                    placeholder="nama@email.com"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="mt-1.5 rounded-xl h-11 border-border/60 focus:border-teal focus:ring-teal/20 transition-all"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-charcoal-light flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                    Password
                  </Label>
                  <div className="relative mt-1.5">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Minimal 6 karakter"
                      value={form.password}
                      onChange={(e) => updateField('password', e.target.value)}
                      className="pr-10 rounded-xl h-11 border-border/60 focus:border-teal focus:ring-teal/20 transition-all"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-charcoal transition-colors p-0.5"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {/* Password strength indicator */}
                  {form.password && (
                    <div className="mt-2 flex gap-1">
                      {[1, 2, 3, 4].map((level) => {
                        const strength = form.password.length >= 8 && /[A-Z]/.test(form.password) && /[0-9]/.test(form.password) ? 4
                          : form.password.length >= 6 ? 2 : 1;
                        return (
                          <div
                            key={level}
                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                              level <= strength
                                ? strength <= 1 ? 'bg-rose-400'
                                  : strength <= 2 ? 'bg-amber-400'
                                    : strength <= 3 ? 'bg-teal'
                                      : 'bg-teal'
                                : 'bg-border/60'
                            }`}
                          />
                        );
                      })}
                      <span className="text-[10px] text-muted-foreground ml-2">
                        {form.password.length < 6 ? 'Terlalu pendek'
                          : form.password.length < 8 ? 'Lemah'
                            : 'Kuat'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-sm font-medium text-charcoal-light flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
                      Universitas
                    </Label>
                    <Select value={form.university} onValueChange={(v) => updateField('university', v)}>
                      <SelectTrigger className="mt-1.5 rounded-xl h-11 border-border/60">
                        <SelectValue placeholder="Pilih..." />
                      </SelectTrigger>
                      <SelectContent>
                        {UNIVERSITIES.map((u) => (
                          <SelectItem key={u} value={u}>{u}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-charcoal-light flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-muted-foreground" />
                      Jurusan
                    </Label>
                    <Select value={form.major} onValueChange={(v) => updateField('major', v)}>
                      <SelectTrigger className="mt-1.5 rounded-xl h-11 border-border/60">
                        <SelectValue placeholder="Pilih..." />
                      </SelectTrigger>
                      <SelectContent>
                        {MAJORS_DATA.map((m) => (
                          <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Terms checkbox */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-border text-teal focus:ring-teal/20 accent-teal cursor-pointer"
                  />
                  <Label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed cursor-pointer select-none">
                    Saya menyetujui{' '}
                    <button type="button" className="text-teal hover:underline font-medium">Syarat & Ketentuan</button>
                    {' '}dan{' '}
                    <button type="button" className="text-teal hover:underline font-medium">Kebijakan Privasi</button>
                  </Label>
                </div>

                <Button
                  type="submit"
                  disabled={loading || !agreedToTerms}
                  className="w-full bg-teal-gradient hover:opacity-90 text-white py-5 rounded-xl shadow-lg shadow-teal/20 font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-teal/25 group relative overflow-disabled"
                >
                  {loading ? (
                    <span className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Memproses...
                    </span>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 mr-2 group-hover:translate-x-0.5 transition-transform" />
                      Daftar Sekarang
                      <ArrowRight className="w-4 h-4 ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Sudah punya akun?{' '}
                  <button onClick={() => setView('login')} className="text-teal font-semibold hover:text-teal-dark transition-colors inline-flex items-center gap-1">
                    Masuk
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}