import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { db } from './db';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  readonly db = db;

  async onModuleInit(): Promise<void> {
    // Prisma 8's PostgreSQL runtime opens connections lazily on first query.
  }

  async onModuleDestroy(): Promise<void> {
    await this.db.close();
  }
}
