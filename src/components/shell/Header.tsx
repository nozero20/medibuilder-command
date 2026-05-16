'use client';

import { Menu } from 'lucide-react';
import { BranchSelector } from './BranchSelector';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        aria-label="메뉴 열기"
        className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
        onClick={onMenuClick}
      >
        <Menu className="h-5 w-5" />
      </button>
      <p className="text-sm font-semibold text-slate-900 lg:hidden">MediBuilder</p>

      <div className="flex-1" />

      <BranchSelector />

      <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 text-sm font-semibold text-teal-700">
          원
        </div>
        <span className="hidden text-sm font-medium text-slate-700 sm:inline">원장님</span>
      </div>
    </header>
  );
}
