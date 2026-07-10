'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MAJORS_DATA, UNIVERSITIES } from '@/data/mock-data';
import { useAppStore } from '@/store/app-store';
import { toast } from 'sonner';
import { CheckCircle2, GraduationCap, BookOpen, User, ChevronRight, Sparkles } from 'lucide-react';

const STEPS = [
  { id: 'welcome', title: 'Selamat Datang!', icon: Sparkles },
  { id: 'profile', title: 'Profil Anda', icon: User },
  { id: 'academic', title: 'Info Akademik', icon: GraduationCap },
  { id: 'complete', title: 'Semua Siap!', icon: CheckCircle2 },
];

export function OnboardingModal() {
  const { user, setUser, setView } = useAppStore();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: user?.name || '', university: '', major: '' });

  const isOpen = !!user && !user.isOnboarded;
  const currentStep = STEPS[step];

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setUser({ ...user!, isOnboarded: true, name: form.name || user?.name, university: form.university, major: form.major });
    toast.success('Profil berhasil dilengkapi! Selamat menggunakan Pena Elit Akademika.');
  };

  const handleSkip = () => {
    setUser({ ...user!, isOnboarded: true });
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => handleSkip()}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden">
        {/* Progress bar */}
        <div className="h-1 bg-cream">
          <div
            className="h-full bg-gradient-to-r from-teal to-gold transition-all duration-500"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>

        <div className="p-6 sm:p-8">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i < step ? 'bg-teal text-white' : i === step ? 'bg-teal/10 text-teal ring-2 ring-teal/20' : 'bg-cream text-muted-foreground'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`w-6 sm:w-10 h-0.5 ${i < step ? 'bg-teal' : 'bg-border'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 0: Welcome */}
          {step === 0 && (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal to-teal-dark mx-auto mb-4 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <DialogHeader className="text-center mb-2">
                <DialogTitle className="font-serif text-2xl">Selamat Bergabung, {user?.name?.split(' ')[0]}! 🎉</DialogTitle>
                <DialogDescription className="text-base">
                  Lengkapi profil Anda untuk pengalaman yang lebih personal. Hanya butuh 1 menit!
                </DialogDescription>
              </DialogHeader>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { icon: FileText, label: 'Templat Skripsi' },
                  { icon: Sparkles, label: 'AI Generator' },
                  { icon: MessageSquare, label: 'Konsultasi' },
                ].map((f) => (
                  <div key={f.label} className="p-3 rounded-xl bg-cream/50">
                    <f.icon className="w-5 h-5 text-teal mx-auto mb-1" />
                    <p className="text-[10px] text-muted-foreground">{f.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Profile */}
          {step === 1 && (
            <div>
              <DialogHeader className="mb-6">
                <DialogTitle className="font-serif text-xl flex items-center gap-2">
                  <User className="w-5 h-5 text-teal" />Profil Anda
                </DialogTitle>
                <DialogDescription>Informasi dasar akun Anda.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Nama Lengkap</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Masukkan nama lengkap"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input defaultValue={user?.email} disabled className="mt-1.5 bg-cream" />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Academic */}
          {step === 2 && (
            <div>
              <DialogHeader className="mb-6">
                <DialogTitle className="font-serif text-xl flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-teal" />Info Akademik
                </DialogTitle>
                <DialogDescription>Bantu kami menyesuaikan layanan untuk Anda.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Universitas</Label>
                  <Select value={form.university} onValueChange={(v) => setForm({ ...form, university: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Pilih universitas..." /></SelectTrigger>
                    <SelectContent>
                      {UNIVERSITIES.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Program Studi</Label>
                  <Select value={form.major} onValueChange={(v) => setForm({ ...form, major: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Pilih jurusan..." /></SelectTrigger>
                    <SelectContent>
                      {MAJORS_DATA.map((m) => <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Complete */}
          {step === 3 && (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              <DialogHeader className="text-center mb-2">
                <DialogTitle className="font-serif text-2xl">Profil Lengkap! ✨</DialogTitle>
                <DialogDescription>
                  Anda siap menjelajahi semua fitur Pena Elit Akademika. Mulai dengan menjelajahi templat skripsi atau coba fitur AI kami.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-6 space-y-3">
                <Button
                  onClick={() => { handleComplete(); setView('templates'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="w-full bg-teal hover:bg-teal-dark text-white"
                >
                  Jelajahi Templat Skripsi
                </Button>
                <Button
                  variant="outline"
                  onClick={() => { handleComplete(); setView('ai-generator'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="w-full border-teal text-teal hover:bg-teal/5"
                >
                  <Sparkles className="w-4 h-4 mr-2" />Coba AI Generator
                </Button>
              </div>
            </div>
          )}

          {/* Navigation */}
          {step < 3 && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
              <Button variant="ghost" size="sm" onClick={handleSkip} className="text-muted-foreground">
                Lewati
              </Button>
              <Button onClick={handleNext} className="bg-teal hover:bg-teal-dark text-white">
                {step < 2 ? (
                  <><span>Lanjutkan</span><ChevronRight className="w-4 h-4 ml-1" /></>
                ) : 'Selesai'}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function FileText(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />
    </svg>
  );
}

function MessageSquare(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}