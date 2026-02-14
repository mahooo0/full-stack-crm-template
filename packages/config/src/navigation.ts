import { LayoutDashboard, Users, Shield, Settings } from "lucide-react"

export interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  permission?: string
  children?: NavItem[]
}

export const navigationItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Users", href: "/users", icon: Users, permission: "users:read" },
  { title: "Roles", href: "/roles", icon: Shield, permission: "roles:read" },
  { title: "Settings", href: "/settings", icon: Settings, permission: "settings:read" },
]
