"use client";

import { ZakatProvider } from "@/context/ZakatContext";
import type { ReactNode } from "react";

export function AppProvider({ children }: { children: ReactNode }) {
  return <ZakatProvider>{children}</ZakatProvider>;
}
