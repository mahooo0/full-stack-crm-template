import { useMe } from "./use-me"

export function usePermissions() {
  const { user } = useMe()

  const allPermissions: string[] = (() => {
    if (!user) return []
    const rolePermissions = user.roles.flatMap((role) => role.permissions)
    return [...new Set([...rolePermissions, ...user.permissionsOverride])]
  })()

  const hasPermission = (permission: string): boolean => {
    if (!user) return false
    return allPermissions.includes(permission)
  }

  const hasAnyPermission = (permissions: string[]): boolean => {
    if (!user) return false
    return permissions.some((p) => allPermissions.includes(p))
  }

  const hasAllPermissions = (permissions: string[]): boolean => {
    if (!user) return false
    return permissions.every((p) => allPermissions.includes(p))
  }

  const isSuperAdmin = (): boolean => {
    if (!user) return false
    return user.roles.some((r) => r.name === "SuperAdmin")
  }

  return {
    permissions: allPermissions,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    isSuperAdmin,
  }
}
