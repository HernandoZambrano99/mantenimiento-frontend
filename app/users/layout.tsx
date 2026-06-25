"use client";

import { type ReactNode } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { AppShell } from "@/components/layout/AppShell";

export default function UsersLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard requireRole="ADMIN">
      <AppShell>{children}</AppShell>
    </AuthGuard>
  );
}
