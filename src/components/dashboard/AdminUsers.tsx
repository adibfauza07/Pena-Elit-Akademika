'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Pencil, Eye, Shield, Users as UsersIcon, Mail, Bell, KeyRound, UserX,
  Package, DollarSign, MessageSquare, Clock, Calendar, Building2, GraduationCap,
  FileText, ShoppingCart, Settings, Star,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Types & Data
// ---------------------------------------------------------------------------

interface UserActivity {
  id: string;
  action: string;
  detail: string;
  time: string;
  icon: typeof FileText;
}

interface MockUser {
  id: string;
  name: string;
  email: string;
  university: string;
  major: string;
  role: 'user' | 'admin';
  orders: number;
  totalSpent: string;
  lastLogin: string;
  registrationDate: string;
  activeConsultations: number;
  activities: UserActivity[];
}

const MOCK_USERS: MockUser[] = [
  {
    id: 'USR-001', name: 'Anisa Rahma', email: 'anisa@ui.ac.id', university: 'Universitas Indonesia', major: 'Manajemen',
    role: 'user', orders: 3, totalSpent: 'Rp 2.149.000', lastLogin: '15 Jan 2025, 14:30', registrationDate: '5 Sep 2024',
    activeConsultations: 1,
    activities: [
      { id: 'a1', action: 'Pesanan', detail: 'Membeli Templat Skripsi Manajemen Keuangan', time: '2 jam lalu', icon: ShoppingCart },
      { id: 'a2', action: 'Konsultasi', detail: 'Menjadwalkan konsultasi proposal', time: '1 hari lalu', icon: MessageSquare },
      { id: 'a3', action: 'AI Generator', detail: 'Menghasilkan 7 judul skripsi', time: '3 hari lalu', icon: FileText },
      { id: 'a4', action: 'Unduh', detail: 'Mengunduh Templat Skripsi Hukum', time: '5 hari lalu', icon: Package },
      { id: 'a5', action: 'Profil', detail: 'Memperbarui informasi universitas', time: '1 minggu lalu', icon: Settings },
    ],
  },
  {
    id: 'USR-002', name: 'Budi Santoso', email: 'budi@itb.ac.id', university: 'Institut Teknologi Bandung', major: 'Teknik Informatika',
    role: 'user', orders: 2, totalSpent: 'Rp 1.179.000', lastLogin: '14 Jan 2025, 09:15', registrationDate: '12 Okt 2024',
    activeConsultations: 0,
    activities: [
      { id: 'b1', action: 'Pesanan', detail: 'Membeli Templat Skripsi TI - ITB', time: '4 jam lalu', icon: ShoppingCart },
      { id: 'b2', action: 'AI Generator', detail: 'Menghasilkan 5 judul skripsi', time: '2 hari lalu', icon: FileText },
      { id: 'b3', action: 'Review', detail: 'Memberikan rating 5 bintang', time: '4 hari lalu', icon: Star },
      { id: 'b4', action: 'Profil', detail: 'Melengkapi data jurusan', time: '1 minggu lalu', icon: Settings },
      { id: 'b5', action: 'Login', detail: 'Login dari perangkat baru', time: '2 minggu lalu', icon: KeyRound },
    ],
  },
  {
    id: 'USR-003', name: 'Cindy Wijaya', email: 'cindy@ugm.ac.id', university: 'Universitas Gadjah Mada', major: 'Psikologi',
    role: 'user', orders: 5, totalSpent: 'Rp 5.747.000', lastLogin: '15 Jan 2025, 16:45', registrationDate: '2 Agu 2024',
    activeConsultations: 2,
    activities: [
      { id: 'c1', action: 'Konsultasi', detail: 'Selesai konsultasi analisis data', time: '3 jam lalu', icon: MessageSquare },
      { id: 'c2', action: 'Pesanan', detail: 'Membeli Paket Skripsi Lengkap', time: '5 hari lalu', icon: ShoppingCart },
      { id: 'c3', action: 'AI Generator', detail: 'Menghasilkan 10 judul tesis', time: '1 minggu lalu', icon: FileText },
      { id: 'c4', action: 'Konsultasi', detail: 'Menjadwalkan simulasi sidang', time: '1 minggu lalu', icon: MessageSquare },
      { id: 'c5', action: 'Unduh', detail: 'Mengunduh semua templat yang dibeli', time: '2 minggu lalu', icon: Package },
    ],
  },
  { id: 'USR-004', name: 'Dimas Pratama', email: 'dimas@unair.ac.id', university: 'Universitas Airlangga', major: 'Hukum', role: 'user', orders: 1, totalSpent: 'Rp 149.000', lastLogin: '10 Jan 2025, 11:00', registrationDate: '18 Nov 2024', activeConsultations: 0, activities: [] },
  { id: 'USR-005', name: 'Eva Melinda', email: 'eva@ub.ac.id', university: 'Universitas Brawijaya', major: 'Akuntansi', role: 'user', orders: 4, totalSpent: 'Rp 3.246.000', lastLogin: '15 Jan 2025, 08:30', registrationDate: '20 Jul 2024', activeConsultations: 1, activities: [] },
  { id: 'USR-006', name: 'Admin Utama', email: 'admin@penaelit.co.id', university: '-', major: '-', role: 'admin', orders: 0, totalSpent: '-', lastLogin: '15 Jan 2025, 07:00', registrationDate: '1 Jan 2024', activeConsultations: 0, activities: [] },
];



// ---------------------------------------------------------------------------
// User Detail Dialog
// ---------------------------------------------------------------------------

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } },
};

function UserDetailDialog({ user, open, onClose }: { user: MockUser | null; open: boolean; onClose: () => void }) {
  if (!user) return null;
  const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <AnimatePresence>
        {open && (
          <DialogContent className="sm:max-w-lg p-0 gap-0 rounded-2xl border-border/40 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <motion.div variants={dialogVariants} initial="hidden" animate="visible" exit="exit">
              {/* Header */}
              <div className="bg-gradient-to-r from-charcoal to-charcoal-light p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.15),transparent_60%)]" />
                <div className="relative z-10 flex flex-col items-center text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cream/20 to-cream/5 flex items-center justify-center text-2xl font-bold text-white ring-2 ring-white/20 mb-3"
                  >
                    {initials}
                  </motion.div>
                  <DialogTitle className="font-serif text-xl text-white">{user.name}</DialogTitle>
                  <DialogDescription className="text-white/60 text-sm mt-1">{user.email}</DialogDescription>
                  <div className="mt-2">
                    {user.role === 'admin' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-gold/25 to-gold/10 text-gold-light text-xs font-semibold border border-gold/20">
                        <Shield className="w-3 h-3" /> Administrator
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-teal/15 text-teal-light text-xs font-medium border border-teal/20">
                        <UsersIcon className="w-3 h-3" /> Pengguna
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* Account Info Grid */}
                <div>
                  <h4 className="text-sm font-semibold text-charcoal mb-3">Informasi Akun</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-cream/50 border border-border/30 space-y-1">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Bergabung</span>
                      </div>
                      <p className="text-sm font-medium text-charcoal">{user.registrationDate}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-cream/50 border border-border/30 space-y-1">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Login Terakhir</span>
                      </div>
                      <p className="text-sm font-medium text-charcoal">{user.lastLogin}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-cream/50 border border-border/30 space-y-1">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Building2 className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Universitas</span>
                      </div>
                      <p className="text-sm font-medium text-charcoal truncate">{user.university}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-cream/50 border border-border/30 space-y-1">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Jurusan</span>
                      </div>
                      <p className="text-sm font-medium text-charcoal truncate">{user.major}</p>
                    </div>
                  </div>
                </div>

                {/* Activity Summary */}
                {user.role === 'user' && (
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal mb-3">Ringkasan Aktivitas</h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="glass-card p-3 text-center rounded-xl">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal/15 to-teal/5 flex items-center justify-center mx-auto mb-2">
                          <Package className="w-4 h-4 text-teal" />
                        </div>
                        <p className="text-lg font-bold text-charcoal">{user.orders}</p>
                        <p className="text-[10px] text-muted-foreground">Total Pesanan</p>
                      </div>
                      <div className="glass-card p-3 text-center rounded-xl">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold/15 to-gold/5 flex items-center justify-center mx-auto mb-2">
                          <DollarSign className="w-4 h-4 text-gold-dark" />
                        </div>
                        <p className="text-sm font-bold text-charcoal leading-tight">{user.totalSpent}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">Total Belanja</p>
                      </div>
                      <div className="glass-card p-3 text-center rounded-xl">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal/15 to-teal/5 flex items-center justify-center mx-auto mb-2">
                          <MessageSquare className="w-4 h-4 text-teal" />
                        </div>
                        <p className="text-lg font-bold text-charcoal">{user.activeConsultations}</p>
                        <p className="text-[10px] text-muted-foreground">Konsultasi Aktif</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Recent Activity Log */}
                {user.activities.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal mb-3">Aktivitas Terbaru</h4>
                    <div className="space-y-1">
                      {user.activities.slice(0, 5).map((activity) => {
                        const Icon = activity.icon;
                        return (
                          <div key={activity.id} className="flex items-start gap-3 py-2.5 px-2 -mx-2 rounded-lg hover:bg-cream/50 transition-colors duration-200">
                            <div className="w-7 h-7 rounded-lg bg-cream flex items-center justify-center shrink-0 mt-0.5">
                              <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-charcoal">{activity.detail}</p>
                              <p className="text-[11px] text-muted-foreground">{activity.time}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <Separator />

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    variant="outline"
                    className="h-auto py-3 text-xs border-border/60 hover:border-teal/30 hover:bg-teal/5 hover:text-teal transition-all duration-200 gap-1.5"
                  >
                    <Bell className="w-3.5 h-3.5" />
                    Kirim Notifikasi
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto py-3 text-xs border-border/60 hover:border-gold/30 hover:bg-gold/5 hover:text-gold-dark transition-all duration-200 gap-1.5"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    Reset Password
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto py-3 text-xs border-border/60 hover:border-red-300 hover:bg-red-50 hover:text-red-500 transition-all duration-200 gap-1.5"
                  >
                    <UserX className="w-3.5 h-3.5" />
                    Nonaktifkan
                  </Button>
                </div>
              </div>
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function AdminUsers() {
  const [selectedUser, setSelectedUser] = useState<MockUser | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal flex items-center gap-2">
            <UsersIcon className="w-6 h-6 text-teal" />
            Daftar Pengguna
          </h1>
          <p className="text-sm text-muted-foreground mt-1">{MOCK_USERS.length} pengguna terdaftar</p>
        </div>
      </div>

      <Card className="dash-card overflow-hidden">
        <CardContent className="p-0">
          {/* Mobile */}
          <div className="sm:hidden p-4 space-y-3">
            {MOCK_USERS.map((u) => (
              <div
                key={u.id}
                className="p-4 rounded-xl border border-border/60 bg-white hover:border-teal/20 hover:shadow-md transition-all duration-300 space-y-3 cursor-pointer"
                onClick={() => setSelectedUser(u)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="avatar-gradient-ring shrink-0">
                      <div className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-xs font-bold text-teal-dark">
                        {u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-charcoal">{u.name}</p>
                        {u.role === 'admin' && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-gradient-to-r from-gold/15 to-gold/5 text-gold-dark text-[10px] font-semibold border border-gold/20">
                            <Shield className="w-2.5 h-2.5" /> Admin
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{u.email}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground pl-12">
                  <span>{u.university} · {u.major}</span>
                  <span className="font-medium text-charcoal">{u.orders} pesanan</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop */}
          <Table className="hidden sm:table">
            <TableHeader>
              <TableRow className="bg-cream/40 hover:bg-cream/40">
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ID</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Nama</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Email</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Universitas</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Prodi</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Role</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Pesanan</TableHead>
                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_USERS.map((u) => (
                <TableRow
                  key={u.id}
                  className="dash-table-row border-b border-border/40 cursor-pointer hover:bg-teal/[0.03]"
                  onClick={() => setSelectedUser(u)}
                >
                  <TableCell className="text-xs text-muted-foreground font-mono">{u.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="avatar-gradient-ring">
                        <div className="w-7 h-7 rounded-full bg-cream flex items-center justify-center text-[10px] font-bold text-teal-dark">
                          {u.name[0]}
                        </div>
                      </div>
                      <span className="font-medium text-sm text-charcoal">{u.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                  <TableCell className="text-sm text-charcoal-light max-w-[150px] truncate">{u.university}</TableCell>
                  <TableCell className="text-sm text-charcoal-light">{u.major}</TableCell>
                  <TableCell>
                    {u.role === 'admin' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-gold/15 to-gold/5 text-gold-dark text-[11px] font-semibold border border-gold/20">
                        <Shield className="w-3 h-3" /> Admin
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal/8 text-teal-dark text-[11px] font-medium border border-teal/10">
                        User
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-charcoal">{u.orders}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-teal hover:bg-teal/5 transition-colors"
                        onClick={(e) => { e.stopPropagation(); setSelectedUser(u); }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 hover:bg-cream transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* User Detail Dialog */}
      <UserDetailDialog
        user={selectedUser}
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  );
}