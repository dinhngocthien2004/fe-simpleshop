"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/auth/login");
  }, [loading, user, router]);

  if (loading) return (
    <main className="mx-auto max-w-7xl p-6 flex items-center justify-center min-h-[60vh]">
      <p className="text-slate-500">Loading...</p>
    </main>
  );
  if (!user) return null;
  return <>{children}</>;
}
