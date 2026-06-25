"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { hydrate } from "@/store/authSlice";
import { Spinner } from "@/components/ui/Spinner";
import type { Role } from "@/lib/types";

export function AuthGuard({
  children,
  requireRole,
}: {
  children: ReactNode;
  requireRole?: Role;
}) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { token, role, hydrated } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!hydrated) dispatch(hydrate());
  }, [hydrated, dispatch]);

  useEffect(() => {
    if (!hydrated) return;
    if (!token) {
      router.replace("/login");
    } else if (requireRole && role !== requireRole) {
      router.replace("/board");
    }
  }, [hydrated, token, role, requireRole, router]);

  if (!hydrated || !token || (requireRole && role !== requireRole)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner className="h-8 w-8 text-blue-600" />
      </div>
    );
  }

  return <>{children}</>;
}
