'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppStore } from '@/store/app-store';
import { toast } from 'sonner';
import { LogIn, Eye, EyeOff, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export function LoginForm() {
  const { setView, setUser } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-teal/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="w-16 h-16 rounded-2xl bg-white shadow-xl mx-auto mb-4 flex items-center justify-center overflow-hidden ring-2 ring-teal/10"
          >
            <Image src="/images/logo.png" alt="PENA ELIT" width={56} height={56} className="rounded-xl object-cover" />
          </motion.div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Masuk ke Akun Anda</h1>
          <p className="text-sm text-muted-foreground mt-1">Akses dashboard dan kelola pesanan Anda</p>
        </div>

        <Card className="border-0 shadow-xl shadow-charcoal/5">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Email</Label>
                <Input
                  type="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 rounded-xl h-11"
                  required
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Password</Label>
                <div className="relative mt-1.5">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10 rounded-xl h-11"
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-charcoal transition-colors">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-teal hover:bg-teal-dark text-white py-5 rounded-xl shadow-lg shadow-teal/20 font-semibold">
                {loading ? 'Memproses...' : <><LogIn className="w-4 h-4 mr-2" />Masuk</>}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Belum punya akun?{' '}
                <button onClick={() => setView('register')} className="text-teal font-medium hover:underline">
                  Daftar Sekarang
                </button>
              </p>
            </div>

            <div className="mt-4 p-3 bg-cream rounded-xl border border-border/30">
              <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
                <span className="font-medium text-charcoal-light">Demo Mode:</span> masukkan email apapun untuk login. Tambahkan &quot;admin&quot; di email untuk akses admin dashboard.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}