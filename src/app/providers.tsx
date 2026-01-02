"use client";

import CursorGlow from "@/components/ui/cursor-glow";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CursorGlow />
      {children}
    </>
  );
}
