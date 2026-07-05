import Link from 'next/link';

export default function HomeCta() {
  return (
    <section className="bg-white pb-20 pt-4 sm:pb-28">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1677c8] to-[#0b2344] px-6 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:px-16 lg:py-16">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[48px] border-white/5" />
          <div className="relative max-w-2xl">
            <span className="text-sm font-bold tracking-widest text-sky-200">START YOUR PROJECT</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              告诉我们岗位、数量和预算
              <span className="block">获得更合适的定制建议</span>
            </h2>
            <p className="mt-4 leading-8 text-blue-100">专业顾问将根据使用场景，为您推荐面料、版型、工艺与交付方案。</p>
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <Link href="/quote" className="rounded-xl bg-white px-7 py-4 text-center font-extrabold text-[#0b2344] transition hover:-translate-y-0.5">立即获取方案</Link>
            <Link href="/contact" className="rounded-xl border border-white/30 px-7 py-4 text-center font-bold text-white transition hover:bg-white/10">联系专业顾问</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
