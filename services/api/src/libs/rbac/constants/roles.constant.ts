import { Permission } from './permissions.constant'

export const SystemRole = {
  SUPER_ADMIN: 'SuperAdmin',
  ADMIN: 'Admin',
  USER: 'User'
} as const

export type SystemRoleName = (typeof SystemRole)[keyof typeof SystemRole]

export const ROLE_PERMISSIONS: Record<SystemRoleName, string[]> = {
  [SystemRole.SUPER_ADMIN]: Object.values(Permission),

  [SystemRole.ADMIN]: Object.values(Permission).filter(
    p =>
      p !== Permission.ROLES_DELETE &&
      p !== Permission.ROLES_ASSIGN
  ),

  [SystemRole.USER]: [
    Permission.USERS_READ,
    Permission.DASHBOARD_READ
  ]
}
