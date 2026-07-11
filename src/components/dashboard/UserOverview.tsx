'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppStore } from '@/store/app-store';
import { FileText, MessageSquare, Sparkles, TrendingUp, ArrowUpRight, Clock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export function UserOverview() {
  const { user, setView } = useAppStore();
  const { toast } = useToast();

  const stats = [
    { label: 'Total Pesanan', value: '3', icon: FileText, color: 'text-teal', bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: '+2 bulan ini', trendUp: true },
    { label: 'Konsultasi Aktif', value: '1', icon: MessageSquare, color: 'text-gold-dark', bg: 'bg-gradient-to-br from-gold/15 to-gold/5', trend: '1 terjadwal', trendUp: true },
    { label: 'AI Generasi', value: '12', icon: Sparkles, color: 'text-teal', bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: '+5 minggu ini', trendUp: true },
    { label: 'Tingkat Kepuasan', value: '100%', icon: TrendingUp, color: 'text-teal', bg: 'bg-gradient-to-br from-teal/15 to-teal/5', trend: 'Sempurna', trendUp: true },
  ];

  const recentActivity = [
    { text: 'Pesanan templat skripsi Manajemen Keuangan', time: '2 jam lalu', type: 'order', icon: FileText },
    { text: 'Konsultasi proposal — Jadwal dikonfirmasi', time: '1 hari lalu', type: 'consultation', icon: MessageSquare },
    { text: '5 judul skripsi dihasilkan (Teknik Informatika)', time: '2 hari lalu', type: 'ai', icon: Sparkles },
    { text: 'Proofreading jurnal selesai', time: '5 hari lalu', type: 'order', icon: FileText },
  ];

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'order': return 'bg-teal/8 text-teal-dark border-teal/10';
      case 'consultation': return 'bg-gold/10 text-gold-dark border-gold/15';
      case 'ai': return 'bg-teal/8 text-teal border-teal/10';
      default: return '';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'order': return 'Pesanan';
      case 'consultation': return 'Konsultasi';
      case 'ai': return 'AI';
      default: return type;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="font-serif text-2xl font-bold text-charcoal">
          Selamat datang, <span className="text-gold-gradient">{user?.name?.split(' ')[0] || 'Pengguna'}</span>! ✨
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Berikut ringkasan aktivitas akademik Anda.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
        {stats.map((s) => (
          <Card key={s.label} className="dash-card stat-card-shimmer group">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`admin-stat-icon w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center`}>
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                {s.trendUp && (
                  <div className="flex items-center gap-0.5 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-medium">{s.trend}</span>
                  </div>
                )}
              </div>
              <p className="font-serif text-2xl font-bold text-charcoal">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
              <p className="text-[10px] text-muted-foreground/50 mt-1">Diperbarui 2 menit lalu</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 dash-card">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal" />
                Aktivitas Terbaru
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-1">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 py-3 border-b border-border/50 last:border-0 group hover:bg-cream/50 -mx-2 px-2 rounded-lg transition-colors duration-200">
                <div className="w-8 h-8 rounded-lg bg-cream flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-teal/10 transition-colors duration-200">
                  <a.icon className="w-4 h-4 text-muted-foreground group-hover:text-teal transition-colors duration-200" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-charcoal">{a.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.time}</p>
                </div>
                <Badge variant="outline" className={`text-[10px] shrink-0 border ${getTypeBadge(a.type)}`}>
                  {getTypeLabel(a.type)}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="dash-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Zap className="w-4 h-4 text-gold" />
              Aksi Cepat
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-sm border-border/60 hover:border-teal/30 hover:bg-teal/5 hover:text-teal transition-all duration-200"
              onClick={() => setView('templates')}
            >
              <FileText className="mr-2 w-4 h-4 text-teal" /> Cari Templat Baru
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-sm border-border/60 hover:border-gold/30 hover:bg-gold/5 hover:text-gold-dark transition-all duration-200"
              onClick={() => setView('consultation')}
            >
              <MessageSquare className="mr-2 w-4 h-4 text-gold-dark" /> Konsultasi
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-sm border-border/60 hover:border-teal/30 hover:bg-teal/5 hover:text-teal transition-all duration-200"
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