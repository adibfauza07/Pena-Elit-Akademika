'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { useMotionMounted } from '@/lib/motion-context';
import { useAppStore } from '@/store/app-store';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  QrCode,
  Wallet,
  CreditCard,
  ShoppingBag,
  Copy,
  Check,
  Clock,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Home,
  Package,
  Loader2,
  RefreshCw,
  Building2,
  Smartphone,
} from 'lucide-react';

// ─── Helpers ───────────────────────────────────────────────────────────────────

function formatPrice(amount: number): string {
  return `Rp ${new Intl.NumberFormat('id-ID').format(amount)}`;
}

function getTypeBadge(type: string): { label: string; variant: 'default' | 'secondary' | 'outline' } {
  switch (type) {
    case 'template': return { label: 'Templat', variant: 'default' };
    case 'consultation': return { label: 'Konsultasi', variant: 'secondary' };
    case 'package': return { label: 'Paket', variant: 'outline' };
    default: return { label: type, variant: 'outline' };
  }
}

function generateVANumber(bank: string, orderId: string): string {
  const bankPrefixes: Record<string, string> = {
    bca: '8808', bri: '8881', mandiri: '8900', bni: '8001', bsi: '9100',
    permata: '7210', btn: '2001', danamon: '7800', cimbniaga: '8008',
    mega: '4213', panin: '9770', maybank: '8913', bukopin: '4410',
  };
  const prefix = bankPrefixes[bank] || '8800';
  let hash = 0;
  for (let i = 0; i < orderId.length; i++) {
    const char = orderId.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  const suffix = Math.abs(hash).toString().padStart(12, '0').slice(0, 12);
  return `${prefix}${suffix}`;
}

// Deterministic QR-code-like grid from order ID
function generateQRPattern(seed: string, size = 25): boolean[][] {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  }
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (sr: number, sc: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
          if (sr + r < size && sc + c < size) grid[sr + r][sc + c] = true;
        }
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  const aR = size - 9, aC = size - 9;
  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      if (Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0)) {
        grid[aR + r][aC + c] = true;
      }
    }
  }

  let rng = Math.abs(hash) + 1;
  const nextRng = () => { rng = (rng * 16807 + 12345) % 2147483647; return rng; };
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c]) continue;
      const inFinderTL = r < 9 && c < 9;
      const inFinderTR = r < 9 && c >= size - 8;
      const inFinderBL = r >= size - 8 && c < 9;
      if (inFinderTL || inFinderTR || inFinderBL) continue;
      grid[r][c] = nextRng() % 3 !== 0;
    }
  }
  return grid;
}

// ─── Payment Method Definitions with Brand Colors ──────────────────────────────

interface MethodDef {
  code: string;
  label: string;
  sublabel?: string;
  brandColor: string;
  brandLetter: string;
}

const QRIS_METHODS: MethodDef[] = [
  { code: 'qris', label: 'QRIS - Scan QR', brandColor: '#0D9488', brandLetter: 'QR' },
];

const EWALLET_METHODS: MethodDef[] = [
  { code: 'gopay', label: 'GoPay', brandColor: '#00AED6', brandLetter: 'GP' },
  { code: 'ovo', label: 'OVO', brandColor: '#4C3494', brandLetter: 'OV' },
  { code: 'dana', label: 'DANA', brandColor: '#108EE9', brandLetter: 'DN' },
  { code: 'shopeepay', label: 'ShopeePay', brandColor: '#EE4D2D', brandLetter: 'SP' },
  { code: 'linkaja', label: 'LinkAja', brandColor: '#EB212E', brandLetter: 'LA' },
];

const BANK_METHODS: MethodDef[] = [
  { code: 'bca', label: 'BCA', sublabel: 'Virtual Account', brandColor: '#003D79', brandLetter: 'BCA' },
  { code: 'bri', label: 'BRI', sublabel: 'Virtual Account', brandColor: '#00529C', brandLetter: 'BRI' },
  { code: 'mandiri', label: 'Mandiri', sublabel: 'Virtual Account', brandColor: '#003066', brandLetter: 'MDR' },
  { code: 'bni', label: 'BNI', sublabel: 'Virtual Account', brandColor: '#F15A22', brandLetter: 'BNI' },
  { code: 'bsi', label: 'BSI', sublabel: 'Virtual Account', brandColor: '#00833D', brandLetter: 'BSI' },
  { code: 'permata', label: 'Permata', sublabel: 'Virtual Account', brandColor: '#5C2D91', brandLetter: 'PMT' },
  { code: 'btn', label: 'BTN', sublabel: 'Virtual Account', brandColor: '#E32636', brandLetter: 'BTN' },
  { code: 'danamon', label: 'Danamon', sublabel: 'Virtual Account', brandColor: '#FDDA24', brandLetter: 'DMN' },
  { code: 'cimb', label: 'CIMB Niaga', sublabel: 'Virtual Account', brandColor: '#7B0E24', brandLetter: 'CIMB' },
  { code: 'mega', label: 'Bank Mega', sublabel: 'Virtual Account', brandColor: '#E4002B', brandLetter: 'MEGA' },
  { code: 'panin', label: 'Panin Bank', sublabel: 'Virtual Account', brandColor: '#F7941D', brandLetter: 'PAN' },
  { code: 'maybank', label: 'Maybank', sublabel: 'Virtual Account', brandColor: '#00457C', brandLetter: 'MAY' },
  { code: 'bukopin', label: 'Bukopin', sublabel: 'Virtual Account', brandColor: '#005BAA', brandLetter: 'BBK' },
];

const CATEGORY_MAP: Record<string, MethodDef[]> = {
  qris: QRIS_METHODS,
  ewallet: EWALLET_METHODS,
  bank_transfer: BANK_METHODS,
};

const CATEGORY_LABELS: Record<string, string> = {
  qris: 'QRIS',
  ewallet: 'E-Wallet',
  bank_transfer: 'Transfer Bank',
};

const WALLET_INSTRUCTIONS: Record<string, { steps: string[] }> = {
  gopay: {
    steps: ['Buka aplikasi Gojek', 'Pilih menu GoPay → Scan', 'Arahkan kamera ke QR Code', 'Periksa nominal dan konfirmasi'],
  },
  ovo: {
    steps: ['Buka aplikasi OVO', 'Pilih menu Scan → Scan QR', 'Arahkan kamera ke QR Code', 'Konfirmasi pembayaran'],
  },
  dana: {
    steps: ['Buka aplikasi DANA', 'Pilih menu Scan', 'Arahkan kamera ke QR Code', 'Periksa nominal dan bayar'],
  },
  shopeepay: {
    steps: ['Buka aplikasi Shopee', 'Pilih ShopeePay → Scan QR', 'Arahkan kamera ke QR Code', 'Konfirmasi pembayaran'],
  },
  linkaja: {
    steps: ['Buka aplikasi LinkAja', 'Pilih menu Scan', 'Arahkan kamera ke QR Code', 'Periksa nominal dan konfirmasi'],
  },
};

// ─── Animation Variants ────────────────────────────────────────────────────────

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.04 } },
};

const staggerItem = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

// ─── Sub-Components ────────────────────────────────────────────────────────────

function PaymentHeader({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <Button
        variant="ghost"
        size="icon"
        onClick={onBack}
        className="rounded-full hover:bg-teal/10 text-charcoal hover:text-teal -ml-2"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>
      <h1 className="font-serif text-xl sm:text-2xl font-bold text-charcoal">Pembayaran</h1>
    </div>
  );
}

function OrderSummaryCard({ item, compact = false }: { item: NonNullable<ReturnType<typeof useAppStore.getState>['checkoutItem']>; compact?: boolean }) {
  const badge = getTypeBadge(item.type);

  if (compact) {
    return (
      <div className="bg-white rounded-2xl border border-border/40 shadow-sm p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center shrink-0">
              <Package className="w-5 h-5 text-teal" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-charcoal truncate">{item.name}</p>
              <Badge variant={badge.variant} className="text-[10px] mt-0.5">{badge.label}</Badge>
            </div>
          </div>
          <p className="text-sm font-bold text-charcoal whitespace-nowrap ml-3">{formatPrice(item.price)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-border/40 shadow-sm p-5 mb-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-light mb-3">Ringkasan Pesanan</p>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif text-base font-semibold text-charcoal truncate">{item.name}</h2>
            <Badge variant={badge.variant} className="text-[10px] shrink-0">{badge.label}</Badge>
          </div>
          {item.details && Object.keys(item.details).length > 0 && (
            <div className="mt-2 space-y-1">
              {Object.entries(item.details).map(([key, value]) => (
                <p key={key} className="text-xs text-charcoal-light">
                  <span className="font-medium capitalize">{key}:</span> {value}
                </p>
              ))}
            </div>
          )}
        </div>
        <p className="text-lg font-bold text-teal whitespace-nowrap">{formatPrice(item.price)}</p>
      </div>
    </div>
  );
}

function CategoryTabs({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (cat: string) => void;
}) {
  const categories = Object.keys(CATEGORY_MAP);
  return (
    <div className="flex gap-2 mb-5 overflow-x-auto pb-1 scrollbar-none">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[44px] ${
            selected === cat
              ? 'bg-teal-gradient text-white shadow-md shadow-teal/20'
              : 'bg-white text-charcoal-light border border-border/40 hover:border-teal/30 hover:text-teal'
          }`}
        >
          {CATEGORY_LABELS[cat]}
        </button>
      ))}
    </div>
  );
}

function MethodCard({
  method,
  selected,
  onSelect,
}: {
  method: MethodDef;
  selected: boolean;
  onSelect: () => void;
}) {
  const isLightText = method.code === 'danamon' || method.code === 'panin';
  return (
    <motion.button
      whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(13,148,136,0.1)' }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={`relative w-full flex items-center gap-3.5 p-4 rounded-2xl border-2 transition-colors duration-200 text-left min-h-[64px] ${
        selected
          ? 'border-teal bg-teal/5 shadow-sm'
          : 'border-border/40 bg-white hover:border-teal/30'
      }`}
    >
      {/* Brand circle with initials */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs tracking-wide"
        style={{ backgroundColor: method.brandColor }}
      >
        {method.brandLetter}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${selected ? 'text-teal' : 'text-charcoal'}`}>{method.label}</p>
        {method.sublabel && (
          <p className="text-xs text-charcoal-light mt-0.5">{method.sublabel}</p>
        )}
      </div>
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
        selected ? 'border-teal bg-teal' : 'border-charcoal/20'
      }`}>
        {selected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </div>
    </motion.button>
  );
}

function QRCodeDisplay({ orderId }: { orderId: string }) {
  const grid = useMemo(() => generateQRPattern(orderId, 25), [orderId]);
  const cellSize = 'clamp(5px, 1.4vw, 10px)';

  return (
    <div className="flex flex-col items-center">
      <div
        className="bg-white p-5 rounded-2xl border-2 border-charcoal/10 shadow-lg inline-block"
        style={{ imageRendering: 'pixelated' }}
      >
        <div
          className="grid gap-0 mx-auto"
          style={{
            gridTemplateColumns: `repeat(25, ${cellSize})`,
            gridTemplateRows: `repeat(25, ${cellSize})`,
            width: `fit-content`,
          }}
        >
          {grid.flat().map((filled, idx) => (
            <div
              key={idx}
              className="rounded-[0.5px]"
              style={{
                backgroundColor: filled ? '#1E293B' : '#FFFFFF',
                width: cellSize,
                height: cellSize,
              }}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 text-center">
        <p className="text-sm font-semibold text-charcoal mb-1">Scan dengan aplikasi pembayaran Anda</p>
        <p className="text-xs text-charcoal-light leading-relaxed max-w-[300px]">
          Scan dengan <span className="font-medium">GoPay, OVO, DANA, ShopeePay,</span> atau mobile banking manapun. Pembayaran diterima ke rekening <span className="font-medium">BTN 46401880000840</span> a.n. <span className="font-medium">Fazanime Media Teknologi</span>
        </p>
      </div>
    </div>
  );
}

function EWalletInstructions({ methodCode }: { methodCode: string }) {
  const instructions = WALLET_INSTRUCTIONS[methodCode];
  const methodDef = EWALLET_METHODS.find(m => m.code === methodCode);
  const appName = methodDef?.label || methodCode;
  const brandColor = methodDef?.brandColor || '#0D9488';

  return (
    <div className="text-center space-y-5">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-white font-bold text-lg"
        style={{ backgroundColor: brandColor }}
      >
        {methodDef?.brandLetter || 'EW'}
      </div>
      <div>
        <p className="text-lg font-semibold text-charcoal mb-1">Pembayaran via {appName}</p>
        <p className="text-sm text-charcoal-light leading-relaxed">
          Ikuti langkah-langkah berikut untuk menyelesaikan pembayaran
        </p>
      </div>
      <div className="bg-white rounded-xl border border-border/40 p-4 text-left space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-light">Cara Pembayaran</p>
        {instructions ? instructions.steps.map((step, idx) => (
          <li key={idx} className="flex gap-2.5 text-sm text-charcoal/80">
            <span
              className="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: brandColor }}
            >
              {idx + 1}
            </span>
            <span>{step}</span>
          </li>
        )) : (
          <li className="flex gap-2.5 text-sm text-charcoal/80">
            <span className="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: brandColor }}>1</span>
            <span>Buka aplikasi <strong>{appName}</strong> dan lakukan pembayaran ke rekening BTN <strong>46401880000840</strong> a.n. <strong>Fazanime Media Teknologi</strong></span>
          </li>
        )}
      </div>
    </div>
  );
}

function BankTransferInstructions({ bankName, vaNumber, brandColor }: { bankName: string; vaNumber: string; brandColor: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(vaNumber);
      setCopied(true);
      toast.success('Nomor VA berhasil disalin!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = vaNumber;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      toast.success('Nomor VA berhasil disalin!');
      setTimeout(() => setCopied(false), 2000);
    }
  }, [vaNumber]);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-sm"
          style={{ backgroundColor: brandColor }}
        >
          {bankName.substring(0, 3).toUpperCase()}
        </div>
        <div>
          <p className="text-base font-semibold text-charcoal">{bankName}</p>
          <p className="text-xs text-charcoal-light">Virtual Account</p>
        </div>
      </div>

      <div className="bg-cream rounded-xl p-4 border border-gold/10">
        <p className="text-xs text-charcoal-light mb-2">Nomor Virtual Account</p>
        <div className="flex items-center gap-3">
          <p className="text-xl sm:text-2xl font-mono font-bold text-charcoal tracking-wider flex-1 break-all">
            {vaNumber}
          </p>
          <Button
            variant={copied ? 'default' : 'outline'}
            size="sm"
            onClick={handleCopy}
            className={`shrink-0 min-h-[44px] min-w-[44px] ${
              copied
                ? 'bg-teal-gradient text-white border-0'
                : 'border-teal/30 text-teal hover:bg-teal/5'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span className="hidden sm:inline ml-1.5">{copied ? 'Tersalin' : 'Salin'}</span>
          </Button>
        </div>
      </div>

      {/* Rekening Tujuan */}
      <div className="bg-gradient-to-br from-teal/[0.04] to-teal/[0.02] rounded-xl p-4 border border-teal/15">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-dark mb-3 flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5" />
          Rekening Tujuan Transfer
        </p>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-charcoal-light">Bank</span>
            <span className="text-sm font-semibold text-charcoal">Bank Tabungan Negara (BTN)</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-charcoal-light">No. Rekening</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono font-bold text-charcoal tracking-wide">46401880000840</span>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText('46401880000840');
                    toast.success('Nomor rekening berhasil disalin!');
                  } catch { /* ignore */ }
                }}
                className="text-teal hover:text-teal-dark transition-colors"
                title="Salin nomor rekening"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-charcoal-light">Atas Nama</span>
            <span className="text-sm font-semibold text-charcoal">Fazanime Media Teknologi</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border/40 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-light mb-3">Cara Pembayaran</p>
        <ol className="space-y-2.5 text-sm text-charcoal/80">
          <li className="flex gap-2.5">
            <span
              className="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: brandColor }}
            >1</span>
            <span>Buka aplikasi m-banking atau ATM {bankName} Anda</span>
          </li>
          <li className="flex gap-2.5">
            <span
              className="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: brandColor }}
            >2</span>
            <span>Pilih menu <strong>Pembayaran</strong> &rarr; <strong>Virtual Account</strong></span>
          </li>
          <li className="flex gap-2.5">
            <span
              className="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: brandColor }}
            >3</span>
            <span>Masukkan nomor VA di atas</span>
          </li>
          <li className="flex gap-2.5">
            <span
              className="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: brandColor }}
            >4</span>
            <span>Periksa nominal dan konfirmasi pembayaran</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function CountdownTimer({ expiresAt }: { expiresAt: Date }) {
  const [timeLeft, setTimeLeft] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, expiresAt.getTime() - now);
      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
      setIsUrgent(minutes < 5);
      if (diff <= 0) {
        useAppStore.getState().setPaymentStep('expired');
      }
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  return (
    <div className="flex items-center gap-2 text-sm">
      <Clock className={`w-4 h-4 ${isUrgent ? 'text-red-500' : 'text-charcoal-light'}`} />
      <span className={`font-mono font-bold ${isUrgent ? 'text-red-500' : 'text-charcoal'}`}>
        {timeLeft}
      </span>
      <span className={`text-xs ${isUrgent ? 'text-red-400' : 'text-charcoal-light'}`}>tersisa</span>
    </div>
  );
}

// ─── Step Components ───────────────────────────────────────────────────────────

function StepMethod({ mounted }: { mounted: boolean }) {
  const store = useAppStore();
  const [category, setCategory] = useState<string>('qris');
  const methods = CATEGORY_MAP[category] || [];

  const selectedMethod = useMemo(() => {
    if (!store.paymentMethod || !store.paymentCategory) return null;
    if (store.paymentCategory !== category) return null;
    return methods.find((m) => m.code === store.paymentMethod);
  }, [store.paymentMethod, store.paymentCategory, category, methods]);

  const handleSelect = (method: MethodDef) => {
    store.setPaymentMethod(method.code, category);
  };

  const handlePay = async () => {
    if (!store.checkoutItem || !store.paymentMethod || !store.paymentCategory) return;

    const item = store.checkoutItem;
    store.setPaymentStep('pay');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: store.user?.id || 'guest',
          templateId: item.id,
          amount: item.price,
          paymentMethod: store.paymentMethod,
          paymentCategory: store.paymentCategory,
          itemName: item.name,
          itemType: item.type,
          itemDetails: item.details ? JSON.stringify(item.details) : undefined,
        }),
      });
      const data = await res.json();

      if (data.success && data.data?.id) {
        store.setPaymentOrderId(data.data.id);

        // Use server-generated VA number, or generate locally for bank transfers
        if (store.paymentCategory === 'bank_transfer') {
          const va = data.data.vaNumber || generateVANumber(store.paymentMethod, data.data.id);
          store.setVaNumber(va);
        } else {
          store.setVaNumber(data.data.vaNumber || null);
        }
      }
    } catch {
      toast.error('Gagal membuat pesanan. Silakan coba lagi.');
      store.setPaymentStep('method');
    }
  };

  return (
    <motion.div
      key="step-method"
      initial={mounted ? fadeUp.initial : false}
      animate={fadeUp.animate}
      exit={fadeUp.exit}
      transition={fadeUp.transition}
    >
      <PaymentHeader onBack={() => store.goBack()} />

      {store.checkoutItem && <OrderSummaryCard item={store.checkoutItem} />}

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.div variants={staggerItem}>
          <CategoryTabs selected={category} onSelect={setCategory} />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid gap-3 max-h-[420px] overflow-y-auto pr-1 custom-scrollbar"
        >
          {methods.map((method) => (
            <motion.div key={method.code} variants={staggerItem}>
              <MethodCard
                method={method}
                selected={selectedMethod?.code === method.code}
                onSelect={() => handleSelect(method)}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Sticky Bottom Button */}
      <div className="mt-6">
        <div className="bg-white/80 backdrop-blur-sm border border-border/30 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal" />
              <span className="text-xs text-charcoal-light">Pembayaran Aman & Terenkripsi</span>
            </div>
            {store.checkoutItem && (
              <p className="text-lg font-bold text-teal">{formatPrice(store.checkoutItem.price)}</p>
            )}
          </div>
          <Button
            className="w-full bg-teal-gradient text-white font-semibold min-h-[48px] text-base rounded-xl hover:opacity-90 shadow-md shadow-teal/20 transition-all duration-200"
            disabled={!selectedMethod}
            onClick={handlePay}
          >
            Bayar Sekarang
            {store.checkoutItem && (
              <span className="ml-2 opacity-80 text-sm">{formatPrice(store.checkoutItem.price)}</span>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

function StepPay({ mounted }: { mounted: boolean }) {
  const store = useAppStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Compute expiry from order data or fallback to 15 min from mount
  const [orderExpiresAt] = useState(() => {
    return new Date(Date.now() + 15 * 60 * 1000);
  });

  const selectedMethodDef = useMemo(() => {
    if (!store.paymentMethod || !store.paymentCategory) return null;
    const allMethods = [...QRIS_METHODS, ...EWALLET_METHODS, ...BANK_METHODS];
    return allMethods.find((m) => m.code === store.paymentMethod) || null;
  }, [store.paymentMethod, store.paymentCategory]);

  // Cleanup polling on unmount
  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, []);

  const startPolling = useCallback((orderId: string, userId: string) => {
    if (pollingRef.current) clearInterval(pollingRef.current);

    const checkStatus = async () => {
      try {
        const res = await fetch(`/api/orders?userId=${userId}`);
        const data = await res.json();
        if (data.success && data.data?.orders) {
          const order = data.data.orders.find((o: { id: string }) => o.id === orderId);
          if (order && (order.status === 'paid' || order.status === 'completed')) {
            if (pollingRef.current) clearInterval(pollingRef.current);
            store.setPaymentStep('success');
          }
        }
      } catch {
        // Silently retry
      }
    };

    // Check immediately, then every 3 seconds
    checkStatus();
    pollingRef.current = setInterval(checkStatus, 3000);
  }, [store]);

  const handleAlreadyPaid = async () => {
    if (!store.paymentOrderId) return;
    setIsProcessing(true);

    try {
      // Call simulate API to trigger payment processing
      const res = await fetch('/api/payments/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: store.paymentOrderId }),
      });
      const data = await res.json();

      if (data.success) {
        // Start polling for status change
        const userId = store.user?.id || 'guest';
        startPolling(store.paymentOrderId, userId);

        toast.success('Pembayaran sedang diproses otomatis...');
      } else {
        toast.error(data.error || 'Gagal memproses pembayaran');
        setIsProcessing(false);
      }
    } catch {
      toast.error('Terjadi kesalahan. Silakan coba lagi.');
      setIsProcessing(false);
    }
  };

  const handleCheckStatus = async () => {
    if (!store.paymentOrderId) return;
    setIsCheckingStatus(true);
    try {
      const userId = store.user?.id || 'guest';
      const res = await fetch(`/api/orders?userId=${userId}`);
      const data = await res.json();
      if (data.success && data.data?.orders) {
        const order = data.data.orders.find((o: { id: string }) => o.id === store.paymentOrderId);
        if (order && (order.status === 'paid' || order.status === 'completed')) {
          store.setPaymentStep('success');
        } else {
          toast.info('Pembayaran belum diterima. Silakan tunggu beberapa saat.');
        }
      }
    } catch {
      toast.error('Gagal mengecek status pembayaran');
    } finally {
      setIsCheckingStatus(false);
    }
  };

  return (
    <motion.div
      key="step-pay"
      initial={mounted ? fadeUp.initial : false}
      animate={fadeUp.animate}
      exit={fadeUp.exit}
      transition={fadeUp.transition}
    >
      <PaymentHeader
        onBack={() => {
          store.setPaymentStep('method');
          store.setPaymentMethod(null, null);
          if (pollingRef.current) clearInterval(pollingRef.current);
        }}
      />

      {store.checkoutItem && <OrderSummaryCard item={store.checkoutItem} compact />}

      {/* Timer */}
      <div className="bg-white rounded-2xl border border-border/40 shadow-sm p-4 mb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isProcessing ? 'bg-gold animate-pulse' : 'bg-teal animate-pulse'}`} />
            <span className="text-sm font-medium text-charcoal">
              {isProcessing ? 'Memproses pembayaran...' : 'Menunggu Pembayaran'}
            </span>
          </div>
          <CountdownTimer expiresAt={orderExpiresAt} />
        </div>
        {store.paymentOrderId && (
          <p className="text-xs text-charcoal-light mt-2">
            ID Pesanan: <span className="font-mono font-medium text-charcoal">{store.paymentOrderId}</span>
          </p>
        )}
      </div>

      {/* Processing overlay */}
      {isProcessing && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gold/5 border border-gold/20 rounded-xl p-4 mb-5 flex items-center gap-3"
        >
          <Loader2 className="w-5 h-5 text-gold animate-spin shrink-0" />
          <div>
            <p className="text-sm font-semibold text-charcoal">Memproses pembayaran...</p>
            <p className="text-xs text-charcoal-light">Mohon tunggu, pembayaran Anda sedang diverifikasi otomatis</p>
          </div>
        </motion.div>
      )}

      {/* Payment Instructions */}
      <div className="bg-white rounded-2xl border border-border/40 shadow-sm p-5 sm:p-6 mb-6">
        <h3 className="font-serif text-lg font-semibold text-charcoal mb-5">Instruksi Pembayaran</h3>

        {store.paymentCategory === 'qris' && (
          <motion.div
            initial={mounted ? { opacity: 0, scale: 0.95 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <QRCodeDisplay orderId={store.paymentOrderId || 'demo-order'} />
          </motion.div>
        )}

        {store.paymentCategory === 'ewallet' && store.paymentMethod && (
          <motion.div
            initial={mounted ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <EWalletInstructions methodCode={store.paymentMethod} />
          </motion.div>
        )}

        {store.paymentCategory === 'bank_transfer' && selectedMethodDef && store.vaNumber && (
          <motion.div
            initial={mounted ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <BankTransferInstructions
              bankName={selectedMethodDef.label}
              vaNumber={store.vaNumber}
              brandColor={selectedMethodDef.brandColor}
            />
          </motion.div>
        )}
      </div>

      {/* Bottom Action */}
      <div className="bg-white/80 backdrop-blur-sm border border-border/30 rounded-2xl p-4 shadow-sm space-y-3">
        <Button
          className="w-full bg-teal-gradient text-white font-semibold min-h-[48px] text-base rounded-xl hover:opacity-90 shadow-md shadow-teal/20 transition-all duration-200 disabled:opacity-60"
          onClick={handleAlreadyPaid}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
          ) : (
            <CheckCircle2 className="w-5 h-5 mr-2" />
          )}
          {isProcessing ? 'Memproses Pembayaran...' : 'Saya Sudah Membayar'}
        </Button>

        <Button
          variant="outline"
          className="w-full border-border/40 text-charcoal-light font-medium min-h-[44px] text-sm rounded-xl hover:border-teal/30 hover:text-teal transition-all duration-200 disabled:opacity-60"
          onClick={handleCheckStatus}
          disabled={isProcessing || isCheckingStatus}
        >
          {isCheckingStatus ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : (
            <RefreshCw className="w-4 h-4 mr-2" />
          )}
          Cek Status Pembayaran
        </Button>

        {!isProcessing && (
          <p className="text-xs text-center text-charcoal-light">
            Klik &ldquo;Saya Sudah Membayar&rdquo; setelah Anda melakukan pembayaran. Pembayaran akan diproses otomatis.
          </p>
        )}
      </div>
    </motion.div>
  );
}

function StepSuccess({ mounted }: { mounted: boolean }) {
  const store = useAppStore();

  const methodLabel = useMemo(() => {
    if (!store.paymentMethod) return '-';
    const allMethods = [...QRIS_METHODS, ...EWALLET_METHODS, ...BANK_METHODS];
    const found = allMethods.find((m) => m.code === store.paymentMethod);
    return found?.label || store.paymentMethod.toUpperCase();
  }, [store.paymentMethod]);

  return (
    <motion.div
      key="step-success"
      initial={mounted ? fadeUp.initial : false}
      animate={fadeUp.animate}
      exit={fadeUp.exit}
      transition={fadeUp.transition}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <motion.div
        initial={mounted ? { scale: 0 } : false}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.15 }}
        className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mb-6"
      >
        <motion.div
          initial={mounted ? { scale: 0, rotate: -30 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.35 }}
        >
          <CheckCircle2 className="w-14 h-14 text-emerald-500" />
        </motion.div>
      </motion.div>

      <motion.h2
        initial={mounted ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="font-serif text-2xl sm:text-3xl font-bold text-charcoal text-center mb-2"
      >
        Pembayaran Berhasil!
      </motion.h2>
      <motion.p
        initial={mounted ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="text-sm text-charcoal-light text-center mb-8 max-w-sm"
      >
        Terima kasih atas pembayaran Anda. Pesanan Anda sedang diproses.
      </motion.p>

      <motion.div
        initial={mounted ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="bg-white rounded-2xl border border-border/40 shadow-sm p-5 sm:p-6 max-w-md w-full mb-8"
      >
        <div className="space-y-3.5 text-sm">
          <div className="flex justify-between">
            <span className="text-charcoal-light">ID Pesanan</span>
            <span className="font-mono font-medium text-charcoal">{store.paymentOrderId || '-'}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-charcoal-light">Item</span>
            <span className="font-medium text-charcoal text-right max-w-[60%] truncate">{store.checkoutItem?.name || '-'}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-charcoal-light">Jumlah</span>
            <span className="font-bold text-teal">{store.checkoutItem ? formatPrice(store.checkoutItem.price) : '-'}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-charcoal-light">Metode</span>
            <span className="font-medium text-charcoal">{methodLabel}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={mounted ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        className="flex flex-col sm:flex-row gap-3 max-w-md w-full"
      >
        <Button
          className="flex-1 bg-teal-gradient text-white font-semibold min-h-[48px] rounded-xl hover:opacity-90 shadow-md shadow-teal/20 transition-all duration-200"
          onClick={() => {
            store.clearPayment();
            store.setUserDashTab('pesanan');
            store.setView('user-dashboard');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Package className="w-4 h-4 mr-2" />
          Lihat Pesanan Saya
        </Button>
        <Button
          variant="outline"
          className="flex-1 border-teal/20 text-teal font-semibold min-h-[48px] rounded-xl hover:bg-teal/5 transition-all duration-200"
          onClick={() => {
            store.clearPayment();
            store.setView('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Home className="w-4 h-4 mr-2" />
          Kembali ke Beranda
        </Button>
      </motion.div>
    </motion.div>
  );
}

function StepExpired({ mounted }: { mounted: boolean }) {
  const store = useAppStore();

  return (
    <motion.div
      key="step-expired"
      initial={mounted ? fadeUp.initial : false}
      animate={fadeUp.animate}
      exit={fadeUp.exit}
      transition={fadeUp.transition}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <motion.div
        initial={mounted ? { scale: 0.8, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
        className="bg-white rounded-2xl border border-border/40 shadow-sm p-6 sm:p-8 max-w-md w-full text-center"
      >
        <motion.div
          initial={mounted ? { scale: 0 } : false}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-5"
        >
          <AlertTriangle className="w-10 h-10 text-red-500" />
        </motion.div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mb-3">
          Waktu Pembayaran Habis
        </h2>
        <p className="text-sm text-charcoal-light leading-relaxed mb-6">
          Batas waktu pembayaran Anda telah berakhir. Pesanan ini dibatalkan secara otomatis. Anda dapat membuat pesanan baru dengan memilih metode pembayaran yang sama atau berbeda.
        </p>

        <Button
          className="w-full bg-teal-gradient text-white font-semibold min-h-[48px] text-base rounded-xl hover:opacity-90 shadow-md shadow-teal/20 transition-all duration-200"
          onClick={() => {
            store.setPaymentStep('method');
            store.setPaymentMethod(null, null);
            store.setVaNumber(null);
            store.setPaymentOrderId(null);
          }}
        >
          <Clock className="w-4 h-4 mr-2" />
          Coba Lagi
        </Button>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export function PaymentView() {
  const mounted = useMotionMounted();
  const { checkoutItem, paymentStep } = useAppStore();

  // Redirect if no checkout item
  useEffect(() => {
    if (!checkoutItem) {
      useAppStore.getState().setView('landing');
    }
  }, [checkoutItem]);

  if (!checkoutItem) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream/50 to-white">
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {paymentStep === 'method' && <StepMethod mounted={mounted} />}
        {paymentStep === 'pay' && <StepPay mounted={mounted} />}
        {paymentStep === 'success' && <StepSuccess mounted={mounted} />}
        {paymentStep === 'expired' && <StepExpired mounted={mounted} />}
      </div>
    </div>
  );
}