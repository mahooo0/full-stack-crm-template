"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  FormInput,
  LayoutDashboard,
  ListFilter,
  MousePointerClick,
  PanelLeft,
  RectangleEllipsis,
  SquareKanban,
  Table2,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"

const navItems = [
  { href: "/", label: "Home", icon: LayoutDashboard },
  { href: "/buttons", label: "Buttons", icon: MousePointerClick },
  { href: "/inputs", label: "Inputs", icon: FormInput },
  { href: "/forms", label: "Forms", icon: RectangleEllipsis },
  { href: "/dialogs", label: "Dialogs & Sheets", icon: SquareKanban },
  { href: "/tables", label: "Tables", icon: Table2 },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/sidebar-demo", label: "Sidebar", icon: PanelLeft },
  { href: "/filters", label: "Filters", icon: ListFilter },
]

export function ExampleSidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-col border-r bg-sidebar">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="text-lg font-bold">
          CRM Showcase
        </Link>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isActive &&
                  "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
      <div className="border-t px-6 py-4">
        <p className="text-xs text-muted-foreground">
          CRM Template v0.1.0
        </p>
      </div>
    </aside>
  )
}
