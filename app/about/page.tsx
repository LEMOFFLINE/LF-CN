import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';

const capabilities = [
  {
    number: '01',
    title: '产品开发',
    description: '围绕企业岗位和穿着场景，从现有产品体系中筛选并调整款式、颜色与细节。'
  },
  {
    number: '02',
    title: '面辅料与工艺',
    description: '根据舒适度、耐穿性、形象和功能需求，协助确定面料及标识工艺方向。'
  },
  {
    number: '03',
    title: '订单执行',
    description: '对尺码、标识、包装与交付信息进行确认，让批量执行有清晰依据。'
  },
  {
    number: '04',
    title: '持续服务',
    description: '保留已确认的产品信息，为后续补充、换季或岗位扩展提供沟通基础。'
  }
];

const principles = [
  ['先理解岗位', '服装最终要进入真实工作场景，功能与穿着体验优先于表面形式。'],
  ['把信息说清楚', '对款式、面料、工艺和执行边界进行确认，减少批量生产中的理解偏差。'],
  ['保持方案克制', '不为增加复杂度而增加定制项目，在预算内解决真正影响使用的问题。'],
  ['重视长期一致', '兼顾本次交付与后续加单，让企业着装更容易延续和管理。']
];

const industries = ['能源化工', '工程建设', '制造生产', '机关单位', '科技企业', '现代服务'];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <PageHero
        label="About Lingfeng"
        title="让企业着装更适合真实工作场景"
        description="北京领峰服装有限公司专注企业职业装、工作服及团体服装服务，围绕产品、工艺与交付，协助客户建立更清晰的着装方案。"
        image="/aboutus/hero.png"
      />

      <section className="section-shell bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden rounded-3xl">
            <Image
              src="/customers/cases/国家能源集团合照.png"
              alt="企业团队统一着装场景"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b35]/75 via-transparent to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-7 text-sm leading-7 text-slate-100">
              企业着装不是孤立的一件产品，而是岗位使用、团队形象和日常管理共同作用的结果。
            </p>
          </div>
          <div>
            <span className="section-label">What we do</span>
            <h2 className="section-title mt-4">从产品选择到批量执行</h2>
            <p className="section-copy mt-5">
              我们服务企业集中采购和团队着装需求。根据行业、岗位、季节、人员结构与预算，协助客户完成产品选择、定制细节确认及订单执行。
            </p>
            <p className="section-copy mt-4">
              面对不同项目，我们更关注哪些要求必须满足、哪些细节值得投入，以及如何让后续使用和补充更容易管理。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {industries.map(industry => (
                <span key={industry} className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">{industry}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell">
          <div className="max-w-2xl">
            <span className="section-label">Our capability</span>
            <h2 className="section-title mt-4">围绕企业服装项目的四项能力</h2>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(item => (
              <article key={item.number} className="bg-white p-7">
                <div className="text-xs font-black tracking-[0.18em] text-blue-600">{item.number}</div>
                <h3 className="mt-5 text-xl font-extrabold text-[#0b2344]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-[#0b2344] text-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <span className="section-label !text-sky-300">How we work</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">我们重视的，不只是做出来</h2>
            <p className="mt-5 leading-8 text-slate-300">
              企业服装需要在形象、实用、预算与交付之间找到平衡。以下原则贯穿我们的沟通与执行过程。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map(([title, description], index) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="text-xs font-black tracking-widest text-sky-300">0{index + 1}</div>
                <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="section-label">Real clients</span>
            <h2 className="section-title mt-4">服务经验来自真实项目积累</h2>
            <p className="section-copy mt-4 max-w-3xl">
              领峰服装曾为能源、工程、制造、机关、科技及现代服务等行业客户提供企业服装服务。案例页面展示部分实际服务企业。
            </p>
          </div>
          <Link href="/cases" className="button-secondary justify-self-start lg:justify-self-end">查看客户案例</Link>
        </div>
      </section>

      <section className="bg-[#f7f9fc] pb-20 sm:pb-28">
        <div className="container-shell">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#1677c8] to-[#0b2344] p-8 text-white sm:p-12 lg:flex lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-black">有企业着装需求？从实际情况开始聊</h2>
              <p className="mt-4 max-w-2xl leading-8 text-blue-100">
                告诉我们行业、岗位、人数和使用环境，我们会协助梳理合适的产品方向。
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3 lg:mt-0">
              <Link href="/quote" className="rounded-xl bg-white px-6 py-3 font-extrabold text-[#0b2344]">提交需求</Link>
              <Link href="/contact" className="rounded-xl border border-white/30 px-6 py-3 font-bold text-white">联系我们</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
