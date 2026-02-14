export enum UserStatus {
  ACTIVE = "ACTIVE",
  BLOCKED = "BLOCKED",
  PENDING = "PENDING",
}

export enum AuthMethod {
  CREDENTIALS = "CREDENTIALS",
  GOOGLE = "GOOGLE",
}

export interface Role {
  id: string
  name: string
  system: boolean
  permissions: string[]
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  phone: string | null
  firstName: string
  lastName: string
  displayName: string
  picture: string | null
  status: UserStatus
  isVerified: boolean
  isTwoFactorEnabled: boolean
  method: AuthMethod
  createdAt: string
  updatedAt: string
  roles: Role[]
  permissionsOverride: string[]
}
