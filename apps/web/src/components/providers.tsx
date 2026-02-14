"use client"

import { QueryProvider, ThemeProvider, ToastProvider } from "@workspace/providers"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider>
        {children}
        <ToastProvider />
      </ThemeProvider>
    </QueryProvider>
  )
}
