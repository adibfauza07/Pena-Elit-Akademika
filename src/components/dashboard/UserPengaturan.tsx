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
import { Loader2 } from 'lucide-react';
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

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Informasi Pribadi</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="set-name">Nama Lengkap</Label>
                <Input
                  id="set-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-cream/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="set-email">Email</Label>
                <Input
                  id="set-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-cream/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="set-phone">Nomor WhatsApp</Label>
              <Input
                id="set-phone"
                type="tel"
                placeholder="08xxxxxxxxxx"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="bg-cream/50"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Universitas</Label>
                <Select
                  value={form.university}
                  onValueChange={(v) => setForm({ ...form, university: v })}
                >
                  <SelectTrigger className="bg-cream/50">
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
                <Label>Program Studi</Label>
                <Select
                  value={form.major}
                  onValueChange={(v) => setForm({ ...form, major: v })}
                >
                  <SelectTrigger className="bg-cream/50">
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
              className="bg-teal hover:bg-teal-dark text-white font-semibold"
              disabled={loading}
            >
              {loading ? (
                <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Menyimpan...</>
              ) : (
                'Simpan Perubahan'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}