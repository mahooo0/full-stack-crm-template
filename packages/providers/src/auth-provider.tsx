"use client"

import * as React from "react"

import type { User } from "@workspace/types/index"
import { useMe } from "@workspace/hooks/use-me"
import { usePermissions } from "@workspace/hooks/use-permissions"

interface AuthContextValue {
  user: User | undefined
  isLoading: boolean
  isAuthenticated: boolean
  permissions: string[]
  hasPermission: (permission: string) => boolean
  hasAnyPermission: (permissions: string[]) => boolean
  hasAllPermissions: (permissions: string[]) => boolean
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useMe()
  const {
    permissions,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  } = usePermissions()

  const value = React.useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: !!user,
      permissions,
      hasPermission,
      hasAnyPermission,
      hasAllPermissions,
    }),
    [user, isLoading, permissions, hasPermission, hasAnyPermission, hasAllPermissions]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = React.useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
