'use client';

import { cn } from '@/lib/utils';

export interface MobileBottomNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface MobileBottomNavProps {
  items: MobileBottomNavItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  onMoreClick?: () => void;
  theme?: 'light' | 'dark';
}

export function MobileBottomNav({
  items,
  activeTab,
  onTabChange,
  onMoreClick,
  theme = 'light',
}: MobileBottomNavProps) {
  // If there are 5 items, the 5th is "More" button
  const mainItems = items.length > 4 ? items.slice(0, 4) : items;
  const hasMore = items.length > 4;

  return (
    <nav
      className={cn(
        'md:hidden fixed bottom-0 left-0 right-0 z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.06)]',
        theme === 'dark'
          ? 'bg-charcoal border-t border-white/[0.08]'
          : 'bg-white border-t border-border/60'
      )}
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Dashboard navigation"
    >
      <div className="flex items-center justify-around h-16 px-1">
        {mainItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                'flex flex-col items-center justify-center flex-1 min-h-[44px] relative transition-colors duration-200',
                isActive
                  ? theme === 'dark'
                    ? 'text-teal-light'
                    : 'text-teal'
                  : theme === 'dark'
                    ? 'text-white/40 hover:text-white/60'
                    : 'text-muted-foreground hover:text-charcoal-light'
              )}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Active dot indicator */}
              {isActive && (
                <span
                  className={cn(
                    'absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full',
                    theme === 'dark' ? 'bg-teal-light' : 'bg-teal'
                  )}
                />
              )}
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-1 font-medium leading-tight">{item.label}</span>
            </button>
          );
        })}

        {hasMore && (
          <button
            onClick={onMoreClick}
            className={cn(
              'flex flex-col items-center justify-center flex-1 min-h-[44px] relative transition-colors duration-200',
              theme === 'dark'
                ? 'text-white/40 hover:text-white/60'
                : 'text-muted-foreground hover:text-charcoal-light'
            )}
            aria-label="More"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <circle cx="10" cy="4" r="2" />
              <circle cx="10" cy="10" r="2" />
              <circle cx="10" cy="16" r="2" />
            </svg>
            <span className="text-[10px] mt-1 font-medium leading-tight">More</span>
          </button>
        )}
      </div>
    </nav>
  );
}