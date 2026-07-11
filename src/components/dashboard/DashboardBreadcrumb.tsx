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
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs text-muted-foreground mb-3 sm:mb-4 min-w-0">
      <span className="flex items-center gap-1 text-muted-foreground/70 shrink-0">
        <LayoutDashboard className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        <span className="hidden sm:inline">Dashboard</span>
      </span>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const Icon = item.icon;
        return (
          <span key={item.label} className="flex items-center gap-1 sm:gap-1.5 min-w-0">
            <ChevronRight className="w-3 h-3 text-muted-foreground/40 shrink-0" />
            {isLast ? (
              <span className="flex items-center gap-1 text-charcoal font-medium truncate">
                {Icon && <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-teal shrink-0" />}
                <span className="truncate">{item.label}</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 truncate">
                {Icon && <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />}
                <span className="truncate">{item.label}</span>
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}