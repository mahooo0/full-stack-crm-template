import {
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'

import { TARGET_USER_KEY } from '../decorators'
import { PermissionService } from '../services'

@Injectable()
export class SuperAdminProtectionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly permissionService: PermissionService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const targetUserParam = this.reflector.getAllAndOverride<
      string | undefined
    >(TARGET_USER_KEY, [context.getHandler(), context.getClass()])

    if (!targetUserParam) {
      return true
    }

    const request = context.switchToHttp().getRequest()
    const currentUser = request.session?.user
    const targetUserId = request.params[targetUserParam] || request.body?.userId

    if (!currentUser || !targetUserId) {
      return true
    }

    if (currentUser.id === targetUserId) {
      return true
    }

    const isTargetSuperAdmin =
      await this.permissionService.isSuperAdmin(targetUserId)

    if (!isTargetSuperAdmin) {
      return true
    }

    const isCurrentSuperAdmin = await this.permissionService.isSuperAdmin(
      currentUser.id
    )

    if (!isCurrentSuperAdmin) {
      throw new ForbiddenException('Only super admins can modify other super admins')
    }

    return true
  }
}
