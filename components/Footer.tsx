import Image from 'next/image';
import Link from 'next/link';

const productLinks = [
  { name: 'POLO衫', href: '/products?category=polo' },
  { name: '工装系列', href: '/products?category=workwear' },
  { name: 'T恤系列', href: '/products?category=tshirt' },
  { name: '外套系列', href: '/products?category=outerwear' }
];

const companyLinks = [
  { name: '关于我们', href: '/about' },
  { name: '解决方案', href: '/solutions' },
  { name: '客户案例', href: '/cases' },
  { name: '工艺展示', href: '/crafts' }
];

export default function Footer() {
  return (
    <footer className="bg-[#06162c] text-slate-300">
      <div className="container-shell py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <Image src="/logo.jpg" alt="领峰服装" width={44} height={44} className="rounded-xl" />
              <div><div className="text-xl font-black text-white">领峰服装</div><div className="text-[10px] tracking-[0.16em] text-slate-500">PROFESSIONAL WORKWEAR</div></div>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-400">专注企业职业装、工作服及特种防护服，为客户提供从产品开发到批量交付的一体化服务。</p>
          </div>
          <div>
            <h3 className="font-extrabold text-white">产品系列</h3>
            <ul className="mt-5 space-y-3 text-sm">{productLinks.map(link => <li key={link.href}><Link className="transition hover:text-sky-300" href={link.href}>{link.name}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="font-extrabold text-white">了解领峰</h3>
            <ul className="mt-5 space-y-3 text-sm">{companyLinks.map(link => <li key={link.href}><Link className="transition hover:text-sky-300" href={link.href}>{link.name}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="font-extrabold text-white">获取服务</h3>
            <div className="mt-5 space-y-3 text-sm leading-7 text-slate-400">
              <p>产品选型与企业定制需求，可通过在线表单或微信与我们联系。</p>
              <p>提交需求时请尽量说明人数、岗位、预算和期望交期。</p>
            </div>
            <Link href="/contact" className="mt-5 inline-flex font-bold text-sky-300 hover:text-white">进入联系页面 →</Link>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} 北京领峰服装有限公司</p>
          <p>企业职业装 · 工作服定制 · 特种防护服</p>
        </div>
      </div>
    </footer>
  );
}
