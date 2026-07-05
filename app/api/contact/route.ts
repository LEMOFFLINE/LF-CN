import { NextRequest, NextResponse } from 'next/server';
import { requireTrustedOrigin } from '@/lib/security';

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';
const TO_EMAIL = process.env.CONTACT_EMAIL || 'your-email@example.com';
const contactAttempts = new Map<string, { count: number; resetAt: number }>();

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character] || character);
}

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export async function POST(request: NextRequest) {
  const invalidOrigin = requireTrustedOrigin(request);
  if (invalidOrigin) return invalidOrigin;

  try {
    const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'local';
    const now = Date.now();
    const previous = contactAttempts.get(clientIp);
    if (previous && previous.resetAt > now && previous.count >= 5) {
      return NextResponse.json(
        { error: '提交过于频繁，请稍后再试' },
        { status: 429, headers: { 'Retry-After': '3600' } }
      );
    }

    const raw = await request.json() as Partial<ContactFormData>;
    const body: ContactFormData = {
      name: cleanText(raw.name, 80),
      email: cleanText(raw.email, 160),
      phone: cleanText(raw.phone, 40),
      company: cleanText(raw.company, 120),
      message: cleanText(raw.message, 3000)
    };

    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json({ error: '请填写所有必填字段' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json({ error: '邮箱格式不正确' }, { status: 400 });
    }

    contactAttempts.set(clientIp, {
      count: previous && previous.resetAt > now ? previous.count + 1 : 1,
      resetAt: previous && previous.resetAt > now
        ? previous.resetAt
        : now + 60 * 60 * 1000
    });

    if (!BREVO_API_KEY) {
      if (process.env.NODE_ENV === 'development') {
        return NextResponse.json({
          success: true,
          message: '开发模式：邮件未实际发送'
        });
      }
      return NextResponse.json({ error: '邮件服务未配置' }, { status: 503 });
    }

    const safe = {
      name: escapeHtml(body.name),
      email: escapeHtml(body.email),
      phone: escapeHtml(body.phone),
      company: escapeHtml(body.company || ''),
      message: escapeHtml(body.message).replace(/\n/g, '<br>')
    };
    const emailData = {
      sender: {
        name: '领峰服装官网',
        email: 'noreply@lingfeng-apparel.com'
      },
      to: [{ email: TO_EMAIL, name: '领峰服装' }],
      subject: `官网咨询 - ${body.name.replace(/[\r\n]/g, ' ')}`,
      htmlContent: `
        <h2>新的客户咨询</h2>
        <p><strong>姓名：</strong>${safe.name}</p>
        <p><strong>手机：</strong>${safe.phone}</p>
        <p><strong>邮箱：</strong>${safe.email}</p>
        ${safe.company ? `<p><strong>公司：</strong>${safe.company}</p>` : ''}
        <p><strong>留言：</strong><br>${safe.message}</p>
      `,
      textContent: [
        `姓名：${body.name}`,
        `手机：${body.phone}`,
        `邮箱：${body.email}`,
        body.company ? `公司：${body.company}` : '',
        `留言：${body.message}`
      ].filter(Boolean).join('\n')
    };

    const response = await fetch(BREVO_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': BREVO_API_KEY
      },
      body: JSON.stringify(emailData)
    });
    if (!response.ok) {
      console.error('Brevo API error:', response.status);
      return NextResponse.json({ error: '邮件发送失败，请稍后重试' }, { status: 502 });
    }

    return NextResponse.json({
      success: true,
      message: '留言发送成功，我们会尽快与您联系'
    });
  } catch (error) {
    console.error('联系表单错误:', error);
    return NextResponse.json({ error: '服务器错误，请稍后重试' }, { status: 500 });
  }
}
