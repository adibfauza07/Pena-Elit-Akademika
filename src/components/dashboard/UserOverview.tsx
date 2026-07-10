'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppStore } from '@/store/app-store';
import { FileText, MessageSquare, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export function UserOverview() {
  const { user, setView } = useAppStore();
  const { toast } = useToast();

  const stats = [
    { label: 'Total Pesanan', value: '3', icon: FileText, color: 'text-teal', bg: 'bg-teal-50' },
    { label: 'Konsultasi Aktif', value: '1', icon: MessageSquare, color: 'text-gold-dark', bg: 'bg-gold/10' },
    { label: 'AI Generasi', value: '12', icon: Sparkles, color: 'text-teal', bg: 'bg-teal-50' },
    { label: 'Tingkat Kepuasan', value: '100%', icon: TrendingUp, color: 'text-teal', bg: 'bg-teal-50' },
  ];

  const recentActivity = [
    { text: 'Pesanan templat skripsi Manajemen Keuangan', time: '2 jam lalu', type: 'order' },
    { text: 'Konsultasi proposal — Jadwal dikonfirmasi', time: '1 hari lalu', type: 'consultation' },
    { text: '5 judul skripsi dihasilkan (Teknik Informatika)', time: '2 hari lalu', type: 'ai' },
    { text: 'Proofreading jurnal selesai', time: '5 hari lalu', type: 'order' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">
          Selamat datang, {user?.name || 'Pengguna'}!
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Berikut ringkasan aktivitas akademik Anda.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="card-premium">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
              </div>
              <p className="font-serif text-2xl font-bold text-charcoal">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                <div className="w-2 h-2 rounded-full bg-teal mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-charcoal">{a.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.time}</p>
                </div>
                <Badge variant="secondary" className="text-xs shrink-0">
                  {a.type === 'order' ? 'Pesanan' : a.type === 'consultation' ? 'Konsultasi' : 'AI'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Aksi Cepat</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-sm"
              onClick={() => setView('templates')}
            >
              <FileText className="mr-2 w-4 h-4 text-teal" /> Cari Templat Baru
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-sm"
              onClick={() => setView('consultation')}
            >
              <MessageSquare className="mr-2 w-4 h-4 text-gold-dark" /> Konsultasi
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-sm"
              onClick={() => setView('ai-generator')}
            >
              <Sparkles className="mr-2 w-4 h-4 text-teal" /> Generator Judul AI
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}