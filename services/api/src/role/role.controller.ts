import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger'
import { AuthGuard } from '@/auth/guards/auth.guard'
import { RequirePermissions } from '@/libs/rbac/decorators/require-permissions.decorator'
import { PermissionsGuard } from '@/libs/rbac/guards/permissions.guard'
import { PERMISSIONS } from '@/libs/rbac/constants/permissions.constant'
import { AssignRoleDto } from './dto/assign-role.dto'
import { CreateRoleDto } from './dto/create-role.dto'
import { UpdateRoleDto } from './dto/update-role.dto'
import { RoleService } from './role.service'

@ApiTags('roles')
@ApiCookieAuth()
@Controller('roles')
@UseGuards(AuthGuard, PermissionsGuard)
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Get()
  @RequirePermissions(PERMISSIONS.ROLES_READ)
  @ApiOperation({ summary: 'List all roles' })
  async findAll() { return this.roleService.findAll() }

  @Get('permissions')
  @RequirePermissions(PERMISSIONS.ROLES_READ)
  @ApiOperation({ summary: 'Get all available permissions' })
  async getPermissions() { return this.roleService.getAllPermissions() }

  @Get(':id')
  @RequirePermissions(PERMISSIONS.ROLES_READ)
  @ApiOperation({ summary: 'Get role by ID' })
  async findOne(@Param('id') id: string) { return this.roleService.findById(id) }

  @Post()
  @RequirePermissions(PERMISSIONS.ROLES_CREATE)
  @ApiOperation({ summary: 'Create new role' })
  async create(@Body() dto: CreateRoleDto) { return this.roleService.create(dto) }

  @Patch(':id')
  @RequirePermissions(PERMISSIONS.ROLES_UPDATE)
  @ApiOperation({ summary: 'Update role' })
  async update(@Param('id') id: string, @Body() dto: UpdateRoleDto) { return this.roleService.update(id, dto) }

  @Delete(':id')
  @RequirePermissions(PERMISSIONS.ROLES_DELETE)
  @ApiOperation({ summary: 'Delete role' })
  async remove(@Param('id') id: string) { return this.roleService.delete(id) }

  @Post('assign/:userId')
  @RequirePermissions(PERMISSIONS.ROLES_ASSIGN)
  @ApiOperation({ summary: 'Assign roles to user' })
  async assignRoles(@Param('userId') userId: string, @Body() dto: AssignRoleDto) {
    return this.roleService.assignRolesToUser(userId, dto.roleIds)
  }
}
