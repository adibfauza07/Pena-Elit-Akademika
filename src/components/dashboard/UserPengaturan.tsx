'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Loader2, User, Mail, Phone, Building2, GraduationCap, Save } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { useToast } from '@/hooks/use-toast';
import { UNIVERSITIES, MAJORS_DATA } from '@/data/mock-data';

export function UserPengaturan() {
  const { user, setUser } = useAppStore();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    university: '',
    major: '',
    phone: '',
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setUser({ ...user!, name: form.name, email: form.email });
    setLoading(false);
    toast({ title: 'Profil berhasil disimpan!' });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">Pengaturan</h1>
        <p className="text-sm text-muted-foreground mt-1">Kelola informasi profil Anda</p>
      </div>

      {/* Profile card */}
      <Card className="dash-card overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-teal via-teal-light to-gold" />
        <CardHeader className="pb-4">
          <div className="flex items-center gap-4">
            <div className="avatar-gradient-ring">
              <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center text-xl font-bold text-teal-dark">
                {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
              </div>
            </div>
            <div>
              <CardTitle className="text-base">{user?.name}</CardTitle>
              <p className="text-sm text-muted-foreground mt-0.5">{user?.email}</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="dash-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <User className="w-4 h-4 text-teal" />
            Informasi Pribadi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="set-name" className="text-sm font-medium">Nama Lengkap</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                  <Input
                    id="set-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-premium bg-cream/30 pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="set-email" className="text-sm font-medium">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                  <Input
                    id="set-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-premium bg-cream/30 pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="set-phone" className="text-sm font-medium">Nomor WhatsApp</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                <Input
                  id="set-phone"
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input-premium bg-cream/30 pl-10"
                />
              </div>
            </div>

            <Separator />

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-muted-foreground" /> Universitas
                </Label>
                <Select
                  value={form.university}
                  onValueChange={(v) => setForm({ ...form, university: v })}
                >
                  <SelectTrigger className="input-premium bg-cream/30">
                    <SelectValue placeholder="Pilih universitas" />
                  </SelectTrigger>
                  <SelectContent>
                    {UNIVERSITIES.map((u) => (
                      <SelectItem key={u} value={u}>{u}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-muted-foreground" /> Program Studi
                </Label>
                <Select
                  value={form.major}
                  onValueChange={(v) => setForm({ ...form, major: v })}
                >
                  <SelectTrigger className="input-premium bg-cream/30">
                    <SelectValue placeholder="Pilih program studi" />
                  </SelectTrigger>
                  <SelectContent>
                    {MAJORS_DATA.map((m) => (
                      <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <Button
              type="submit"
              className="bg-teal hover:bg-teal-dark text-white font-semibold shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/25 transition-all duration-200"
              disabled={loading}
            >
              {loading ? (
                <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Menyimpan...</>
              ) : (
                <><Save className="mr-2 w-4 h-4" /> Simpan Perubahan</>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}