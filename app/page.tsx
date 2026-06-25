"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { tokenStore } from "@/lib/api/http";
import { Spinner } from "@/components/ui/Spinner";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace(tokenStore.get() ? "/board" : "/login");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Spinner className="h-8 w-8 text-blue-600" />
    </div>
  );
}
