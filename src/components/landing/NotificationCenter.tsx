'use client';

import { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bell, Package, MessageSquare, Sparkles, CheckCircle, Clock } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { cn } from '@/lib/utils';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'consultation' | 'ai' | 'system';
}

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Pesanan Berhasil', message: 'Templat Skripsi Manajemen Keuangan telah dikirim ke email Anda.', time: '2 jam lalu', read: false, type: 'order' },
  { id: 'n2', title: 'Jadwal Konsultasi', message: 'Konsultasi Analisis Data dijadwalkan untuk 25 Jan 2025.', time: '5 jam lalu', read: false, type: 'consultation' },
  { id: 'n3', title: 'AI Generate Selesai', message: '7 judul skripsi untuk Teknik Informatika - Data Science telah siap.', time: '1 hari lalu', read: true, type: 'ai' },
  { id: 'n4', title: 'Selamat Datang!', message: 'Akun Anda telah berhasil dibuat. Lengkapi profil untuk mulai.', time: '2 hari lalu', read: true, type: 'system' },
];

const TYPE_CONFIG = {
  order: { icon: Package, color: 'text-teal', bg: 'bg-teal/10' },
  consultation: { icon: MessageSquare, color: 'text-gold', bg: 'bg-gold/10' },
  ai: { icon: Sparkles, color: 'text-purple-500', bg: 'bg-purple-50' },
  system: { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
};

export function NotificationCenter() {
  const { user } = useAppStore();
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-teal/5"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 sm:w-96 p-0">
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <h3 className="font-semibold text-sm text-charcoal">Notifikasi</h3>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs text-teal hover:underline"
            >
              Tandai semua dibaca
            </button>
          )}
        </div>
        <ScrollArea className="max-h-80">
          {notifications.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Belum ada notifikasi</p>
            </div>
          ) : (
            <div className="divide-y divide-border/30">
              {notifications.map((n) => {
                const config = TYPE_CONFIG[n.type];
                return (
                  <button
                    key={n.id}
                    onClick={() => setNotifications((prev) => prev.map((x) => x.id === n.id ? { ...x, read: true } : x))}
                    className={cn(
                      'w-full text-left p-4 hover:bg-cream/50 transition-colors flex items-start gap-3',
                      !n.read && 'bg-teal/[0.02]'
                    )}
                  >
                    <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5', config.bg)}>
                      <config.icon className={cn('w-4 h-4', config.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className={cn('text-sm truncate', !n.read ? 'font-semibold text-charcoal' : 'font-medium text-charcoal-light')}>{n.title}</p>
                        {!n.read && <div className="w-2 h-2 rounded-full bg-teal shrink-0" />}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{n.message}</p>
                      <p className="text-[10px] text-muted-foreground/70 mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />{n.time}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </ScrollArea>
        {notifications.length > 0 && (
          <div className="border-t border-border/50 p-3 text-center">
            <button className="text-xs text-teal hover:underline font-medium">Lihat Semua Notifikasi</button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}