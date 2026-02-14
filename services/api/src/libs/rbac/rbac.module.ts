import { Global, Module } from '@nestjs/common'

import { SuperAdminProtectionGuard, PermissionsGuard } from './guards'
import {
  AuditLogRepository,
  PasswordHistoryRepository,
  RoleRepository
} from './repositories'
import {
  AuditLogService,
  PasswordHistoryService,
  PermissionService
} from './services'

@Global()
@Module({
  providers: [
    RoleRepository,
    AuditLogRepository,
    PasswordHistoryRepository,
    PermissionService,
    AuditLogService,
    PasswordHistoryService,
    PermissionsGuard,
    SuperAdminProtectionGuard
  ],
  exports: [
    RoleRepository,
    AuditLogRepository,
    PasswordHistoryRepository,
    PermissionService,
    AuditLogService,
    PasswordHistoryService,
    PermissionsGuard,
    SuperAdminProtectionGuard
  ]
})
export class RbacModule {}
