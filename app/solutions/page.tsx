import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';

const solutions = [
  {
    number: '01',
    title: '企业文化与活动着装',
    description: '围绕企业色、活动主题和团队氛围，配置 T 恤、POLO 衫、卫衣等易于统一穿着的产品。',
    image: '/customers/cases/领先未来科技集团员工文化衫合影.png',
    tags: ['文化衫', 'POLO 衫', '团队活动']
  },
  {
    number: '02',
    title: '生产与工程岗位工装',
    description: '结合岗位动作、作业环境和管理需要，关注耐穿性、活动空间、口袋结构及岗位识别。',
    image: '/customers/cases/中铁五局集团员工工装照.png',
    tags: ['工程工装', '生产岗位', '统一管理']
  },
  {
    number: '03',
    title: '办公与接待形象',
    description: '在专业感、亲和力和日常舒适度之间寻找平衡，适用于前台、行政及客户服务岗位。',
    image: '/customers/cases/北京外企人力资源前台接待职业装照.png',
    tags: ['接待岗位', '商务休闲', '形象统一']
  },
  {
    number: '04',
    title: '户外与运维场景',
    description: '根据季节、户外暴露和实际作业要求，评估防风、防泼水、可视性或其他功能方向。',
    image: '/customers/cases/山高热力集团维修人员工装作业照.png',
    tags: ['户外作业', '运维岗位', '功能需求']
  }
];

const workflow = [
  ['需求梳理', '确认行业、岗位、人数、预算、穿着季节与计划交期。'],
  ['产品建议', '结合现有产品与定制空间，确定款式、面料和配色方向。'],
  ['细节确认', '核对尺码、标识文件、工艺位置、包装及交付信息。'],
  ['样品与标准', '按项目需要确认样品或关键细节，并形成批量执行标准。'],
  ['生产与检查', '依据确认内容推进生产，并在关键节点进行质量检查。'],
  ['交付与补充', '完成数量及包装核对，后续加单根据面辅料与生产情况确认。']
];

const projectInfo = [
  '企业所属行业与主要岗位',
  '预计人数及男女款比例',
  '使用季节和穿着频率',
  '预算范围与期望交期',
  '企业标识及颜色规范',
  '现有服装需要改善的问题'
];

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <PageHero
        label="Industry solutions"
        title="从岗位场景出发，规划企业着装"
        description="一套合适的企业服装，需要同时考虑人员构成、工作动作、使用环境和企业形象，而不只是选择一个现成款式。"
        image="/solution/hero.png"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/quote" className="button-primary">获取方案建议</Link>
          <Link href="/cases" className="rounded-xl border border-white/25 px-6 py-3 font-bold text-white transition hover:bg-white/10">
            查看客户案例
          </Link>
        </div>
      </PageHero>

      <section className="section-shell">
        <div className="container-shell">
          <div className="max-w-3xl">
            <span className="section-label">Application scenarios</span>
            <h2 className="section-title mt-4">针对不同岗位，关注不同问题</h2>
            <p className="section-copy mt-4">
              以下是常见服务方向。实际项目会根据企业内部岗位划分、穿着环境和管理方式进一步调整。
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {solutions.map(solution => (
              <article key={solution.number} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={`${solution.title}应用场景`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071b35]/75 via-transparent to-transparent" />
                  <span className="absolute left-6 top-6 rounded-full bg-white/90 px-3 py-1 text-xs font-black tracking-widest text-blue-700">
                    {solution.number}
                  </span>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-black text-[#0b2344]">{solution.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{solution.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {solution.tags.map(tag => (
                      <span key={tag} className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <span className="section-label">Project workflow</span>
            <h2 className="section-title mt-4">从需求到交付的协作流程</h2>
            <p className="section-copy mt-5">
              具体周期和执行方式会随产品、数量、面辅料及工艺而变化，在项目确认时形成对应计划。
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl bg-slate-200 sm:grid-cols-2">
            {workflow.map(([title, description], index) => (
              <article key={title} className="bg-[#f7f9fc] p-7">
                <div className="text-xs font-black tracking-[0.18em] text-blue-600">{String(index + 1).padStart(2, '0')}</div>
                <h3 className="mt-4 text-xl font-extrabold text-[#0b2344]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-[#0b2344] text-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <span className="section-label !text-sky-300">Before consultation</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">提前准备这些信息，沟通会更高效</h2>
            <p className="mt-5 max-w-xl leading-8 text-slate-300">
              信息不完整也没有关系，可以先说明当前已知情况，我们再一起梳理。
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {projectInfo.map((item, index) => (
              <div key={item} className="flex gap-4 rounded-2xl bg-white/7 p-5">
                <span className="font-black text-sky-300">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-sm font-semibold leading-6 text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-shell text-center">
          <h2 className="text-3xl font-black text-[#0b2344]">把需求告诉我们，从产品方向开始梳理</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
            我们会根据岗位和使用场景，协助确认款式、面料、工艺及后续执行重点。
          </p>
          <Link href="/quote" className="button-primary mt-7">提交着装需求</Link>
        </div>
      </section>
    </div>
  );
}
