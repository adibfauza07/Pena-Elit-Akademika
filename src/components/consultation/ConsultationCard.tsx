'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  FileText,
  BookOpen,
  BarChart3,
  CheckCircle,
  GraduationCap,
  Globe,
} from 'lucide-react';
import type { ConsultationType } from '@/types';

function formatRupiah(n: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
}

const ICON_MAP: Record<string, React.ElementType> = {
  FileText,
  BookOpen,
  BarChart3,
  CheckCircle,
  GraduationCap,
  Globe,
};

interface ConsultationCardProps {
  consultation: ConsultationType;
  onSelect: (c: ConsultationType) => void;
}

export function ConsultationCard({ consultation, onSelect }: ConsultationCardProps) {
  const Icon = ICON_MAP[consultation.icon] || FileText;

  return (
    <Card className="card-premium group bg-white overflow-hidden">
      <CardContent className="p-6 sm:p-8">
        <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mb-6 group-hover:bg-teal-100 transition-colors">
          <Icon className="w-7 h-7 text-teal" />
        </div>

        <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
          {consultation.name}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {consultation.description}
        </p>

        <div className="mb-6">
          <span className="font-serif text-2xl font-bold text-charcoal">
            {formatRupiah(consultation.price)}
          </span>
          <span className="text-xs text-muted-foreground ml-1">/sesi</span>
        </div>

        <Button
          className="w-full bg-gold hover:bg-gold-dark text-white font-semibold"
          onClick={() => onSelect(consultation)}
        >
          Konsultasi Sekarang
        </Button>
      </CardContent>
    </Card>
  );
}