"use client"

import { usePathname, useRouter } from "next/navigation"

import { BOTTOM_NAV_ITEMS, MAIN_NAV_ITEMS } from "@workspace/config"
import { useLogout, useMe, useUserPermissions } from "@workspace/hooks"
import {
  Sidebar,
  SidebarProvider,
} from "@workspace/ui/components/sidebar"
import { Skeleton } from "@workspace/ui/components/skeleton"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isLoading } = useMe()
  const { hasPermission } = useUserPermissions()
  const { logout } = useLogout({
    onSuccess: () => router.push("/login"),
  })

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Skeleton className="h-8 w-32" />
      </div>
    )
  }

  if (!user) {
    router.push("/login")
    return null
  }

  const sidebarItems = MAIN_NAV_ITEMS
    .filter(item => !item.permission || hasPermission(item.permission))
    .map(item => ({ label: item.label, icon: item.icon, href: item.href }))

  const bottomItems = BOTTOM_NAV_ITEMS
    .filter(item => !item.permission || hasPermission(item.permission))
    .map(item => ({ label: item.label, icon: item.icon, href: item.href }))

  return (
    <SidebarProvider>
      <div className="flex h-screen">
        <Sidebar
          items={sidebarItems}
          bottomItems={bottomItems}
          currentPath={pathname}
          onNavigate={(href) => router.push(href)}
          onLogout={() => logout()}
          user={{
            name: user.displayName || `${user.firstName} ${user.lastName}`.trim() || user.email,
            email: user.email,
          }}
        />
        <main className="flex-1 overflow-auto bg-background p-6">
          {children}
        </main>
      </div>
    </SidebarProvider>
  )
}
