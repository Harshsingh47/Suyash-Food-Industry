import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { runSeed } from './seed-data';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    try {
      await this.$connect();

      if (process.env.AUTO_SEED !== 'false') {
        try {
          const [catCount, prodCount] = await Promise.all([
            this.category.count(),
            this.product.count(),
          ]);
          if (catCount === 0 && prodCount === 0) {
            this.logger.log('Empty database detected — running initial catalog seed...');
            await runSeed(this);
          }
        } catch (seedErr: any) {
          this.logger.warn(
            `Skipped auto-seed (tables may need prisma db push or mysql-schema.sql import): ${seedErr?.message || seedErr}`,
          );
        }
      }
    } catch (connErr: any) {
      this.logger.error(
        `Initial database connection failed (server will still boot and retry on requests): ${connErr?.message || connErr}`,
      );
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
