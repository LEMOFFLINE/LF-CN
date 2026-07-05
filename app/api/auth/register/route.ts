import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminFromRequest, hashPassword, generateToken } from '@/lib/auth';
import { requireTrustedOrigin } from '@/lib/security';

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const invalidOrigin = requireTrustedOrigin(request);
  if (invalidOrigin) return invalidOrigin;

  try {
    const { name, password, role = 'admin' } = await request.json();
    const userCount = await prisma.user.count();

    if (userCount > 0 && !getAdminFromRequest(request)) {
      return NextResponse.json({ error: '未授权访问' }, { status: 401 });
    }

    if (
      typeof name !== 'string' ||
      name.length < 1 ||
      name.length > 64 ||
      typeof password !== 'string' ||
      password.length < 10 ||
      password.length > 128
    ) {
      return NextResponse.json(
        { error: '用户名不能为空，密码至少需要 10 位' },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findFirst({ where: { name } });
    if (existingUser) {
      return NextResponse.json({ error: '用户名已存在' }, { status: 409 });
    }

    const user = await prisma.user.create({
      data: {
        name,
        psw_hash: await hashPassword(password),
        role: role === 'user' ? 'user' : 'admin'
      }
    });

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

    if (userCount === 0) {
      response.cookies.set('auth_token', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
        path: '/',
        maxAge: 7 * 24 * 60 * 60
      });
    }
    return response;
  } catch (error) {
    console.error('注册失败:', error);
    return NextResponse.json({ error: '注册失败，请稍后重试' }, { status: 500 });
  }
}
