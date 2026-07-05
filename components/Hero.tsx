'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const heroImages = ['/heropage1.jpg', '/heropage2.jpg', '/heropage3.jpg'];

const stats = [
  { value: '30年', label: '服装制造经验' },
  { value: '70万+', label: '年产能（件套）' },
  { value: '100+', label: '企事业客户' },
  { value: '200+', label: '专业生产设备' }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setCurrentIndex(index => (index + 1) % heroImages.length),
      6000
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-[#07182e] text-white lg:min-h-[760px]">
      {heroImages.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-55' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-[#06162c] via-[#07182e]/85 to-[#07182e]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07182e] via-transparent to-transparent" />

      <div className="container-shell relative flex min-h-[680px] items-center py-20 lg:min-h-[760px]">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            企业职业装与特种防护服一体化服务
          </div>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
            让专业着装成为
            <span className="block text-sky-300">企业形象的一部分</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            从面料选型、版型设计到规模化生产与交付，为制造、能源、工程、服务等行业提供稳定可靠的职业装定制方案。
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/quote" className="button-primary">
              获取免费定制方案
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/products" className="button-secondary">
              浏览产品系列
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 sm:grid-cols-4">
            {stats.map(item => (
              <div key={item.label} className="bg-[#07182e]/65 px-5 py-5 backdrop-blur-md">
                <div className="text-2xl font-black text-white sm:text-3xl">{item.value}</div>
                <div className="mt-1 text-xs text-slate-300 sm:text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`显示第 ${index + 1} 张背景图`}
            className={`h-1.5 rounded-full transition-all ${
              index === currentIndex ? 'w-9 bg-white' : 'w-4 bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
