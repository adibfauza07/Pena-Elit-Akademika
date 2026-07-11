'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAppStore } from '@/store/app-store';
import type { AppView } from '@/types';
import {
  Search,
  FileText,
  MessageSquare,
  BookOpen,
  Sparkles,
  CreditCard,
  Info,
  Phone,
  LogIn,
  UserPlus,
  ArrowRight,
  TrendingUp,
  Clock,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const SEARCH_ITEMS: { icon: typeof FileText; label: string; view: AppView; category: string }[] = [
  { icon: FileText, label: 'Templat Skripsi', view: 'templates', category: 'Layanan' },
  { icon: MessageSquare, label: 'Jasa Konsultasi', view: 'consultation', category: 'Layanan' },
  { icon: BookOpen, label: 'Jurnal & Tugas', view: 'jurnal', category: 'Layanan' },
  { icon: Sparkles, label: 'Generator AI Judul', view: 'ai-generator', category: 'Layanan' },
  { icon: CreditCard, label: 'Paket Harga', view: 'pricing', category: 'Layanan' },
  { icon: Info, label: 'Tentang Kami', view: 'about', category: 'Halaman' },
  { icon: Phone, label: 'Hubungi Kami', view: 'contact', category: 'Halaman' },
  { icon: LogIn, label: 'Masuk', view: 'login', category: 'Akun' },
  { icon: UserPlus, label: 'Daftar', view: 'register', category: 'Akun' },
];

const CATEGORIES = ['Layanan', 'Halaman', 'Akun'] as const;

const TRENDING_SEARCHES = [
  { icon: FileText, label: 'Templat Skripsi UI', view: 'templates' as AppView },
  { icon: Sparkles, label: 'Generator Judul AI', view: 'ai-generator' as AppView },
  { icon: CreditCard, label: 'Paket Premium', view: 'pricing' as AppView },
  { icon: MessageSquare, label: 'Konsultasi Skripsi', view: 'consultation' as AppView },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function SearchPalette() {
  const { currentView, setView } = useAppStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<{ label: string; view: AppView }[]>([
    { label: 'Templat Skripsi', view: 'templates' },
    { label: 'Generator AI Judul', view: 'ai-generator' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const isDashboard = currentView === 'user-dashboard' || currentView === 'admin-dashboard';
  const isAuth = currentView === 'login' || currentView === 'register';
  const showTrigger = !isDashboard && !isAuth;

  const hasQuery = query.trim().length > 0;

  // ---- Filtering ----------------------------------------------------------

  const filtered = hasQuery
    ? SEARCH_ITEMS.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
      )
    : SEARCH_ITEMS;

  const grouped = CATEGORIES.map((cat) => ({
    name: cat,
    items: filtered.filter((item) => item.category === cat),
  })).filter((group) => group.items.length > 0);

  const flatItems = grouped.flatMap((g) => g.items);

  // All navigable items when no query (trending + recent + all grouped)
  const defaultFlatItems = useMemo(() => {
    const trending = TRENDING_SEARCHES.map((t) => ({ label: t.label, view: t.view, icon: t.icon }));
    const recent = recentSearches.map((r) => {
      const match = SEARCH_ITEMS.find((si) => si.label === r.label);
      return { label: r.label, view: r.view, icon: match?.icon || Search };
    });
    const allItems = SEARCH_ITEMS.map((si) => ({ label: si.label, view: si.view, icon: si.icon }));
    return [...trending, ...recent, ...allItems];
  }, [recentSearches]);

  // Effective flat list depends on whether there's a query
  const effectiveFlatItems = hasQuery ? flatItems : defaultFlatItems;

  // ---- Navigation ---------------------------------------------------------

  const selectItem = useCallback(
    (view: AppView, label?: string) => {
      setView(view);
      setOpen(false);
      setQuery('');
      setSelectedIndex(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (label) {
        setRecentSearches((prev) => {
          const filtered = prev.filter((s) => s.label !== label);
          return [{ label, view }, ...filtered].slice(0, 3);
        });
      }
    },
    [setView]
  );

  const handleSelectCurrent = () => {
    if (effectiveFlatItems[selectedIndex]) {
      selectItem(effectiveFlatItems[selectedIndex].view, effectiveFlatItems[selectedIndex].label);
    }
  };

  // ---- Keyboard -----------------------------------------------------------

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery('');
            setSelectedIndex(0);
          }
          return !prev;
        });
      }
      if (e.key === 'Escape' && open) {
        setQuery('');
        setSelectedIndex(0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < effectiveFlatItems.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : effectiveFlatItems.length - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSelectCurrent();
    }
  };

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
    setOpen(nextOpen);
  };

  // ---- Helpers ------------------------------------------------------------

  const renderItem = (label: string, view: AppView, Icon: typeof FileText, globalIdx: number) => {
    const isSelected = globalIdx === selectedIndex;
    return (
      <button
        key={`${label}-${globalIdx}`}
        onClick={() => selectItem(view, label)}
        onMouseEnter={() => setSelectedIndex(globalIdx)}
        className={cn(
          'flex items-center gap-3 w-full px-4 py-2.5 text-left text-sm transition-all duration-150',
          isSelected
            ? 'search-item-focus text-teal'
            : 'text-charcoal-light hover:bg-cream'
        )}
      >
        <span
          className={cn(
            'flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-colors',
            isSelected ? 'bg-teal/15 text-teal' : 'bg-cream text-muted-foreground'
          )}
        >
          <Icon className="w-4 h-4" />
        </span>
        <span className="flex-1 font-medium truncate">{label}</span>
        {isSelected && (
          <span className="text-[10px] text-teal font-medium">Enter ↵</span>
        )}
      </button>
    );
  };

  // ---- Render -------------------------------------------------------------

  return (
    <>
      {showTrigger && (
        <button
          onClick={() => {
            setQuery('');
            setSelectedIndex(0);
            setOpen(true);
          }}
          className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-teal/20 shadow-lg px-4 py-2.5 text-sm font-medium text-charcoal-light hover:text-teal hover:border-teal/40 hover:shadow-xl transition-all duration-300 group"
          aria-label="Buka pencarian (Ctrl+K)"
        >
          <Search className="w-4 h-4 text-teal group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline">Cari</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-border bg-cream px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            <span className="text-xs">⌘</span>K
          </kbd>
        </button>
      )}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="sm:max-w-lg rounded-2xl overflow-hidden p-0 gap-0 border-teal/10 shadow-2xl"
        >
          <DialogTitle className="sr-only">Pencarian Cepat</DialogTitle>

          {/* Search Input */}
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <Search className="w-5 h-5 text-teal shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Cari layanan, halaman, atau akun…"
              className="flex-1 bg-transparent text-sm text-charcoal placeholder:text-muted-foreground outline-none"
            />
            {!query ? (
              <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-border bg-cream/80 px-2 py-1 font-mono text-[11px] text-muted-foreground select-none pointer-events-none">
                <span className="text-xs">⌘</span>K
              </kbd>
            ) : (
              <button
                onClick={() => {
                  setQuery('');
                  setSelectedIndex(0);
                  inputRef.current?.focus();
                }}
                className="text-xs text-muted-foreground hover:text-charcoal border border-border rounded-md px-1.5 py-0.5 transition-colors"
              >
                ESC
              </button>
            )}
          </div>

          {/* Results */}
          <div className="max-h-80 overflow-y-auto py-2">
            {hasQuery ? (
              /* ---- Search results ---- */
              flatItems.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    Tidak ada hasil untuk &quot;{query}&quot;
                  </p>
                </div>
              ) : (
                <div>
                  {(() => {
                    let idx = 0;
                    return grouped.map((group) => {
                      const groupStartIdx = idx;
                      idx += group.items.length;
                      return (
                        <div key={group.name}>
                          <div className="px-4 pt-3 pb-1.5">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                              {group.name}
                            </span>
                          </div>
                          {group.items.map((item, i) => {
                            const globalIdx = groupStartIdx + i;
                            return renderItem(item.label, item.view, item.icon, globalIdx);
                          })}
                        </div>
                      );
                    });
                  })()}
                </div>
              )
            ) : (
              /* ---- Default: Trending + Recent + All ---- */
              <div>
                {/* Trending Searches */}
                <div className="px-4 pt-2 pb-1.5">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    <TrendingUp className="w-3 h-3" />
                    Trending
                  </span>
                </div>
                {TRENDING_SEARCHES.map((item, i) => renderItem(item.label, item.view, item.icon, i))}

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <>
                    <div className="px-4 pt-4 pb-1.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        Terakhir Dicari
                      </span>
                      <button
                        onClick={() => setRecentSearches([])}
                        className="text-[10px] text-muted-foreground hover:text-charcoal transition-colors"
                      >
                        Hapus
                      </button>
                    </div>
                    {recentSearches.map((item, i) => {
                      const globalIdx = TRENDING_SEARCHES.length + i;
                      const match = SEARCH_ITEMS.find((si) => si.label === item.label);
                      const Icon = match?.icon || Search;
                      return renderItem(item.label, item.view, Icon, globalIdx);
                    })}
                  </>
                )}

                {/* All items grouped */}
                {(() => {
                  const offset = TRENDING_SEARCHES.length + recentSearches.length;
                  return (
                    <div className="mt-2">
                      {grouped.map((group) => (
                        <div key={group.name}>
                          <div className="px-4 pt-3 pb-1.5">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                              {group.name}
                            </span>
                          </div>
                          {group.items.map((item) => {
                            const itemGlobalIndex = SEARCH_ITEMS.indexOf(item);
                            const globalIdx = offset + itemGlobalIndex;
                            return renderItem(item.label, item.view, item.icon, globalIdx);
                          })}
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Footer hint */}
          <div className="flex items-center gap-3 sm:gap-4 border-t border-border px-4 py-2.5 text-[11px] text-muted-foreground overflow-x-auto">
            <span className="flex items-center gap-1 shrink-0">
              <kbd className="rounded border border-border bg-cream px-1 py-px font-mono text-[10px]">
                <span className="text-[9px]">⌘</span>K
              </kbd>
              <span className="hidden sm:inline">Buka / Tutup</span>
            </span>
            <span className="flex items-center gap-1 shrink-0">
              <kbd className="rounded border border-border bg-cream px-1 py-px font-mono text-[10px]">
                ↑↓
              </kbd>
              <span className="hidden sm:inline">Navigasi</span>
            </span>
            <span className="flex items-center gap-1 shrink-0">
              <kbd className="rounded border border-border bg-cream px-1 py-px font-mono text-[10px]">
                ↵
              </kbd>
              <span className="hidden sm:inline">Pilih</span>
            </span>
            <span className="flex items-center gap-1 shrink-0">
              <kbd className="rounded border border-border bg-cream px-1 py-px font-mono text-[10px]">
                esc
              </kbd>
              <span className="hidden sm:inline">Tutup</span>
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}