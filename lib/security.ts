import { NextRequest, NextResponse } from 'next/server';
import { getAdminFromRequest } from './auth';

export const PRODUCT_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
export const ALLOWED_CATEGORIES = new Set([
  'tshirt',
  'polo',
  'hoodie',
  'outerwear',
  'workwear',
  'workwear-set',
  'protection',
  'education'
]);

export function requireAdmin(request: NextRequest): NextResponse | null {
  if (!getAdminFromRequest(request)) {
    return NextResponse.json({ error: '未授权访问' }, { status: 401 });
  }
  return null;
}

function firstHeaderValue(value: string | null): string | null {
  return value?.split(',')[0]?.trim() || null;
}

function normalizeOrigin(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

function getConfiguredOrigins(request: NextRequest): Set<string> {
  const origins = new Set<string>();
  const add = (value: string | null | undefined) => {
    const normalized = normalizeOrigin(value);
    if (normalized) origins.add(normalized);
  };

  add(request.nextUrl.origin);

  const forwardedHost = firstHeaderValue(request.headers.get('x-forwarded-host'));
  const forwardedProto = firstHeaderValue(request.headers.get('x-forwarded-proto')) || 'https';
  if (forwardedHost) add(`${forwardedProto}://${forwardedHost}`);

  const host = firstHeaderValue(request.headers.get('host'));
  const protocol = request.nextUrl.protocol.replace(':', '') || 'https';
  if (host) add(`${protocol}://${host}`);

  add(process.env.SITE_URL);
  add(process.env.NEXT_PUBLIC_SITE_URL);
  process.env.ALLOWED_ORIGINS
    ?.split(',')
    .map(origin => origin.trim())
    .filter(Boolean)
    .forEach(add);

  return origins;
}

export function requireTrustedOrigin(request: NextRequest): NextResponse | null {
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method.toUpperCase())) {
    return null;
  }

  const origin = normalizeOrigin(request.headers.get('origin'));
  const refererOrigin = normalizeOrigin(request.headers.get('referer'));
  const requestOrigin = origin || refererOrigin;

  if (!requestOrigin) {
    return process.env.NODE_ENV === 'production'
      ? NextResponse.json({ error: '请求来源无效' }, { status: 403 })
      : null;
  }

  if (!getConfiguredOrigins(request).has(requestOrigin)) {
    return NextResponse.json({ error: '请求来源无效' }, { status: 403 });
  }

  return null;
}

export function isSafeProductId(value: unknown): value is string {
  return typeof value === 'string' && PRODUCT_ID_PATTERN.test(value);
}

export function sanitizeFileStem(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;

  const sanitized = value
    .normalize('NFKC')
    .trim()
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, '-')
    .replace(/^\.+|\.+$/g, '')
    .slice(0, 60);

  return sanitized || fallback;
}
