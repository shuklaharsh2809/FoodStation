import { Controller, Get } from '@nestjs/common';
import type { HealthResponse } from '@food/types';
import { PrismaService } from '../prisma/prisma.service';

@Controller({ path: 'health', version: '1' })
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async check(): Promise<HealthResponse & { database: 'ok' }> {
    await this.prisma.$queryRaw`SELECT 1`;

    return {
      status: 'ok',
      service: 'food-delivery-api',
      database: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
