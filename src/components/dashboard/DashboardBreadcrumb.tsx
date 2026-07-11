'use client';

import { ChevronRight, LayoutDashboard } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface DashboardBreadcrumbProps {
  items: BreadcrumbItem[];
}

export function DashboardBreadcrumb({ items }: DashboardBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
      <span className="flex items-center gap-1 text-muted-foreground/70">
        <LayoutDashboard className="w-3.5 h-3.5" />
        Dashboard
      </span>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const Icon = item.icon;
        return (
          <span key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="w-3 h-3 text-muted-foreground/40" />
            {isLast ? (
              <span className="flex items-center gap-1 text-charcoal font-medium">
                {Icon && <Icon className="w-3.5 h-3.5 text-teal" />}
                {item.label}
              </span>
            ) : (
              <span className="flex items-center gap-1">
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}