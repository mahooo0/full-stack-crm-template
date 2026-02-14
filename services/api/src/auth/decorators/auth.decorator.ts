import { applyDecorators, UseGuards } from '@nestjs/common'
import { PermissionsGuard } from '@/libs/rbac/guards/permissions.guard'
import { AuthGuard } from '../guards/auth.guard'

export function Authorization(...permissions: string[]) {
  return applyDecorators(UseGuards(AuthGuard, PermissionsGuard))
}
