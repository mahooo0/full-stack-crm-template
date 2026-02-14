import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common'
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger'
import { Authorized } from '@/auth/decorators/authorized.decorator'
import { AuthGuard } from '@/auth/guards/auth.guard'
import { RequirePermissions } from '@/libs/rbac/decorators/require-permissions.decorator'
import { PermissionsGuard } from '@/libs/rbac/guards/permissions.guard'
import { PERMISSIONS } from '@/libs/rbac/constants/permissions.constant'
import { CreateUserDto } from './dto/create-user.dto'
import { UpdateUserDto } from './dto/update-user.dto'
import { UserService } from './user.service'

@ApiTags('users')
@ApiCookieAuth()
@Controller('users')
@UseGuards(AuthGuard, PermissionsGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @RequirePermissions(PERMISSIONS.USERS_READ)
  @ApiOperation({ summary: 'List all users' })
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
  ) {
    return this.userService.findAll({
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10,
      search,
    })
  }

  @Get('profile')
  @ApiOperation({ summary: 'Get own profile' })
  async getProfile(@Authorized('id') userId: string) {
    return this.userService.getUserWithPermissions(userId)
  }

  @Get(':id')
  @RequirePermissions(PERMISSIONS.USERS_READ)
  @ApiOperation({ summary: 'Get user by ID' })
  async findOne(@Param('id') id: string) {
    return this.userService.getUserWithPermissions(id)
  }

  @Post()
  @RequirePermissions(PERMISSIONS.USERS_CREATE)
  @ApiOperation({ summary: 'Create new user' })
  async createUser(@Body() dto: CreateUserDto) {
    return this.userService.create(dto.email, dto.password, dto.name, true)
  }

  @Patch(':id')
  @RequirePermissions(PERMISSIONS.USERS_UPDATE)
  @ApiOperation({ summary: 'Update user' })
  async update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.userService.update(id, dto)
  }

  @Delete(':id')
  @RequirePermissions(PERMISSIONS.USERS_DELETE)
  @ApiOperation({ summary: 'Delete user' })
  async remove(@Param('id') id: string) {
    return this.userService.delete(id)
  }
}
