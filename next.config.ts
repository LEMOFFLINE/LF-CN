import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Content-Security-Policy',
    value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
  }
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  async redirects() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [
      {
        source: '/debug-images',
        destination: '/',
        permanent: false
      },
      {
        source: '/brand-colors',
        destination: '/',
        permanent: false
      },
      {
        source: '/color-demo',
        destination: '/',
        permanent: false
      },
      {
        source: '/color-comparison',
        destination: '/',
        permanent: false
      }
    ];
  }
};

export default nextConfig;
