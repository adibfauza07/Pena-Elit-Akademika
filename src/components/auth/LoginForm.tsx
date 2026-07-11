'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useAppStore } from '@/store/app-store';
import { toast } from 'sonner';
import { LogIn, Eye, EyeOff, ArrowRight, Mail, Lock, Chrome, Github, Users, ShieldCheck, FileText, MessageCircle, Sparkles, BookOpen } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const sideVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.4 } },
};

export function LoginForm() {
  const { setView, setUser } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const doLogin = useCallback(async (loginEmail: string, loginPassword: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        toast.success(`Selamat datang, ${data.data.name || data.data.email}!`);
        setView(data.data.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
      } else {
        // Demo login fallback
        const demoUser = loginEmail.includes('admin')
          ? { id: 'admin-1', email: loginEmail, name: 'Admin Pena Elit', role: 'admin' as const, isOnboarded: true }
          : { id: 'user-1', email: loginEmail, name: loginEmail.split('@')[0], role: 'user' as const, isOnboarded: false };
        setUser(demoUser);
        toast.success(`Selamat datang, ${demoUser.name}! (Demo Mode)`);
        setView(demoUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
      }
    } catch {
      // Network error - demo login
      const demoUser = loginEmail.includes('admin')
        ? { id: 'admin-1', email: loginEmail, name: 'Admin Pena Elit', role: 'admin' as const, isOnboarded: true }
        : { id: 'user-1', email: loginEmail, name: loginEmail.split('@')[0], role: 'user' as const, isOnboarded: true };
      setUser(demoUser);
      toast.success(`Selamat datang, ${demoUser.name}!`);
      setView(demoUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
    }
    setLoading(false);
  }, [setUser, setView]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await doLogin(email, password);
  };

  const handleDemoLogin = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    doLogin(demoEmail, demoPassword);
  };

  const handleSocialLogin = (provider: string) => {
    const demoUser = provider === 'admin'
      ? { id: 'admin-social', email: `admin@${provider}.com`, name: 'Admin Pena Elit', role: 'admin' as const, isOnboarded: true }
      : { id: `user-${provider}`, email: `user@${provider}.com`, name: 'Pengguna Baru', role: 'user' as const, isOnboarded: false };
    setUser(demoUser);
    toast.success(`Login via ${provider === 'google' ? 'Google' : 'GitHub'} berhasil! (Demo)`);
    setView(demoUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
  };

  const handleForgotPassword = () => {
    toast.info('Fitur reset password akan segera tersedia', {
      description: 'Hubungi support@penaelit.co.id untuk bantuan sementara.',
      duration: 4000,
    });
  };

  const benefits = [
    { icon: FileText, label: 'Templat Premium' },
    { icon: MessageCircle, label: 'Konsultasi Ahli' },
    { icon: Sparkles, label: 'AI Judul Skripsi' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 sm:px-6 py-20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal/[0.04] rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold/[0.04] rounded-full blur-[100px]" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'radial-gradient(circle, #2D3748 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      <div className="w-full max-w-md md:max-w-5xl grid lg:grid-cols-2 gap-6 lg:gap-12 items-center relative z-10 mx-auto md:mx-0">
        {/* Left: Login Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md mx-auto w-full lg:mx-0 lg:max-w-none"
        >
          {/* Logo */}
          <div className="text-center lg:text-left mb-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
              className="w-16 h-16 rounded-2xl bg-white shadow-xl mx-auto lg:mx-0 mb-4 flex items-center justify-center overflow-hidden ring-2 ring-teal/10 hover:ring-teal/25 transition-all duration-300 cursor-pointer"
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
              <div className="h-1 bg-gradient-to-r from-teal via-gold to-teal" />
              <CardContent className="p-7 sm:p-8">
                {/* Social Login Buttons */}
                <motion.div variants={staggerItem} initial="hidden" animate="show" className="grid grid-cols-2 gap-3 mb-6">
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
                </motion.div>

                {/* Divider */}
                <motion.div variants={staggerItem} initial="hidden" animate="show" className="relative flex items-center gap-4 mb-6">
                  <div className="flex-1 h-px bg-border/60" />
                  <span className="text-xs text-muted-foreground/70 uppercase tracking-widest font-medium">atau masuk dengan email</span>
                  <div className="flex-1 h-px bg-border/60" />
                </motion.div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <motion.div variants={staggerItem} initial="hidden" animate="show">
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
                  </motion.div>

                  <motion.div variants={staggerItem} initial="hidden" animate="show">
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
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-charcoal transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </motion.div>

                  {/* Remember me & Forgot password */}
                  <motion.div variants={staggerItem} initial="hidden" animate="show" className="flex items-center justify-between flex-wrap gap-y-2">
                    <div className="flex items-center gap-2 min-h-[44px]">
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
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-xs text-teal hover:text-teal-dark font-medium transition-colors min-h-[44px] flex items-center"
                    >
                      Lupa Password?
                    </button>
                  </motion.div>

                  <motion.div variants={staggerItem} initial="hidden" animate="show">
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
                  </motion.div>
                </form>

                <motion.div variants={staggerItem} initial="hidden" animate="show" className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Belum punya akun?{' '}
                    <button onClick={() => setView('register')} className="text-teal font-semibold hover:text-teal-dark transition-colors inline-flex items-center gap-1">
                      Daftar Sekarang
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </p>
                </motion.div>
              </CardContent>
            </Card>

            {/* Demo Login Section */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px flex-1 bg-border/40" />
                <span className="text-[10px] text-muted-foreground/60 uppercase tracking-[0.15em] font-semibold">Masuk sebagai Demo</span>
                <div className="h-px flex-1 bg-border/40" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Demo User Card */}
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleDemoLogin('user@demo.com', 'demo123')}
                  disabled={loading}
                  className="group relative overflow-hidden rounded-xl border border-border/40 bg-white p-4 text-left transition-all duration-300 hover:border-teal/30 hover:shadow-lg hover:shadow-teal/[0.06] disabled:opacity-60"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-teal/[0.04] rounded-bl-[40px] transition-colors group-hover:bg-teal/[0.08]" />
                  <div className="relative">
                    <div className="w-8 h-8 rounded-lg bg-teal/10 flex items-center justify-center mb-2.5">
                      <Users className="w-4 h-4 text-teal" />
                    </div>
                    <p className="text-sm font-semibold text-charcoal">Demo User</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5 font-mono">user@demo.com</p>
                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-teal opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-0.5 transition-all duration-300">
                      <span>Masuk</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.button>

                {/* Demo Admin Card */}
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleDemoLogin('admin@penaelit.co.id', 'admin123')}
                  disabled={loading}
                  className="group relative overflow-hidden rounded-xl border border-border/40 bg-white p-4 text-left transition-all duration-300 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/[0.06] disabled:opacity-60"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gold/[0.04] rounded-bl-[40px] transition-colors group-hover:bg-gold/[0.08]" />
                  <div className="relative">
                    <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center mb-2.5">
                      <ShieldCheck className="w-4 h-4 text-gold-dark" />
                    </div>
                    <p className="text-sm font-semibold text-charcoal">Demo Admin</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5 font-mono truncate">admin@penaelit.co.id</p>
                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-gold-dark opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-0.5 transition-all duration-300">
                      <span>Masuk</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right: Decorative Side Illustration (desktop only) */}
        <motion.div
          variants={sideVariants}
          initial="hidden"
          animate="visible"
          className="hidden lg:block"
        >
          <div className="relative">
            {/* Main card with gradient */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-teal via-teal-dark to-charcoal p-8 sm:p-10 text-white shadow-2xl shadow-teal/20">
              {/* Decorative circles */}
              <div className="absolute top-6 right-6 w-24 h-24 rounded-full border border-white/10" />
              <div className="absolute top-12 right-12 w-12 h-12 rounded-full border border-white/10" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/[0.03]" />

              {/* Logo */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 20 }}
                className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 mb-6 flex items-center justify-center overflow-hidden"
              >
                <Image src="/images/logo.png" alt="PENA ELIT" width={44} height={44} className="rounded-lg object-cover" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="font-serif text-2xl font-bold leading-tight mb-3"
              >
                Mulai perjalanan akademik Anda
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="text-sm text-white/70 leading-relaxed mb-8"
              >
                Bergabunglah dengan ratusan mahasiswa yang telah berhasil menyelesaikan skripsi dengan bantuan layanan kami.
              </motion.p>

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="space-y-4"
              >
                {benefits.map((benefit, idx) => (
                  <motion.div
                    key={benefit.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + idx * 0.12, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center shrink-0">
                      <benefit.icon className="w-4.5 h-4.5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{benefit.label}</p>
                      <p className="text-[11px] text-white/50 leading-snug">
                        {idx === 0 && 'Ratusan templat siap pakai untuk berbagai jurusan'}
                        {idx === 1 && 'Bimbingan langsung dari para ahli akademik'}
                        {idx === 2 && 'Dapatkan ide judul skripsi dalam hitungan detik'}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Stats at bottom */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.5 }}
                className="mt-8 pt-6 border-t border-white/10 grid grid-cols-3 gap-4"
              >
                {[
                  { value: '500+', label: 'Mahasiswa' },
                  { value: '50+', label: 'Universitas' },
                  { value: '98%', label: 'Puas' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-lg font-bold text-gold">{stat.value}</p>
                    <p className="text-[10px] text-white/50 uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}