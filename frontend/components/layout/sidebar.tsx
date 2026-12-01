"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Boxes, X } from "lucide-react";
import {
  primaryNavigation,
  secondaryNavigation,
} from "@/lib/navigation";
import type { NavigationItem } from "@/types/navigation";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavigationLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavigationItem;
  pathname: string;
  onNavigate?: () => void;
}) {
  const active = isActiveRoute(pathname, item.href);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onNavigate={onNavigate}
      className={[
        "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
        active
          ? "bg-slate-900 text-white"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
      ].join(" ")}
      aria-current={active ? "page" : undefined}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      <span>{item.title}</span>
    </Link>
  );
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
        <Link
          href="/"
          onNavigate={onClose}
          className="flex min-w-0 items-center gap-3"
          aria-label="Handler AI dashboard"
        >
          <span className="flex size-9 items-center justify-center rounded-md bg-slate-950 text-white">
            <Boxes className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-slate-950">
              Handler AI
            </span>
            <span className="block truncate text-xs text-slate-500">
              Logistics Operations
            </span>
          </span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex size-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-950 lg:hidden"
          aria-label="Close sidebar navigation"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-6 px-3 py-4" aria-label="Main navigation">
        <div className="space-y-1">
          {primaryNavigation.map((item) => (
            <NavigationLink
              key={item.href}
              item={item}
              pathname={pathname}
              onNavigate={onClose}
            />
          ))}
        </div>

        <div className="mt-auto space-y-1 border-t border-slate-200 pt-4">
          {secondaryNavigation.map((item) => (
            <NavigationLink
              key={item.href}
              item={item}
              pathname={pathname}
              onNavigate={onClose}
            />
          ))}
        </div>
      </nav>
    </div>
  );
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      <aside className="hidden h-screen w-72 shrink-0 border-r border-slate-200 bg-white lg:sticky lg:top-0 lg:block">
        <SidebarContent />
      </aside>

      <div
        className={[
          "fixed inset-0 z-40 bg-slate-950/40 transition-opacity lg:hidden",
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        ].join(" ")}
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white shadow-xl transition-transform lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        aria-label="Sidebar navigation"
      >
        <SidebarContent onClose={onClose} />
      </aside>
    </>
  );
}
