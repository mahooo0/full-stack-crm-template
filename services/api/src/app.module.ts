import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { AuthModule } from './auth/auth.module'
import { EmailConfirmationModule } from './auth/email-confirmation/email-confirmation.module'
import { HealthModule } from './health/health.module'
import { IS_DEV_ENV } from './libs/common/utils/is-dev.utils'
import { MailModule } from './libs/mail/mail.module'
import { RbacModule } from './libs/rbac'
import { PrismaModule } from './prisma/prisma.module'
import { RoleModule } from './role/role.module'
import { UserModule } from './user/user.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      ignoreEnvFile: !IS_DEV_ENV
    }),
    PrismaModule,
    RbacModule,
    AuthModule,
    UserModule,
    RoleModule,
    HealthModule,
    MailModule,
    EmailConfirmationModule
  ]
})
export class AppModule {}
