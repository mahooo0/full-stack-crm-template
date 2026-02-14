import type { Metadata } from "next"

import "./globals.css"

import { Providers } from "@/components/providers"
import { ExampleSidebar } from "@/components/example-sidebar"

export const metadata: Metadata = {
  title: "CRM Template - Component Showcase",
  description: "Interactive showcase of all UI components",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <div className="flex min-h-screen">
            <ExampleSidebar />
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  )
}
