'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navigation = [
  { name: '首页', href: '/' },
  { name: '产品中心', href: '/products' },
  { name: '工艺与面料', href: '/crafts' },
  { name: '解决方案', href: '/solutions' },
  { name: '客户案例', href: '/cases' },
  { name: '关于我们', href: '/about' },
  { name: '联系我们', href: '/contact' }
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const active = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="领峰服装首页">
          <Image
            src="/logo.jpg"
            alt="领峰服装"
            width={48}
            height={48}
            className="h-11 w-11 rounded-xl object-cover ring-1 ring-slate-200"
            priority
          />
          <div className="min-w-0">
            <div className="truncate text-lg font-extrabold tracking-tight text-[#07182e]">
              领峰服装
            </div>
            <div className="hidden text-[10px] font-medium tracking-[0.14em] text-slate-500 sm:block">
              PROFESSIONAL WORKWEAR
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navigation.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                active(item.href)
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/quote"
            className="hidden rounded-xl bg-[#1677c8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-[#10315d] sm:inline-flex"
          >
            获取定制方案
          </Link>
          <button
            type="button"
            aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(open => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
          >
            <span className="sr-only">菜单</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="container-shell grid gap-1 py-4" aria-label="移动端导航">
            {navigation.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-4 py-3 text-base font-semibold ${
                  active(item.href) ? 'bg-blue-50 text-blue-700' : 'text-slate-700'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/quote" className="button-primary mt-2">
              获取定制方案
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
