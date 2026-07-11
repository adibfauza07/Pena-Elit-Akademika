'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useAppStore } from '@/store/app-store';
import { toast } from 'sonner';
import { LogIn, Eye, EyeOff, ArrowRight, Mail, Lock, Chrome, Github } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export function LoginForm() {
  const { setView, setUser } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        toast.success(`Selamat datang, ${data.data.name || data.data.email}!`);
        setView(data.data.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
      } else {
        // Demo login fallback
        const demoUser = email.includes('admin')
          ? { id: 'admin-1', email, name: 'Admin Pena Elit', role: 'admin' as const, isOnboarded: true }
          : { id: 'user-1', email, name: email.split('@')[0], role: 'user' as const, isOnboarded: false };
        setUser(demoUser);
        toast.success(`Selamat datang, ${demoUser.name}! (Demo Mode)`);
        setView(demoUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
      }
    } catch {
      // Network error - demo login
      const demoUser = email.includes('admin')
        ? { id: 'admin-1', email, name: 'Admin Pena Elit', role: 'admin' as const, isOnboarded: true }
        : { id: 'user-1', email, name: email.split('@')[0], role: 'user' as const, isOnboarded: true };
      setUser(demoUser);
      toast.success(`Selamat datang, ${demoUser.name}!`);
      setView(demoUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
    }
    setLoading(false);
  };

  const handleSocialLogin = (provider: string) => {
    const demoUser = provider === 'admin'
      ? { id: 'admin-social', email: `admin@${provider}.com`, name: 'Admin Pena Elit', role: 'admin' as const, isOnboarded: true }
      : { id: `user-${provider}`, email: `user@${provider}.com`, name: 'Pengguna Baru', role: 'user' as const, isOnboarded: false };
    setUser(demoUser);
    toast.success(`Login via ${provider === 'google' ? 'Google' : 'GitHub'} berhasil! (Demo)`);
    setView(demoUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal/[0.04] rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold/[0.04] rounded-full blur-[100px]" />
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'radial-gradient(circle, #2D3748 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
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
            Masuk ke Akun Anda
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-muted-foreground mt-1.5"
          >
            Akses dashboard dan kelola pesanan Anda
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="border-0 shadow-xl shadow-charcoal/[0.06] rounded-2xl overflow-hidden">
            {/* Top accent line */}
            <div className="h-1 bg-gradient-to-r from-teal via-gold to-teal" />

            <CardContent className="p-7 sm:p-8">
              {/* Social Login Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02, borderColor: 'rgba(226,217,204,1)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSocialLogin('google')}
                  className="flex items-center justify-center gap-2.5 h-11 rounded-xl border border-border/60 bg-white hover:bg-cream/50 text-sm font-medium text-charcoal transition-all duration-200 group"
                >
                  <Chrome className="w-4 h-4 text-charcoal-light group-hover:text-teal transition-colors" />
                  Google
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, borderColor: 'rgba(226,217,204,1)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSocialLogin('github')}
                  className="flex items-center justify-center gap-2.5 h-11 rounded-xl border border-border/60 bg-white hover:bg-cream/50 text-sm font-medium text-charcoal transition-all duration-200 group"
                >
                  <Github className="w-4 h-4 text-charcoal-light group-hover:text-charcoal transition-colors" />
                  GitHub
                </motion.button>
              </div>

              {/* Divider */}
              <div className="relative flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-border/60" />
                <span className="text-xs text-muted-foreground/70 uppercase tracking-widest font-medium">atau masuk dengan email</span>
                <div className="flex-1 h-px bg-border/60" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-charcoal-light flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                    Email
                  </Label>
                  <Input
                    type="email"
                    placeholder="nama@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                      placeholder="Masukkan password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pr-10 rounded-xl h-11 border-border/60 focus:border-teal focus:ring-teal/20 transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-charcoal transition-colors p-0.5"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember me & Forgot password */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(v) => setRememberMe(v === true)}
                      className="border-border/60 data-[state=checked]:bg-teal data-[state=checked]:border-teal"
                    />
                    <Label htmlFor="remember" className="text-xs text-muted-foreground cursor-pointer select-none">
                      Ingat saya
                    </Label>
                  </div>
                  <button type="button" className="text-xs text-teal hover:text-teal-dark font-medium transition-colors">
                    Lupa password?
                  </button>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-teal-gradient hover:opacity-90 text-white py-5 rounded-xl shadow-lg shadow-teal/20 font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-teal/25 group relative overflow-hidden"
                >
                  {loading ? (
                    <span className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Memproses...
                    </span>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4 mr-2 group-hover:translate-x-0.5 transition-transform" />
                      Masuk
                      <ArrowRight className="w-4 h-4 ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Belum punya akun?{' '}
                  <button onClick={() => setView('register')} className="text-teal font-semibold hover:text-teal-dark transition-colors inline-flex items-center gap-1">
                    Daftar Sekarang
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Demo mode notice */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-4 p-3.5 bg-white/80 backdrop-blur-sm rounded-xl border border-border/30 shadow-sm"
          >
            <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
              <span className="font-semibold text-charcoal-light">Demo Mode:</span> masukkan email apapun untuk login. Tambahkan &quot;admin&quot; di email untuk akses admin dashboard.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}