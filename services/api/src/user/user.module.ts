import { Global, Module } from '@nestjs/common'
import { AuthGuard } from '@/auth/guards/auth.guard'
import { UserController } from './user.controller'
import { UserService } from './user.service'

@Global()
@Module({
  controllers: [UserController],
  providers: [UserService, AuthGuard],
  exports: [UserService, AuthGuard],
})
export class UserModule {}
