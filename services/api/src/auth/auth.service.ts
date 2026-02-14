import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { verify } from 'argon2'
import { Request, Response } from 'express'
import { PrismaService } from '@/prisma/prisma.service'
import { UserService } from '@/user/user.service'
import { LoginDto } from './dto/login.dto'
import { RegisterDto } from './dto/register.dto'

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly configService: ConfigService,
    private readonly db: PrismaService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.userService.findByEmail(dto.email)
    if (existing) {
      throw new ConflictException('User with this email already exists')
    }
    const isDev = this.configService.get<string>('NODE_ENV') !== 'production'
    await this.userService.create(dto.email, dto.password, dto.name, isDev)
    return {
      message: isDev
        ? 'User created and auto-verified (dev mode)'
        : 'User created. Please verify your email.',
    }
  }

  async login(req: Request, dto: LoginDto) {
    const user = await this.userService.findByEmail(dto.email)
    if (!user || !user.password) {
      throw new NotFoundException('User not found')
    }
    if (user.status === 'BLOCKED') {
      throw new UnauthorizedException('Account is blocked')
    }
    if (user.status === 'DELETED') {
      throw new NotFoundException('User not found')
    }
    const isValid = await verify(user.password, dto.password)
    if (!isValid) {
      throw new UnauthorizedException('Invalid password')
    }
    const isDev = this.configService.get<string>('NODE_ENV') !== 'production'
    if (!user.isVerified && !isDev) {
      throw new UnauthorizedException('Email not verified')
    }
    await this.db.user.update({
      where: { id: user.id },
      data: {
        lastLoginAt: new Date(),
        lastIp: this.extractIp(req),
        lastUa: req.headers['user-agent'],
      },
    })
    return this.saveSession(req, user)
  }

  async logout(req: Request, res: Response): Promise<void> {
    return new Promise((resolve, reject) => {
      req.session.destroy(err => {
        if (err) {
          return reject(new InternalServerErrorException('Failed to destroy session'))
        }
        res.clearCookie(this.configService.getOrThrow<string>('SESSION_NAME'))
        resolve()
      })
    })
  }

  async getMe(req: Request) {
    const userId = req.session?.userId
    if (!userId) {
      throw new UnauthorizedException('Not authenticated')
    }
    return this.userService.getUserWithPermissions(userId)
  }

  private async saveSession(req: Request, user: { id: string }) {
    return new Promise((resolve, reject) => {
      req.session.userId = user.id
      req.session.save(err => {
        if (err) {
          return reject(new InternalServerErrorException('Failed to save session'))
        }
        resolve({ user })
      })
    })
  }

  private extractIp(req: Request): string | undefined {
    const forwarded = req.headers['x-forwarded-for']
    if (typeof forwarded === 'string') return forwarded.split(',')[0]?.trim()
    return req.ip || req.socket.remoteAddress
  }
}
