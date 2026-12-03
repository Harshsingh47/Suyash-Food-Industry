/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.storage.*.neon.tech',
      },
      {
        protocol: 'https',
        hostname: 'br-bitter-hill-bdnf100y.storage.c-8.us-east-2.aws.neon.tech',
      },
      {
        protocol: 'https',
        hostname: 'suyashfoodindustries.in',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.suyashfoodindustries.in' }],
        destination: 'https://suyashfoodindustries.in/:path*',
        permanent: true,
      },
      {
        source: '/cart',
        destination: '/enquiry',
        permanent: true,
      },
      {
        source: '/checkout',
        destination: '/enquiry',
        permanent: true,
      },
      {
        source: '/wishlist',
        destination: '/enquiry',
        permanent: true,
      },
      {
        source: '/products-grid-4-columns',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/product-grid-3-columns',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/product-grid-2-columns',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/product-grid-full-width',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/blog-grid',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog-grid-2-columns',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/our-blog',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
