export enum PermissionModule {
  Users = "users",
  Roles = "roles",
  Settings = "settings",
  Audit = "audit",
  Dashboard = "dashboard",
}

export enum PermissionAction {
  Read = "read",
  Create = "create",
  Update = "update",
  Delete = "delete",
  Assign = "assign",
}

export type PermissionString = `${PermissionModule}:${PermissionAction}`

export type ModulePermissionsMap = Partial<
  Record<PermissionModule, Set<PermissionAction>>
>

export function parsePermission(p: string): {
  mod: PermissionModule | null
  action: PermissionAction | null
} {
  const [m, a] = p.split(":")
  const mod = (Object.values(PermissionModule) as string[]).includes(m!)
    ? (m as PermissionModule)
    : null
  const action = (Object.values(PermissionAction) as string[]).includes(a!)
    ? (a as PermissionAction)
    : null
  return { mod, action }
}

export function groupPermissions(permissions: string[]): ModulePermissionsMap {
  const map: ModulePermissionsMap = {}
  for (const p of permissions) {
    const { mod, action } = parsePermission(p)
    if (!mod || !action) {
      continue
    }
    if (!map[mod]) {
      map[mod] = new Set<PermissionAction>()
    }
    map[mod]!.add(action)
  }
  return map
}
