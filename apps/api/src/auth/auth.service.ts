import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService, type JwtSignOptions } from '@nestjs/jwt';
import { compare, hash } from 'bcrypt';
import { parseServerEnv } from '@food/config/env';
import type { UserRole } from '@food/types';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

export interface AuthUser {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  role: UserRole;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  private readonly env = parseServerEnv(process.env);

  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [
          { phone: dto.phone },
          ...(dto.email ? [{ email: dto.email }] : []),
        ],
      },
    });

    if (existingUser) {
      throw new ConflictException('A user with this phone or email already exists');
    }

    const passwordHash = await hash(dto.password, 12);
    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        phone: dto.phone,
        email: dto.email,
        passwordHash,
        role: dto.role,
      },
    });

    return this.buildAuthResponse({
      id: user.id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      role: user.role as UserRole,
    });
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.prisma.user.findUnique({ where: { phone: dto.phone } });

    if (!user || !user.isActive || !user.passwordHash || !dto.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await compare(dto.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.buildAuthResponse({
      id: user.id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      role: user.role as UserRole,
    });
  }

  private async buildAuthResponse(user: AuthUser): Promise<AuthResponse> {
    const tokens = await this.issueTokens(user.id, user.role);

    return {
      user,
      ...tokens,
    };
  }

  async issueTokens(userId: string, role: UserRole) {
    const payload = { sub: userId, role };

    return {
      accessToken: await this.jwt.signAsync(payload, {
        secret: this.env.JWT_ACCESS_SECRET,
        expiresIn: this.env.JWT_ACCESS_EXPIRES_IN as JwtSignOptions['expiresIn'],
      }),
      refreshToken: await this.jwt.signAsync(payload, {
        secret: this.env.JWT_REFRESH_SECRET,
        expiresIn: this.env.JWT_REFRESH_EXPIRES_IN as JwtSignOptions['expiresIn'],
      }),
    };
  }
}
