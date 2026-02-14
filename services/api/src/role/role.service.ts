import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import { ALL_PERMISSIONS } from '@/libs/rbac/constants/permissions.constant'
import { PrismaService } from '@/prisma/prisma.service'
import { CreateRoleDto } from './dto/create-role.dto'
import { UpdateRoleDto } from './dto/update-role.dto'

@Injectable()
export class RoleService {
  constructor(private readonly db: PrismaService) {}

  async findAll() {
    return this.db.role.findMany({ orderBy: { createdAt: 'asc' }, include: { _count: { select: { userRoles: true } } } })
  }

  async findById(id: string) {
    const role = await this.db.role.findUnique({
      where: { id },
      include: { userRoles: { include: { user: { select: { id: true, email: true, name: true } } } } },
    })
    if (!role) throw new NotFoundException('Role not found')
    return role
  }

  async create(dto: CreateRoleDto) {
    this.validatePermissions(dto.permissions)
    return this.db.role.create({ data: dto })
  }

  async update(id: string, dto: UpdateRoleDto) {
    const role = await this.db.role.findUnique({ where: { id } })
    if (!role) throw new NotFoundException('Role not found')
    if (role.isSystem) throw new BadRequestException('Cannot modify system roles')
    if (dto.permissions) this.validatePermissions(dto.permissions)
    return this.db.role.update({ where: { id }, data: dto })
  }

  async delete(id: string) {
    const role = await this.db.role.findUnique({ where: { id } })
    if (!role) throw new NotFoundException('Role not found')
    if (role.isSystem) throw new BadRequestException('Cannot delete system roles')
    return this.db.role.delete({ where: { id } })
  }

  async assignRolesToUser(userId: string, roleIds: string[]) {
    await this.db.userRole.deleteMany({ where: { userId } })
    await this.db.userRole.createMany({ data: roleIds.map(roleId => ({ userId, roleId })) })
    return { message: 'Roles assigned successfully' }
  }

  getAllPermissions() {
    const grouped: Record<string, string[]> = {}
    for (const perm of ALL_PERMISSIONS) {
      const [mod] = perm.split(':')
      if (!grouped[mod!]) grouped[mod!] = []
      grouped[mod!]!.push(perm)
    }
    return grouped
  }

  private validatePermissions(permissions: string[]) {
    const invalid = permissions.filter(p => !ALL_PERMISSIONS.includes(p))
    if (invalid.length > 0) throw new BadRequestException(`Invalid permissions: ${invalid.join(', ')}`)
  }
}
