"use client";

import { type ComponentType, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, LogOut, Users, Wrench } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/authSlice";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function AppShell({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const role = useAppSelector((s) => s.auth.role);

  function handleLogout() {
    dispatch(logout());
    router.replace("/login");
  }

  function NavItem({
    href,
    label,
    Icon,
  }: {
    href: string;
    label: string;
    Icon: ComponentType<{ className?: string }>;
  }) {
    const active = pathname.startsWith(href);
    return (
      <Link
        href={href}
        className={cn(
          "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition",
          active
            ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
            : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
        )}
      >
        <Icon className="h-4 w-4" />
        {label}
      </Link>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white">
              <Wrench className="h-4 w-4" />
            </span>
            <span className="hidden sm:inline">Mantenimiento</span>
          </div>
          <nav className="flex items-center gap-1">
            <NavItem href="/board" label="Tablero" Icon={LayoutGrid} />
            {role === "ADMIN" && (
              <NavItem href="/users" label="Usuarios" Icon={Users} />
            )}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300 sm:inline">
              {role}
            </span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Salir</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
