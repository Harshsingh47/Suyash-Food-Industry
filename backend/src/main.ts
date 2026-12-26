import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

const ALLOWED_ORIGINS = new Set(
  [
    'https://suyashfoodindustries.in',
    'https://www.suyashfoodindustries.in',
    'https://suyashfoodindustryfrontend.vercel.app',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    process.env.FRONTEND_URL?.replace(/\/+$/, ''),
  ].filter(Boolean) as string[],
);

// Lightweight sliding-window rate limiter for public write endpoints
const rateBuckets = new Map<string, number[]>();
const RATE_LIMIT_PATHS: Array<{ prefix: string; max: number; windowMs: number }> = [
  { prefix: '/api/contact', max: 10, windowMs: 60_000 },
  { prefix: '/api/enquiries', max: 12, windowMs: 60_000 },
  { prefix: '/api/newsletter', max: 10, windowMs: 60_000 },
  { prefix: '/api/auth/login', max: 20, windowMs: 60_000 },
];

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const expressInstance = app.getHttpAdapter().getInstance();
  expressInstance.disable('x-powered-by');
  expressInstance.set('trust proxy', 1);

  // Security headers + lightweight public write rate limiter
  app.use((req: any, res: any, next: any) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

    if (req.method === 'POST') {
      const rule = RATE_LIMIT_PATHS.find((r) => req.path?.startsWith(r.prefix));
      if (rule) {
        const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
        const key = `${ip}:${rule.prefix}`;
        const now = Date.now();
        const recent = (rateBuckets.get(key) || []).filter((ts) => now - ts < rule.windowMs);
        if (recent.length >= rule.max) {
          return res.status(429).json({
            statusCode: 429,
            message: 'Too many requests. Please wait a minute and try again.',
          });
        }
        recent.push(now);
        rateBuckets.set(key, recent);
      }
    }

    // Add short public edge caching on non-authenticated GET catalog reads
    if (
      req.method === 'GET' &&
      !req.headers.authorization &&
      /^\/api\/(products|categories|brands|banners|offers|testimonials|settings\/public)/.test(
        req.path || '',
      )
    ) {
      res.setHeader('Cache-Control', 'public, max-age=30, s-maxage=60, stale-while-revalidate=300');
    }

    next();
  });

  // Strict origin allowlist CORS (return false cleanly without throwing HTTP 500)
  app.enableCors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/+$/, '');
      if (ALLOWED_ORIGINS.has(cleanOrigin) || cleanOrigin.endsWith('.hostingersite.com')) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Global prefix: /api (excluding root / for healthcheck)
  app.setGlobalPrefix('api', {
    exclude: ['/'],
  });

  // Server-side validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
    }),
  );

  const port = process.env.PORT || 5000;
  await app.listen(port);
  console.log(`🚀 Suyash Food Industries Backend API running on http://localhost:${port}/api`);
}

bootstrap();
