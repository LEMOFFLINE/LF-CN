import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';

const cases = [
  {
    name: '国家能源集团',
    image: '/customers/cases/国家能源集团合照.png',
    industry: '能源行业',
    description: '围绕集团员工统一着装需求，提供兼顾企业识别度与日常穿着体验的服装服务。'
  },
  {
    name: '中国石化',
    image: '/customers/cases/中国石化化工车间工人防护服作业照.png',
    industry: '能源化工',
    description: '面向生产作业环境，重点考虑工装的耐穿性、活动便利性与岗位形象统一。'
  },
  {
    name: '国务院办公厅机关工会',
    image: '/customers/cases/国务院办公厅机关工会工作人员会议照.png',
    industry: '机关单位',
    description: '根据机关活动与工作人员着装场景，提供简洁、得体的团体服装服务。'
  },
  {
    name: '中国兵工物资集团',
    image: '/customers/cases/中国兵工物资集团员工工装照.png',
    industry: '集团企业',
    description: '围绕员工工装的统一性与实用性，配合完成款式、配色及团体着装需求。'
  },
  {
    name: '中铁五局集团',
    image: '/customers/cases/中铁五局集团员工工装照.png',
    industry: '工程建设',
    description: '针对工程企业多岗位使用场景，提供便于作业、耐穿且易于统一管理的工装。'
  },
  {
    name: '黑龙江飞鹤乳业',
    image: '/customers/cases/黑龙江飞鹤乳业工厂员工工作服合影.png',
    industry: '食品制造',
    description: '结合工厂员工日常工作场景，为团队提供整洁统一的工作服装服务。'
  },
  {
    name: '北京外企人力资源',
    image: '/customers/cases/北京外企人力资源前台接待职业装照.png',
    industry: '人力资源服务',
    description: '面向前台接待与办公岗位，注重职业感、亲和力以及整体形象的一致性。'
  },
  {
    name: '北控清洁能源',
    image: '/customers/cases/北控清洁能源技术人员工装作业照.png',
    industry: '清洁能源',
    description: '服务技术与作业人员着装需求，在实用功能和企业形象之间保持平衡。'
  },
  {
    name: '西马克技术（北京）',
    image: '/customers/cases/西马克技术北京工程师工作服车间照.png',
    industry: '工业技术',
    description: '结合工程师在办公与车间之间切换的场景，提供专业、利落的工作服装。'
  },
  {
    name: '领先未来科技集团',
    image: '/customers/cases/领先未来科技集团员工文化衫合影.png',
    industry: '科技服务',
    description: '围绕团队活动和企业文化展示需求，提供统一、易穿着的团体文化衫。'
  },
  {
    name: '国药集团北京华邈',
    image: '/customers/cases/国药集团北京华邈员工文化衫合影.png',
    industry: '医药健康',
    description: '根据团队活动与员工着装需要，提供体现组织形象的文化服装服务。'
  },
  {
    name: '山高热力集团',
    image: '/customers/cases/山高热力集团维修人员工装作业照.png',
    industry: '热力运维',
    description: '面向维修与现场作业人员，关注工装的耐用性、便捷性和岗位辨识度。'
  },
  {
    name: '北京鸿联九五信息产业',
    image: '/customers/cases/北京鸿联九五信息产业员工文化衫合影.png',
    industry: '信息服务',
    description: '服务团队统一着装与文化活动场景，让服装更自然地融入企业日常。'
  },
  {
    name: '泰盈科技集团',
    image: '/customers/cases/泰盈科技集团研发团队文化衫合影.png',
    industry: '科技研发',
    description: '结合研发团队日常与集体活动需求，提供舒适、简洁的团队文化衫。'
  },
  {
    name: '钛深科技（深圳）',
    image: '/customers/cases/钛深科技深圳员工POLO衫团队照.png',
    industry: '科技企业',
    description: '以商务休闲场景为主，为员工提供兼顾统一形象与日常舒适度的 POLO 衫。'
  }
];

const industries = ['能源化工', '工程建设', '制造生产', '机关单位', '科技企业', '现代服务'];

export default function CasesPage() {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <PageHero
        label="Customer cases"
        title="服务不同行业的企业着装需求"
        description="以下企业均为领峰服装实际服务客户。不同项目的岗位、场景和交付要求各不相同，我们据此提供相应的服装产品与配套服务。"
        image="/customers/hero.png"
        imageOpacity="opacity-30"
      />

      <section className="border-b border-slate-200 bg-white">
        <div className="container-shell flex flex-wrap items-center gap-x-8 gap-y-3 py-5 text-sm font-semibold text-slate-500">
          <span className="font-bold text-[#0b2344]">服务行业</span>
          {industries.map(industry => <span key={industry}>{industry}</span>)}
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell">
          <div className="mb-9 max-w-2xl">
            <span className="section-label">Selected clients</span>
            <h2 className="section-title mt-4">部分客户服务案例</h2>
            <p className="section-copy mt-4">
              案例说明聚焦典型着装场景，不涉及客户内部采购数据及具体项目细节。
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cases.map(item => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,35,65,0.06)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={`${item.name}企业服装服务案例`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs font-bold tracking-wide text-blue-600">{item.industry}</div>
                  <h3 className="mt-2 text-xl font-extrabold text-[#0b2344]">{item.name}</h3>
                  <p className="mt-3 min-h-20 text-sm leading-7 text-slate-500">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 sm:pb-28">
        <div className="container-shell">
          <div className="rounded-3xl bg-[#0b2344] p-8 text-center text-white sm:p-12">
            <h2 className="text-3xl font-black">需要结合岗位场景选择服装？</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-300">
              可以告诉我们行业、岗位、人数和使用环境，我们会协助梳理产品方向。
            </p>
            <Link href="/quote" className="button-primary mt-7">提交着装需求</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
