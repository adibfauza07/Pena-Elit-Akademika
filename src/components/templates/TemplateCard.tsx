'use client';

import Image from 'next/image';
import { Star, FileText, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Template } from '@/types';

function formatRupiah(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(n);
}

interface TemplateCardProps {
  template: Template;
  onSelect: (t: Template) => void;
}

export function TemplateCard({ template, onSelect }: TemplateCardProps) {
  const hasCoverImage = !!template.coverImage;
  const isNew = template.downloads > 200;

  return (
    <Card
      className="card-premium group cursor-pointer bg-white overflow-hidden"
      onClick={() => onSelect(template)}
    >
      {/* Cover Image or Placeholder */}
      <div className="aspect-[3/2] relative overflow-hidden">
        {hasCoverImage ? (
          <>
            <Image
              src={template.coverImage!}
              alt={template.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-teal/5 to-gold/5 flex items-center justify-center">
            <FileText className="w-12 h-12 text-teal/30" />
          </div>
        )}

        {/* Category badge - top left */}
        <Badge
          className={`absolute top-3 left-3 text-xs z-10 ${hasCoverImage ? 'bg-teal/90 backdrop-blur-sm text-white' : 'bg-teal text-white'}`}
        >
          {template.category}
        </Badge>

        {/* Format badge - top right */}
        <Badge
          variant="outline"
          className={`absolute top-3 right-3 text-xs z-10 ${hasCoverImage ? 'border-white/40 bg-white/15 backdrop-blur-sm text-white' : 'border-border bg-white/90'}`}
        >
          {template.format}
        </Badge>

        {/* Terbaru badge - bottom left, only if downloads > 200 */}
        {isNew && (
          <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold/90 backdrop-blur-sm text-white text-[11px] font-bold shadow-sm">
            <Sparkles className="w-3 h-3" />
            Terbaru
          </div>
        )}
      </div>

      <CardContent className="p-4 sm:p-5">
        <h3 className="font-semibold text-charcoal text-sm leading-snug mb-2 line-clamp-2 group-hover:text-teal transition-colors">
          {template.title}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <Badge
            variant="secondary"
            className="text-xs bg-cream-dark text-charcoal-light"
          >
            {template.major}
          </Badge>
          {template.specialization && (
            <span className="text-xs text-muted-foreground">
              {template.specialization}
            </span>
          )}
        </div>

        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {template.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-gold text-gold" />
            <span className="text-xs font-medium text-charcoal">
              {template.rating}
            </span>
            <span className="text-xs text-muted-foreground">
              ({template.downloads})
            </span>
          </div>
          <span className="font-serif font-bold text-charcoal">
            {formatRupiah(template.price)}
          </span>
        </div>

        <Button className="w-full mt-4 bg-teal hover:bg-teal-dark text-white text-sm font-semibold">
          Lihat Detail
        </Button>
      </CardContent>
    </Card>
  );
}