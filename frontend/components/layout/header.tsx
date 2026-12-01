"use client";

import { Bell, Menu, Search } from "lucide-react";

type HeaderProps = {
  onMenuClick: () => void;
};

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex size-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-950 lg:hidden"
          aria-label="Open sidebar navigation"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Operations Control
          </p>
          <h1 className="truncate text-lg font-semibold text-slate-950">
            Handler AI
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="hidden h-10 w-64 items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 text-left text-sm text-slate-500 xl:flex"
          aria-label="Search workspace"
        >
          <Search className="size-4" aria-hidden="true" />
          <span>Search shipments, emails, or tasks</span>
        </button>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-950"
          aria-label="Notifications"
        >
          <Bell className="size-5" aria-hidden="true" />
        </button>
        <div className="flex size-10 items-center justify-center rounded-md bg-slate-950 text-sm font-semibold text-white">
          HA
        </div>
      </div>
    </header>
  );
}
