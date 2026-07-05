import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';

const crafts = [
  {
    name: '丝网印花',
    image: '/printing/screen-printing.png',
    summary: '色块表现稳定，适合标识、文字和颜色相对明确的图案。',
    suitable: '文化衫、活动服、批量图案',
    note: '需结合图案颜色、位置和面料表面判断'
  },
  {
    name: '数码直喷',
    image: '/printing/digital-printing.png',
    summary: '能够呈现渐变和丰富细节，更适合复杂画面与多色设计。',
    suitable: '棉质 T 恤、复杂图案、小批量需求',
    note: '成像效果会受到面料成分与底色影响'
  },
  {
    name: '热转印',
    image: '/printing/heat-transfer.png',
    summary: '图案边缘清晰，适合多色标识、号码及部分功能面料。',
    suitable: '运动服、速干面料、个性化标识',
    note: '需根据面料耐温性与使用频率选择材料'
  },
  {
    name: '电脑刺绣',
    image: '/printing/embroidery.png',
    summary: '利用绣线形成更立体的标识效果，质感稳重且耐久。',
    suitable: 'POLO 衫、夹克、工装胸标',
    note: '细小文字和复杂线条需要适当简化'
  }
];

const fabrics = [
  {
    name: '纯棉与高棉面料',
    image: '/fabrics/cotton-closeup.png',
    feature: '亲肤、吸湿，适合重视日常穿着体验的场景。',
    use: '文化衫、T 恤、轻量日常着装'
  },
  {
    name: '棉涤混纺',
    image: '/fabrics/blended-closeup.png',
    feature: '在舒适度、挺括度和日常打理之间取得平衡。',
    use: 'POLO 衫、工作服、团体制服'
  },
  {
    name: '珠地组织',
    image: '/fabrics/pique-closeup.png',
    feature: '表面纹理清晰，透气且更具商务休闲感。',
    use: '企业 POLO 衫、接待与办公岗位'
  },
  {
    name: '速干与弹力面料',
    image: '/fabrics/quickdry-closeup.png',
    feature: '便于排汗和活动，适合夏季或活动量较高的岗位。',
    use: '户外团队、运动活动、夏季工装'
  },
  {
    name: '卫衣与保暖面料',
    image: '/fabrics/fleece-closeup.png',
    feature: '具有一定厚度和保暖性，适合秋冬叠穿。',
    use: '卫衣、帽衫、秋冬团队服装'
  },
  {
    name: '功能类面料',
    image: '/fabrics/functional-closeup.png',
    feature: '可根据作业环境关注防静电、阻燃、防风或防泼水等指标。',
    use: '特定生产、运维及户外作业场景'
  }
];

const selectionSteps = [
  ['使用环境', '室内或户外、温湿度、是否接触特殊作业环境'],
  ['岗位动作', '久坐、频繁走动、抬臂弯腰或高强度操作'],
  ['穿着周期', '季节、每日穿着时长、洗涤频率与替换安排'],
  ['形象要求', '企业色、标识位置、版型风格与岗位辨识度']
];

export default function CraftsPage() {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <PageHero
        label="Craft & material"
        title="工艺与面料，要为实际穿着服务"
        description="同一种图案和款式，在不同面料、岗位和使用频率下会有不同选择。我们从应用场景出发，协助确认更合适的组合。"
        image="/printing/printing-hero.png"
      />

      <section className="border-b border-slate-200 bg-white">
        <div className="container-shell grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {selectionSteps.map(([title, text], index) => (
            <div key={title} className="bg-white px-6 py-7">
              <div className="text-xs font-black tracking-[0.18em] text-blue-600">0{index + 1}</div>
              <h2 className="mt-3 font-extrabold text-[#0b2344]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell">
          <div className="max-w-2xl">
            <span className="section-label">Logo application</span>
            <h2 className="section-title mt-4">常见标识工艺</h2>
            <p className="section-copy mt-4">
              工艺没有绝对优劣，需要结合图案复杂度、面料结构、穿着场景和订单规模综合判断。
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {crafts.map(craft => (
              <article key={craft.name} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <Image
                    src={craft.image}
                    alt={`${craft.name}工艺示意`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-black text-[#0b2344]">{craft.name}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{craft.summary}</p>
                  <dl className="mt-6 grid gap-4 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-bold text-[#0b2344]">常见应用</dt>
                      <dd className="mt-1 leading-6 text-slate-500">{craft.suitable}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#0b2344]">选择提示</dt>
                      <dd className="mt-1 leading-6 text-slate-500">{craft.note}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <span className="section-label">Fabric library</span>
              <h2 className="section-title mt-4">面料选择从岗位需求开始</h2>
            </div>
            <p className="section-copy">
              以下为常见面料方向。具体克重、成分、颜色与功能指标，需要在明确使用环境后进一步确认。
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {fabrics.map(fabric => (
              <article key={fabric.name} className="group overflow-hidden rounded-2xl bg-[#f4f7fb]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={fabric.image}
                    alt={`${fabric.name}面料纹理`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-extrabold text-[#0b2344]">{fabric.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{fabric.feature}</p>
                  <p className="mt-4 border-t border-slate-200 pt-4 text-xs font-bold leading-6 text-blue-700">
                    常见应用：{fabric.use}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b2344] py-16 text-white sm:py-20">
        <div className="container-shell flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-black">不知道该选哪种组合？</h2>
            <p className="mt-3 max-w-2xl leading-8 text-slate-300">
              提供岗位、季节、人数、预算和标识文件，我们可以协助梳理面料及工艺方向。
            </p>
          </div>
          <Link href="/quote" className="button-primary shrink-0">提交定制需求</Link>
        </div>
      </section>
    </div>
  );
}
