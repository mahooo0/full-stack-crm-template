import { Injectable, NotFoundException } from '@nestjs/common'
import { hash } from 'argon2'
import { PrismaService } from '@/prisma/prisma.service'

@Injectable()
export class UserService {
  constructor(private readonly db: PrismaService) {}

  async findByEmail(email: string) {
    return this.db.user.findUnique({ where: { email } })
  }

  async findById(id: string) {
    return this.db.user.findUnique({ where: { id } })
  }

  async create(email: string, password: string | null, name?: string, isVerified = false) {
    return this.db.user.create({
      data: {
        email,
        password: password ? await hash(password) : null,
        name: name || email.split('@')[0],
        isVerified,
        method: password ? 'CREDENTIALS' : 'GOOGLE',
      },
    })
  }

  async findAll(params: { page: number; limit: number; search?: string }) {
    const { page, limit, search } = params
    const skip = (page - 1) * limit
    const where = search
      ? {
          OR: [
            { email: { contains: search, mode: 'insensitive' as const } },
            { name: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {}
    const [data, total] = await Promise.all([
      this.db.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true, email: true, name: true, avatar: true, status: true,
          isVerified: true, method: true, lastLoginAt: true, createdAt: true,
          userRoles: { select: { role: { select: { id: true, name: true } } } },
        },
      }),
      this.db.user.count({ where }),
    ])
    return {
      data: data.map(user => ({ ...user, roles: user.userRoles.map(ur => ur.role) })),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    }
  }

  async getUserWithPermissions(id: string) {
    const user = await this.db.user.findUnique({
      where: { id },
      include: { userRoles: { include: { role: true } } },
    })
    if (!user) throw new NotFoundException('User not found')
    const roles = user.userRoles.map(ur => ur.role)
    const permissions = [...new Set([...roles.flatMap(r => r.permissions), ...user.permissionsOverride])]
    const { password, userRoles, permissionsOverride, ...safeUser } = user
    return {
      ...safeUser,
      roles: roles.map(r => ({ id: r.id, name: r.name, description: r.description })),
      permissions,
    }
  }

  async update(id: string, data: { name?: string; email?: string; status?: string }) {
    return this.db.user.update({ where: { id }, data, select: { id: true, email: true, name: true, status: true, updatedAt: true } })
  }

  async delete(id: string) {
    return this.db.user.update({ where: { id }, data: { status: 'DELETED' } })
  }
}
