'use client';

import { useAppStore } from '@/store/app-store';
import {
  LayoutDashboard,
  FileText,
  ShoppingCart,
  MessageSquare,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';

interface AdminSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'templat', label: 'Kelola Templat', icon: FileText },
  { id: 'pesanan', label: 'Kelola Pesanan', icon: ShoppingCart },
  { id: 'konsultasi', label: 'Konsultasi', icon: MessageSquare },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

export function AdminSidebar({ activeTab, onTabChange }: AdminSidebarProps) {
  const { user, setView, setUser, sidebarCollapsed, setSidebarCollapsed } = useAppStore();

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  return (
    <aside
      className={`bg-gradient-to-b from-charcoal to-charcoal-light text-white flex flex-col h-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Header */}
      <div className="p-4 flex items-center gap-3 min-h-[64px]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal to-teal-light flex items-center justify-center shrink-0 shadow-lg shadow-teal/20">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={18}
            height={18}
            className="rounded-sm"
          />
        </div>
        {!sidebarCollapsed && (
          <div className="min-w-0">
            <span className="font-serif font-bold text-sm text-white/95 block">Pena Elit</span>
            <span className="text-[10px] font-semibold text-gold-light flex items-center gap-1 uppercase tracking-widest">
              <Shield className="w-2.5 h-2.5" /> Admin Panel
            </span>
          </div>
        )}
      </div>

      <Separator className="opacity-10 bg-white" />

      {/* User info */}
      <div className={`p-4 ${sidebarCollapsed ? 'px-2' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center text-xs font-bold text-gold-light shrink-0 ring-1 ring-white/10">
            A
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="text-sm font-medium text-white/90 truncate">{user?.name || 'Admin'}</p>
              <p className="text-[10px] text-gold-light font-semibold uppercase tracking-wider">Administrator</p>
            </div>
          )}
        </div>
      </div>

      <Separator className="opacity-10 bg-white" />

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const button = (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`admin-nav-item ${isActive ? 'active' : ''} w-full flex items-center gap-3 rounded-lg ${
                sidebarCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
              } ${
                isActive
                  ? 'text-white font-medium'
                  : 'text-white/45 hover:bg-white/[0.06] hover:text-white/75'
              }`}
            >
              <tab.icon className={`w-[18px] h-[18px] shrink-0 transition-colors duration-200 ${isActive ? 'text-teal-light' : ''}`} />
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

      <Separator className="opacity-10 bg-white" />

      {/* Bottom actions */}
      <div className="p-2 space-y-0.5">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 rounded-lg text-rose-400/70 hover:bg-rose-500/10 hover:text-rose-400 transition-all duration-200 ${
            sidebarCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
          }`}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" />
          {!sidebarCollapsed && <span className="text-sm">Keluar</span>}
        </button>

        <Button
          variant="ghost"
          size="sm"
          className="w-full text-white/30 hover:text-white/50 hover:bg-white/[0.06] transition-colors duration-200"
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