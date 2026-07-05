import Link from 'next/link';

const clients = [
  '国家能源集团',
  '中国石化',
  '中铁五局集团',
  '中国兵工物资集团',
  '国药集团北京华邈',
  '黑龙江飞鹤乳业',
  '北控清洁能源',
  '泰盈科技集团'
];

const servicePrinciples = [
  {
    title: '先明确使用场景',
    description: '先了解岗位环境、穿着频率和企业形象要求，再讨论具体产品。'
  },
  {
    title: '样式与实用性并重',
    description: '在颜色、版型和企业识别度之外，也关注员工真实穿着体验。'
  },
  {
    title: '配合企业采购流程',
    description: '根据客户需求推进选款、确认、生产和交付等环节。'
  }
];

export default function ClientTestimonials() {
  return (
    <section className="section-shell bg-white">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <span className="section-label">Customer service</span>
            <h2 className="section-title mt-4">真实客户，长期积累的服务经验</h2>
            <p className="section-copy mt-4">
              我们服务过能源、制造、工程、医药和科技等行业客户。由于不同项目需求各异，网站仅展示部分客户与典型着装场景。
            </p>
            <Link href="/cases" className="mt-6 inline-flex font-bold text-blue-700">
              查看客户案例 →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {servicePrinciples.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-slate-200 bg-[#f7f9fc] p-6">
                <div className="text-xs font-black tracking-widest text-blue-600">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#0b2344]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 border-y border-slate-100 py-7">
          <div className="text-center text-xs font-bold tracking-widest text-slate-400">
            部分服务客户
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 text-sm font-bold text-slate-500 sm:text-base">
            {clients.map(name => <span key={name}>{name}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
