import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken, getTokenFromHeaders } from './auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 只保护管理员路由
  if (pathname.startsWith('/admin')) {
    // 获取 token
    const token = getTokenFromHeaders(request.headers);

    if (!token) {
      // 没有 token，重定向到登录页面
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }

    // 验证 token
    const payload = verifyToken(token);

    if (!payload) {
      // token 无效，重定向到登录页面
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }

    // 检查用户权限
    if (payload.role !== 'admin') {
      // 权限不足，重定向到主页
      const homeUrl = new URL('/', request.url);
      return NextResponse.redirect(homeUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
