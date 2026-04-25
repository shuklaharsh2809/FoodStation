import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { hash } from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from './auth.service';
import type { RegisterDto } from './dto/register.dto';

function setTestEnv() {
  process.env.DATABASE_URL = 'postgresql://food:food@localhost:5432/food_delivery?schema=public';
  process.env.REDIS_URL = 'redis://localhost:6379';
  process.env.JWT_ACCESS_SECRET = 'test-access-secret-value';
  process.env.JWT_REFRESH_SECRET = 'test-refresh-secret-value';
}

function createService() {
  const jwt = {
    signAsync: jest.fn(async (_payload, options) =>
      options.secret === process.env.JWT_ACCESS_SECRET ? 'access-token' : 'refresh-token',
    ),
  } as unknown as JwtService;

  const prisma = {
    user: {
      findFirst: jest.fn(),
      create: jest.fn(),
      findUnique: jest.fn(),
    },
  } as unknown as PrismaService;

  return {
    service: new AuthService(jwt, prisma),
    jwt,
    prisma,
  };
}

describe('AuthService', () => {
  beforeEach(() => {
    setTestEnv();
  });

  it('registers a user and returns auth tokens', async () => {
    const { service, prisma } = createService();
    const dto: RegisterDto = {
      name: 'Harsh',
      phone: '+919999999999',
      email: 'harsh@example.com',
      password: 'secret123',
      role: 'CUSTOMER',
    };

    jest.mocked(prisma.user.findFirst).mockResolvedValue(null);
    jest.mocked(prisma.user.create).mockResolvedValue({
      id: 'user_1',
      name: dto.name,
      phone: dto.phone,
      email: 'harsh@example.com',
      passwordHash: 'hashed-password',
      role: dto.role,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const result = await service.register(dto);
    const [createInput] = jest.mocked(prisma.user.create).mock.calls[0] ?? [];

    if (!createInput) {
      throw new Error('Expected user.create to be called');
    }

    expect(createInput.data.passwordHash).not.toBe(dto.password);
    expect(createInput.data.role).toBe('CUSTOMER');
    expect(result).toEqual({
      user: {
        id: 'user_1',
        name: dto.name,
        phone: dto.phone,
        email: dto.email,
        role: dto.role,
      },
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
    });
  });

  it('rejects duplicate users during registration', async () => {
    const { service, prisma } = createService();

    jest.mocked(prisma.user.findFirst).mockResolvedValue({
      id: 'existing_user',
      name: 'Existing',
      phone: '+919999999999',
      email: null,
      passwordHash: 'hash',
      role: 'CUSTOMER',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await expect(
      service.register({
        name: 'Harsh',
        phone: '+919999999999',
        password: 'secret123',
        role: 'CUSTOMER',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('rejects login when the password is invalid', async () => {
    const { service, prisma } = createService();

    jest.mocked(prisma.user.findUnique).mockResolvedValue({
      id: 'user_1',
      name: 'Harsh',
      phone: '+919999999999',
      email: null,
      passwordHash: await hash('correct-password', 4),
      role: 'CUSTOMER',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await expect(
      service.login({
        phone: '+919999999999',
        password: 'wrong-password',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
