import type { ReactNode } from 'react';

export function AsyncBoundary({
  loading,
  error,
  empty,
  children,
}: {
  loading: boolean;
  error: string | null;
  empty?: boolean;
  children: ReactNode;
}) {
  if (loading) return <p className="text-slate-400">Loading…</p>;
  if (error) return <p className="text-red-400">Error: {error}</p>;
  if (empty) return <p className="text-slate-400">Nothing to show here yet.</p>;
  return <>{children}</>;
}
