import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: '领峰服装｜企业职业装与工作服定制',
  description: '领峰服装拥有30年制造经验，为企业提供职业装、工作服、POLO衫及特种防护服定制服务。',
  keywords: '工作服定制,职业装,工装,POLO衫定制,T恤工作服,特种防护服',
  icons: { icon: '/logo.jpg', shortcut: '/logo.jpg', apple: '/logo.jpg' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
