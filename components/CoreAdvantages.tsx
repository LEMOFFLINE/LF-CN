const advantages = [
  {
    number: '01',
    title: '规模化生产',
    description: '年产能 70 万件套，200+ 台专业设备，为批量订单提供稳定产能保障。'
  },
  {
    number: '02',
    title: '全流程品控',
    description: '从面辅料入库、裁剪缝制到成衣检验，建立可追踪的质量控制节点。'
  },
  {
    number: '03',
    title: '行业化方案',
    description: '针对制造、能源、工程与服务行业，提供版型、功能与形象统一方案。'
  },
  {
    number: '04',
    title: '灵活定制服务',
    description: '支持刺绣、印花、配色、尺码及面料定制，满足不同规模企业需求。'
  }
];

export default function CoreAdvantages() {
  return (
    <section className="section-shell bg-[#0b2344] text-white">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <span className="section-label !text-sky-300">Our capability</span>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              不只是制作服装，
              <span className="block text-sky-300">更要确保稳定交付</span>
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-slate-300">
              将产品开发、供应链、生产与服务整合在同一套流程中，让企业职业装采购更简单、更可控。
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-2">
            {advantages.map(item => (
              <article key={item.number} className="bg-[#10315d] p-7 sm:p-8">
                <div className="text-sm font-black tracking-widest text-sky-300">{item.number}</div>
                <h3 className="mt-5 text-xl font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
