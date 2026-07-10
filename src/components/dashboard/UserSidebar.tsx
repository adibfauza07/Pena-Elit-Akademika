'use client';

import { useAppStore } from '@/store/app-store';
import {
  LayoutDashboard,
  FileText,
  Download,
  MessageSquare,
  Sparkles,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';

interface UserSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'pesanan', label: 'Pesanan Saya', icon: FileText },
  { id: 'templates', label: 'Templat Saya', icon: Download },
  { id: 'konsultasi', label: 'Konsultasi', icon: MessageSquare },
  { id: 'ai', label: 'Riwayat AI', icon: Sparkles },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

export function UserSidebar({ activeTab, onTabChange }: UserSidebarProps) {
  const { user, setView, setUser, sidebarCollapsed, setSidebarCollapsed } = useAppStore();

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  return (
    <aside
      className={`bg-white border-r border-border flex flex-col h-full transition-all duration-300 ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Header */}
      <div className="p-4 flex items-center gap-3 min-h-[64px]">
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={32}
          height={32}
          className="rounded shrink-0"
        />
        {!sidebarCollapsed && (
          <span className="font-serif font-bold text-sm text-charcoal truncate">Pena Elit</span>
        )}
      </div>

      <Separator />

      {/* User info */}
      <div className={`p-4 ${sidebarCollapsed ? 'px-2' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-teal-10 text-teal flex items-center justify-center text-xs font-bold shrink-0">
            {user?.name?.[0] || 'U'}
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="text-sm font-medium text-charcoal truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          )}
        </div>
      </div>

      <Separator />

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const button = (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center gap-3 rounded-lg transition-colors ${
                sidebarCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
              } ${
                isActive
                  ? 'bg-teal-50 text-teal font-medium'
                  : 'text-charcoal-light hover:bg-cream hover:text-charcoal'
              }`}
            >
              <tab.icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal' : ''}`} />
              {!sidebarCollapsed && <span className="text-sm">{tab.label}</span>}
            </button>
          );

          if (sidebarCollapsed) {
            return (
              <Tooltip key={tab.id}>
                <TooltipTrigger asChild>{button}</TooltipTrigger>
                <TooltipContent side="right">{tab.label}</TooltipContent>
              </Tooltip>
            );
          }

          return button;
        })}
      </nav>

      <Separator />

      {/* Bottom actions */}
      <div className="p-2 space-y-1">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 rounded-lg text-red-500 hover:bg-red-50 transition-colors ${
            sidebarCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!sidebarCollapsed && <span className="text-sm">Keluar</span>}
        </button>

        <Button
          variant="ghost"
          size="sm"
          className="w-full text-muted-foreground"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4 mr-2" />
              <span className="text-xs">Tutup Sidebar</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}