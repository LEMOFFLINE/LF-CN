import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, generateToken } from '@/lib/auth';
import { requireTrustedOrigin } from '@/lib/security';

const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 8;

function recordFailedAttempt(key: string, now: number) {
  const previous = loginAttempts.get(key);
  loginAttempts.set(key, {
    count: previous && previous.resetAt > now ? previous.count + 1 : 1,
    resetAt: previous && previous.resetAt > now
      ? previous.resetAt
      : now + LOGIN_WINDOW_MS
  });
}

export async function POST(request: NextRequest) {
  const invalidOrigin = requireTrustedOrigin(request);
  if (invalidOrigin) return invalidOrigin;

  try {
    const { name, password } = await request.json();
    const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'local';
    const now = Date.now();
    const previous = loginAttempts.get(clientIp);

    if (previous && previous.resetAt > now && previous.count >= MAX_LOGIN_ATTEMPTS) {
      return NextResponse.json(
        { error: '登录尝试次数过多，请稍后再试' },
        { status: 429, headers: { 'Retry-After': '900' } }
      );
    }

    if (
      typeof name !== 'string' ||
      typeof password !== 'string' ||
      name.length < 1 ||
      name.length > 64 ||
      password.length < 1 ||
      password.length > 128
    ) {
      return NextResponse.json({ error: '用户名或密码格式不正确' }, { status: 400 });
    }

    const user = await prisma.user.findFirst({ where: { name } });
    if (!user || !(await verifyPassword(password, user.psw_hash))) {
      recordFailedAttempt(clientIp, now);
      return NextResponse.json({ error: '用户名或密码错误' }, { status: 401 });
    }

    loginAttempts.delete(clientIp);
    const token = generateToken({
      userId: user.id,
      name: user.name,
      role: user.role
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        role: user.role
      }
    });
    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 7 * 24 * 60 * 60
    });
    return response;
  } catch (error) {
    console.error('登录失败:', error);
    return NextResponse.json({ error: '登录失败，请稍后重试' }, { status: 500 });
  }
}
