import Link from 'next/link';

const categories = [
  { name: 'POLO衫', count: '109款', href: '/products?category=polo', mark: 'POLO' },
  { name: '工装系列', count: '18款', href: '/products?category=workwear', mark: 'WORK' },
  { name: 'T恤系列', count: '10款', href: '/products?category=tshirt', mark: 'TEE' },
  { name: '外套系列', count: '1款', href: '/products?category=outerwear', mark: 'COAT' }
];

export default function ProductCategories() {
  return (
    <section className="section-shell bg-white">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
        <div>
          <span className="section-label">Product system</span>
          <h2 className="section-title mt-4">覆盖企业多场景着装需求</h2>
          <p className="section-copy mt-5">从日常文化衫到生产工装，用统一的开发与交付标准服务不同岗位。</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((category, index) => (
            <Link key={category.name} href={category.href} className="group rounded-2xl border border-slate-200 bg-[#f7f9fc] p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50/60">
              <div className="text-xs font-black tracking-[0.18em] text-blue-600">
                {String(index + 1).padStart(2, '0')} / {category.mark}
              </div>
              <div className="mt-7 flex items-end justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-[#0b2344]">{category.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{category.count}产品可选</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-700 shadow-sm transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
