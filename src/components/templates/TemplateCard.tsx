'use client';

import { Star, FileText } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Template } from '@/types';

function formatRupiah(n: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
}

interface TemplateCardProps {
  template: Template;
  onSelect: (t: Template) => void;
}

export function TemplateCard({ template, onSelect }: TemplateCardProps) {
  return (
    <Card
      className="card-premium group cursor-pointer bg-white overflow-hidden"
      onClick={() => onSelect(template)}
    >
      {/* Cover placeholder */}
      <div className="aspect-[3/2] bg-gradient-to-br from-teal/5 to-gold/5 flex items-center justify-center relative">
        <FileText className="w-12 h-12 text-teal/30" />
        <Badge className="absolute top-3 left-3 bg-teal text-white text-xs">
          {template.category}
        </Badge>
        <Badge variant="outline" className="absolute top-3 right-3 border-border bg-white/90 text-xs">
          {template.format}
        </Badge>
      </div>

      <CardContent className="p-4 sm:p-5">
        <h3 className="font-semibold text-charcoal text-sm leading-snug mb-2 line-clamp-2 group-hover:text-teal transition-colors">
          {template.title}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary" className="text-xs bg-cream-dark text-charcoal-light">
            {template.major}
          </Badge>
        </div>

        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{template.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-gold text-gold" />
            <span className="text-xs font-medium text-charcoal">{template.rating}</span>
            <span className="text-xs text-muted-foreground">({template.downloads})</span>
          </div>
          <span className="font-serif font-bold text-charcoal">{formatRupiah(template.price)}</span>
        </div>

        <Button className="w-full mt-4 bg-teal hover:bg-teal-dark text-white text-sm font-semibold">
          Lihat Detail
        </Button>
      </CardContent>
    </Card>
  );
}