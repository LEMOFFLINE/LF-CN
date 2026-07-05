import Image from 'next/image';
import Link from 'next/link';

const stories = [
  {
    eyebrow: '01 / MATERIAL',
    title: '从使用场景选择面料',
    description: '结合季节、岗位活动量与穿着频率，平衡舒适度、耐穿性和日常打理。',
    image: '/images/home/fabric-colors.webp',
    alt: '不同纹理与颜色的服装面料',
    className: 'lg:col-span-7 lg:row-span-2'
  },
  {
    eyebrow: '02 / FIT',
    title: '版型兼顾形象与活动空间',
    description: '根据岗位特点确认廓形与细节，让统一着装不影响实际工作。',
    image: '/LF-Profucts/2026-summer/98005/main/98005.jpeg',
    alt: '领峰短袖工装产品展示',
    className: 'lg:col-span-5'
  },
  {
    eyebrow: '03 / SYSTEM',
    title: '建立可延续的着装系列',
    description: '让不同岗位、季节与使用场景保持统一的企业视觉。',
    image: '/images/home/apparel-rack.webp',
    alt: '不同款式和颜色的成衣陈列',
    className: 'lg:col-span-5'
  }
];

export default function HomeVisualStory() {
  return (
    <section className="section-shell bg-[#f4f7fb]">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <span className="section-label">From material to apparel</span>
            <h2 className="section-title mt-4">一套企业服装，从合适开始</h2>
          </div>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <p className="section-copy max-w-2xl">
              不只选择一个款式，还要把面料、版型、颜色和岗位需求放在一起考虑，形成更适合长期使用的着装方案。
            </p>
            <Link href="/crafts" className="shrink-0 text-sm font-extrabold text-blue-700 transition hover:text-blue-900">
              了解工艺与面料 →
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
          {stories.map(story => (
            <article
              key={story.title}
              className={`group relative min-h-[310px] overflow-hidden rounded-3xl bg-[#0b2344] ${story.className}`}
            >
              <Image
                src={story.image}
                alt={story.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071b35]/95 via-[#071b35]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <div className="text-xs font-black tracking-[0.18em] text-sky-300">{story.eyebrow}</div>
                <h3 className="mt-3 text-2xl font-black">{story.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-7 text-slate-200">{story.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
