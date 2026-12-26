import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { MYSQL_DDL_STATEMENTS } from './mysql-ddl';
import { runSeed } from './seed-data';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  public dbStatus: {
    connected: boolean;
    tablesReady: boolean;
    autoSeeded: boolean;
    note: string;
  } = {
    connected: false,
    tablesReady: false,
    autoSeeded: false,
    note: 'initializing',
  };

  private sanitizeMessage(msg: string): string {
    return msg
      .replace(/mysql:\/\/[^\s'"]+/gi, 'mysql://***')
      .replace(/postgresql:\/\/[^\s'"]+/gi, 'postgresql://***')
      .slice(0, 220);
  }

  private async ensureMysqlTablesExist() {
    const rows: Array<{ cnt: bigint | number }> = await this.$queryRawUnsafe(
      `SELECT COUNT(*) AS cnt FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = 'Product'`,
    );
    const exists = Number(rows?.[0]?.cnt || 0) > 0;
    if (exists) {
      this.dbStatus.tablesReady = true;
      return;
    }

    this.logger.log(`Product table missing — creating MySQL tables (${MYSQL_DDL_STATEMENTS.length} statements)...`);
    for (const stmt of MYSQL_DDL_STATEMENTS) {
      try {
        await this.$executeRawUnsafe(stmt);
      } catch (stmtErr: any) {
        const msg = String(stmtErr?.message || '').toLowerCase();
        if (!msg.includes('duplicate') && !msg.includes('already exists')) {
          throw stmtErr;
        }
      }
    }
    this.dbStatus.tablesReady = true;
    this.logger.log('MySQL schema tables created successfully.');
  }

  async onModuleInit() {
    try {
      await this.$connect();
      this.dbStatus.connected = true;

      await this.ensureMysqlTablesExist();

      if (process.env.AUTO_SEED !== 'false') {
        const [catCount, prodCount] = await Promise.all([
          this.category.count(),
          this.product.count(),
        ]);
        if (catCount === 0 && prodCount === 0) {
          this.logger.log('Empty database detected — running initial catalog seed...');
          await runSeed(this);
          this.dbStatus.autoSeeded = true;
        }
      }
      this.dbStatus.note = 'ready';
    } catch (err: any) {
      const safe = this.sanitizeMessage(String(err?.message || err));
      this.dbStatus.note = `init_error: ${safe}`;
      this.logger.error(`Database initialization warning (server remains running): ${safe}`);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
