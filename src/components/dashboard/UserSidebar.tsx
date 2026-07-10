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
      className={`bg-white border-r border-border flex flex-col h-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Header */}
      <div className="p-4 flex items-center gap-3 min-h-[64px]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal to-teal-dark flex items-center justify-center shrink-0 shadow-md shadow-teal/20">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={20}
            height={20}
            className="rounded-sm"
          />
        </div>
        {!sidebarCollapsed && (
          <span className="font-serif font-bold text-sm text-charcoal truncate">Pena Elit</span>
        )}
      </div>

      <Separator className="opacity-60" />

      {/* User info */}
      <div className={`p-4 ${sidebarCollapsed ? 'px-2' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="avatar-gradient-ring shrink-0">
            <div className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-xs font-bold text-teal-dark">
              {user?.name?.[0] || 'U'}
            </div>
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-charcoal truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          )}
        </div>
      </div>

      <Separator className="opacity-60" />

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const button = (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`sidebar-nav-item ${isActive ? 'active' : ''} w-full flex items-center gap-3 rounded-lg ${
                sidebarCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
              } ${
                isActive
                  ? 'text-teal font-medium'
                  : 'text-charcoal-light hover:bg-cream/80 hover:text-charcoal'
              }`}
            >
              <tab.icon className={`w-[18px] h-[18px] shrink-0 transition-colors duration-200 ${isActive ? 'text-teal' : ''}`} />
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

      <Separator className="opacity-60" />

      {/* Bottom actions */}
      <div className="p-2 space-y-0.5">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200 ${
            sidebarCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
          }`}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" />
          {!sidebarCollapsed && <span className="text-sm">Keluar</span>}
        </button>

        <Button
          variant="ghost"
          size="sm"
          className="w-full text-muted-foreground hover:text-charcoal-light hover:bg-cream/80 transition-colors duration-200"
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