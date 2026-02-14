"use client"

import { useState } from "react"

import {
  BarChart3,
  FileText,
  Home,
  LayoutDashboard,
  Settings,
  Shield,
  Users,
} from "lucide-react"
import { toast } from "sonner"

import { Separator } from "@workspace/ui/components/separator"
import {
  Sidebar,
  SidebarProvider,
  type SidebarItem,
} from "@workspace/ui/components/sidebar"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="rounded-lg border p-0 overflow-hidden">{children}</div>
    </div>
  )
}

const mainItems: SidebarItem[] = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Users", icon: Users, href: "/users", badge: 12 },
  { label: "Roles", icon: Shield, href: "/roles" },
  { label: "Reports", icon: BarChart3, href: "/reports", badge: "New" },
  { label: "Documents", icon: FileText, href: "/documents" },
]

const bottomItems: SidebarItem[] = [
  { label: "Settings", icon: Settings, href: "/settings" },
]

export default function SidebarDemoPage() {
  const [activePath, setActivePath] = useState("/dashboard")

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Sidebar</h1>
        <p className="text-muted-foreground">
          Generalized sidebar with collapsible navigation, badge support, user
          section, and framer-motion animations.
        </p>
      </div>

      <Separator />

      {/* Full Sidebar */}
      <Section
        title="Full Sidebar"
        description="Sidebar with navigation items, bottom items, user section, and logout. Click the chevron to collapse."
      >
        <div className="flex h-[500px]">
          <SidebarProvider>
            <Sidebar
              items={mainItems}
              bottomItems={bottomItems}
              currentPath={activePath}
              onNavigate={(href) => {
                setActivePath(href)
                toast.info(`Navigate to: ${href}`)
              }}
              onLogout={() => toast.info("Logout clicked")}
              user={{
                name: "John Doe",
                email: "john@example.com",
              }}
            />
          </SidebarProvider>
          <div className="flex flex-1 items-center justify-center bg-muted/30">
            <div className="text-center">
              <p className="text-lg font-medium">Current path: {activePath}</p>
              <p className="text-sm text-muted-foreground">
                Click sidebar items to navigate. Use the chevron to
                collapse/expand.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Props Reference */}
      <Section
        title="Props Reference"
        description="Key props accepted by the Sidebar component."
      >
        <div className="p-6">
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-3 gap-4 border-b pb-2 font-medium">
              <span>Prop</span>
              <span>Type</span>
              <span>Description</span>
            </div>
            {[
              ["items", "SidebarItem[]", "Main navigation items"],
              ["bottomItems", "SidebarItem[]", "Items pinned to the bottom"],
              ["currentPath", "string", "Currently active route"],
              ["onNavigate", "(href: string) => void", "Navigation callback"],
              ["onLogout", "() => void", "Logout button callback"],
              ["logo", "ReactNode", "Custom logo element"],
              ["user", "{ name, email, avatar? }", "User info for footer"],
            ].map(([prop, type, desc]) => (
              <div key={prop} className="grid grid-cols-3 gap-4 border-b pb-2">
                <code className="text-xs">{prop}</code>
                <code className="text-xs text-muted-foreground">{type}</code>
                <span className="text-muted-foreground">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  )
}
