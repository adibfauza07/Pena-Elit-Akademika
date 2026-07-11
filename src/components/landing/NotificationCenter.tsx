'use client';

import { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bell, Package, MessageSquare, Sparkles, CheckCircle, Clock, Trash2, ArrowLeft, Eye, EyeOff, Inbox, ShoppingBag, MessageCircle, Settings } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Notification {
  id: string;
  title: string;
  message: string;
  fullMessage?: string;
  time: string;
  read: boolean;
  type: 'order' | 'consultation' | 'ai' | 'system';
  actionLabel?: string;
  actionView?: string;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Pesanan Berhasil',
    message: 'Templat Skripsi Manajemen Keuangan telah dikirim ke email Anda.',
    fullMessage: 'Templat Skripsi Manajemen Keuangan (Format APA 7th Edition) telah berhasil dikirim ke email Anda. File berisi 45 halaman lengkap dengan cover, daftar isi, bab 1-5, daftar pustaka, dan lampiran. Anda bisa langsung mengedit sesuai kebutuhan. Jika ada pertanyaan, silakan hubungi tim support kami melalui fitur konsultasi.',
    time: '2 jam lalu',
    read: false,
    type: 'order',
    actionLabel: 'Lihat Pesanan',
    actionView: 'user-dashboard',
  },
  {
    id: 'n2',
    title: 'Jadwal Konsultasi',
    message: 'Konsultasi Analisis Data dijadwalkan untuk 25 Jan 2025.',
    fullMessage: 'Konsultasi Analisis Data dengan Dr. Sari Indah telah dikonfirmasi untuk tanggal 25 Januari 2025 pukul 14:00 WIB via Zoom. Topik yang akan dibahas mencakup: pemilihan metode analisis yang tepat, pengolahan data menggunakan SPSS, interpretasi hasil output, dan penyusunan laporan analisis. Pastikan koneksi internet Anda stabil sebelum sesi dimulai.',
    time: '5 jam lalu',
    read: false,
    type: 'consultation',
    actionLabel: 'Lihat Konsultasi',
    actionView: 'user-dashboard',
  },
  {
    id: 'n3',
    title: 'AI Generate Selesai',
    message: '7 judul skripsi untuk Teknik Informatika - Data Science telah siap.',
    fullMessage: 'Pembuatan judul skripsi menggunakan AI telah selesai. Berikut 7 rekomendasi judul untuk jurusan Teknik Informatika - Spesialisasi Data Science:\n\n1. Analisis Sentimen Masyarakat Terhadap Kebijakan Pendidikan Menggunakan Metode NLP dan Machine Learning\n2. Penerapan Algoritma Random Forest untuk Prediksi Kelulusan Mahasiswa Berdasarkan Data Akademik\n3. Sistem Rekomendasi Mata Kuliah Berbasis Collaborative Filtering dengan Pendekatan Deep Learning\n4. Implementasi Computer Vision untuk Deteksi Plagiarisme pada Dokumen Akademik\n5. Optimasi Proses ETL pada Data Warehouse Pendidikan Tinggi Menggunakan Apache Spark\n6. Analisis Prediktif Perilaku Mahasiswa Menggunakan Time Series Forecasting\n7. Pengembangan Chatbot Akademik Menggunakan Large Language Model untuk Bimbingan Skripsi\n\nSetiap judul telah melalui proses validasi orisinalitas dan relevansi.',
    time: '1 hari lalu',
    read: true,
    type: 'ai',
    actionLabel: 'Lihat Hasil AI',
    actionView: 'ai-generator',
  },
  {
    id: 'n4',
    title: 'Selamat Datang!',
    message: 'Akun Anda telah berhasil dibuat. Lengkapi profil untuk mulai.',
    fullMessage: 'Selamat bergabung di PENA ELIT AKADEMIKA! Akun Anda telah berhasil dibuat dan siap digunakan. Untuk pengalaman terbaik, kami menyarankan Anda melengkapi profil terlebih dahulu dengan informasi universitas, jurusan, dan semester saat ini. Hal ini akan membantu kami memberikan rekomendasi templat dan layanan yang lebih relevan sesuai kebutuhan akademik Anda.',
    time: '2 hari lalu',
    read: true,
    type: 'system',
  },
];

const TYPE_CONFIG = {
  order: { icon: Package, color: 'text-teal', bg: 'bg-teal/10' },
  consultation: { icon: MessageSquare, color: 'text-gold', bg: 'bg-gold/10' },
  ai: { icon: Sparkles, color: 'text-purple-500', bg: 'bg-purple-50' },
  system: { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
};

type CategoryFilter = 'all' | 'order' | 'consultation' | 'system';

const CATEGORIES: { key: CategoryFilter; label: string; icon: typeof Bell }[] = [
  { key: 'all', label: 'Semua', icon: Inbox },
  { key: 'order', label: 'Pesanan', icon: ShoppingBag },
  { key: 'consultation', label: 'Konsultasi', icon: MessageCircle },
  { key: 'system', label: 'Sistem', icon: Settings },
];

export function NotificationCenter() {
  const { user, setView } = useAppStore();
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [open, setOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (!user) return null;

  const filteredNotifications = activeFilter === 'all'
    ? notifications
    : notifications.filter((n) => n.type === activeFilter);

  const toggleRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
    setSelectedNotification(null);
  };

  const openDetail = (n: Notification) => {
    setSelectedNotification(n);
    if (!n.read) {
      setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
    }
  };

  const handleAction = () => {
    if (selectedNotification?.actionView) {
      setOpen(false);
      setSelectedNotification(null);
      setView(selectedNotification.actionView as 'user-dashboard' | 'ai-generator' | 'templates' | 'consultation');
    }
  };

  const typeConfig = (type: Notification['type']) => TYPE_CONFIG[type];

  return (
    <Popover open={open} onOpenChange={(v) => { setOpen(v); if (!v) setSelectedNotification(null); }}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-teal/5"
        >
          <Bell className="w-5 h-5" />
          <AnimatePresence mode="wait">
            {unreadCount > 0 && (
              <motion.span
                key={unreadCount}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm"
              >
                {unreadCount}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-[calc(100vw-2rem)] sm:w-96 p-0 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-border/50">
          <h3 className="font-semibold text-sm text-charcoal">Notifikasi</h3>
          <div className="flex items-center gap-2">
            {notifications.length > 0 && (
              <button
                onClick={clearAll}
                className="text-[11px] text-muted-foreground hover:text-red-500 font-medium transition-colors inline-flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                Hapus Semua
              </button>
            )}
            {unreadCount > 0 && !selectedNotification && (
              <button
                onClick={markAllRead}
                className="text-[11px] text-teal hover:underline font-medium"
              >
                Tandai semua dibaca
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        {!selectedNotification && (
          <div className="flex items-center gap-1 px-3 sm:px-4 py-2.5 border-b border-border/30 bg-cream/30 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => {
              const count = cat.key === 'all'
                ? notifications.length
                : notifications.filter((n) => n.type === cat.key).length;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveFilter(cat.key)}
                  className={cn(
                    'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-200 whitespace-nowrap shrink-0',
                    activeFilter === cat.key
                      ? 'bg-white text-teal shadow-sm border border-teal/20'
                      : 'text-muted-foreground hover:text-charcoal hover:bg-white/60'
                  )}
                >
                  <cat.icon className="w-3 h-3" />
                  <span>{cat.label}</span>
                  {count > 0 && (
                    <span className={cn(
                      'text-[9px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-semibold',
                      activeFilter === cat.key ? 'bg-teal/10 text-teal' : 'bg-muted text-muted-foreground'
                    )}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <AnimatePresence mode="wait">
          {selectedNotification ? (
            /* Detail View */
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[200px]"
            >
              <div className="p-4 border-b border-border/30">
                <button
                  onClick={() => setSelectedNotification(null)}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-charcoal transition-colors font-medium"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Kembali
                </button>
              </div>
              <div className="p-5">
                <div className="flex items-start gap-3 mb-4">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', typeConfig(selectedNotification.type).bg)}>
                    {(() => {
                      const Icon = typeConfig(selectedNotification.type).icon;
                      return <Icon className={cn('w-5 h-5', typeConfig(selectedNotification.type).color)} />;
                    })()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-charcoal">{selectedNotification.title}</h4>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Badge
                        variant="secondary"
                        className={cn(
                          'text-[9px] px-1.5 py-0 h-4 font-medium',
                          selectedNotification.type === 'order' && 'bg-teal/10 text-teal',
                          selectedNotification.type === 'consultation' && 'bg-gold/10 text-gold-dark',
                          selectedNotification.type === 'ai' && 'bg-purple-50 text-purple-600',
                          selectedNotification.type === 'system' && 'bg-emerald-50 text-emerald-600'
                        )}
                      >
                        {selectedNotification.type === 'order' ? 'Pesanan' : selectedNotification.type === 'consultation' ? 'Konsultasi' : selectedNotification.type === 'ai' ? 'AI' : 'Sistem'}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        {selectedNotification.time}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-cream/50 rounded-xl p-4 mb-5 border border-border/20">
                  <p className="text-sm text-charcoal-light leading-relaxed whitespace-pre-line">
                    {selectedNotification.fullMessage || selectedNotification.message}
                  </p>
                </div>
                {selectedNotification.actionLabel && selectedNotification.actionView && (
                  <Button
                    onClick={handleAction}
                    size="sm"
                    className="bg-teal-gradient hover:opacity-90 text-white rounded-xl shadow-md shadow-teal/15 font-medium transition-all"
                  >
                    {selectedNotification.actionLabel}
                  </Button>
                )}
              </div>
            </motion.div>
          ) : (
            /* List View */
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <ScrollArea className="max-h-80">
                {filteredNotifications.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="py-12 px-4 text-center"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-cream mx-auto mb-4 flex items-center justify-center">
                      <Inbox className="w-8 h-8 text-muted-foreground/30" />
                    </div>
                    <p className="text-sm font-semibold text-charcoal-light mb-1">Belum ada notifikasi</p>
                    <p className="text-xs text-muted-foreground">
                      {activeFilter === 'all'
                        ? 'Semua notifikasi sudah dibersihkan'
                        : `Tidak ada notifikasi ${CATEGORIES.find((c) => c.key === activeFilter)?.label?.toLowerCase()}`}
                    </p>
                  </motion.div>
                ) : (
                  <div className="divide-y divide-border/30">
                    {filteredNotifications.map((n) => {
                      const config = typeConfig(n.type);
                      return (
                        <motion.button
                          key={n.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          onClick={() => openDetail(n)}
                          className={cn(
                            'w-full text-left p-4 hover:bg-cream/50 transition-colors flex items-start gap-3 group',
                            !n.read && 'bg-teal/[0.02]'
                          )}
                        >
                          <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5', config.bg)}>
                            <config.icon className={cn('w-4 h-4', config.color)} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className={cn('text-sm truncate', !n.read ? 'font-semibold text-charcoal' : 'font-medium text-charcoal-light')}>
                                {n.title}
                              </p>
                              {!n.read && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="w-2 h-2 rounded-full bg-teal shrink-0"
                                />
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{n.message}</p>
                            <div className="flex items-center justify-between mt-1.5">
                              <p className="text-[10px] text-muted-foreground/70 flex items-center gap-1">
                                <Clock className="w-3 h-3" />{n.time}
                              </p>
                              {/* Read/Unread toggle */}
                              <button
                                onClick={(e) => toggleRead(n.id, e)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 rounded-md hover:bg-border/30"
                                title={n.read ? 'Tandai belum dibaca' : 'Tandai sudah dibaca'}
                              >
                                {n.read ? (
                                  <EyeOff className="w-3.5 h-3.5 text-muted-foreground/50 hover:text-muted-foreground" />
                                ) : (
                                  <Eye className="w-3.5 h-3.5 text-teal/60 hover:text-teal" />
                                )}
                              </button>
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </ScrollArea>
              {filteredNotifications.length > 0 && (
                <div className="border-t border-border/50 p-3 text-center">
                  <button
                    onClick={() => setActiveFilter('all')}
                    className="text-xs text-teal hover:underline font-medium"
                  >
                    Lihat Semua Notifikasi
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </PopoverContent>
    </Popover>
  );
}