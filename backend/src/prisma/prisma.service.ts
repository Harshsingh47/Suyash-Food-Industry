import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { existsSync, readFileSync } from 'fs';
import * as path from 'path';
import { runSeed } from './seed-data';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  private resolveSchemaSqlPath(): string | null {
    const candidates = [
      path.join(process.cwd(), 'prisma', 'mysql-schema.sql'),
      path.join(process.cwd(), 'backend', 'prisma', 'mysql-schema.sql'),
      path.join(__dirname, '..', '..', '..', 'prisma', 'mysql-schema.sql'),
      path.join(__dirname, '..', '..', 'prisma', 'mysql-schema.sql'),
    ];
    return candidates.find((p) => existsSync(p)) || null;
  }

  private async ensureMysqlTablesExist() {
    const rows: Array<{ cnt: bigint | number }> = await this.$queryRawUnsafe(
      `SELECT COUNT(*) AS cnt FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = 'Product'`,
    );
    const exists = Number(rows?.[0]?.cnt || 0) > 0;
    if (exists) return;

    const sqlPath = this.resolveSchemaSqlPath();
    if (!sqlPath) {
      this.logger.warn('mysql-schema.sql not found; run `npx prisma db push` manually.');
      return;
    }

    this.logger.log(`Product table missing — creating MySQL tables from ${sqlPath}...`);
    const rawSql = readFileSync(sqlPath, 'utf8');
    const statements = rawSql
      .split(';')
      .map((chunk) =>
        chunk
          .split(/\r?\n/)
          .filter((line) => !line.trim().startsWith('--'))
          .join('\n')
          .trim(),
      )
      .filter(Boolean);

    for (const stmt of statements) {
      const safeStmt = stmt.replace(/^CREATE TABLE `/i, 'CREATE TABLE IF NOT EXISTS `');
      try {
        await this.$executeRawUnsafe(safeStmt);
      } catch (stmtErr: any) {
        // Ignore duplicate constraint/index errors if partially initialized
        const msg = String(stmtErr?.message || '');
        if (!msg.includes('Duplicate') && !msg.includes('already exists')) {
          throw stmtErr;
        }
      }
    }
    this.logger.log('MySQL schema tables created successfully.');
  }

  async onModuleInit() {
    try {
      await this.$connect();
      await this.ensureMysqlTablesExist();

      if (process.env.AUTO_SEED !== 'false') {
        const [catCount, prodCount] = await Promise.all([
          this.category.count(),
          this.product.count(),
        ]);
        if (catCount === 0 && prodCount === 0) {
          this.logger.log('Empty database detected — running initial catalog seed...');
          await runSeed(this);
        }
      }
    } catch (err: any) {
      this.logger.error(
        `Database initialization warning (server remains running): ${err?.message || err}`,
      );
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
