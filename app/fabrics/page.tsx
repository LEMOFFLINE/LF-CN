import PageHero from '@/components/PageHero';

export default function FabricsPage() {
  const fabrics = [
    {
      name: '纯棉',
      description: '像云朵一样柔软透气，贴身穿最舒服',
      characteristics: [
        '吸汗透气，夏天穿不闷',
        '亲肤舒适，敏感肌友好',
        '天然环保，健康安全'
      ],
      suitableFor: 'T恤、工作服、内衣',
      seasons: '春夏秋',
      image: '/fabrics/cotton-closeup.png'
    },
    {
      name: '棉涤混纺',
      description: '结合棉的舒适和涤纶的耐穿，性价比之王',
      characteristics: [
        '耐久抗皱，洗完不用熨',
        '透气舒适，四季都能穿',
        '价格实惠，大批量首选'
      ],
      suitableFor: 'POLO衫、工作服、校服',
      seasons: '四季',
      image: '/fabrics/blended-closeup.png'
    },
    {
      name: '速干/冰丝',
      description: '像会呼吸一样快速排汗，运动后不黏身',
      characteristics: [
        '速干凉爽，出汗后不黏',
        '弹性好，运动无束缚',
        '夏季神器，透气降温'
      ],
      suitableFor: '运动T恤、夏季工装',
      seasons: '夏',
      image: '/fabrics/quickdry-closeup.png'
    },
    {
      name: '卫衣布',
      description: '像小被子一样厚实保暖，春秋必备',
      characteristics: [
        '厚实保暖，挡风效果好',
        '手感柔软，穿着舒服',
        '版型挺括，有型不垮'
      ],
      suitableFor: '卫衣、帽衫、春秋工装',
      seasons: '春秋冬',
      image: '/fabrics/fleece-closeup.png'
    },
    {
      name: '珠地棉',
      description: '独特网眼结构，透气不黏身，商务感强',
      characteristics: [
        '透气不黏身，久坐也舒服',
        '立体纹理，质感高级',
        '商务休闲，两相宜'
      ],
      suitableFor: 'POLO衫、商务制服',
      seasons: '春夏秋',
      image: '/fabrics/pique-closeup.png'
    },
    {
      name: '功能防护面料',
      description: '特殊防护功能，特殊工作环境的保护伞',
      characteristics: [
        '专业防护，防酸碱防静电',
        '防晒透气，户外作业必备',
        '防风防水，恶劣环境也不怕'
      ],
      suitableFor: '防晒衣、冲锋衣、特种工作服',
      seasons: '根据功能',
      image: '/fabrics/functional-closeup.png'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        label="Fabric selection"
        title="面料怎么选？"
        description="6大类面料，满足不同岗位、季节和穿着场景需求。"
        image="/fabrics/fabrics-hero.png"
      />

      {/* 面料介绍 */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fabrics.map((fabric, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* 图片区域 */}
              <div className="aspect-square bg-gray-100">
                <img
                  src={fabric.image}
                  alt={fabric.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 内容区域 */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {fabric.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {fabric.description}
                </p>

                {/* 特点 */}
                <div className="mb-4">
                  <div className="text-sm font-semibold text-gray-700 mb-2">
                    ✨ 特点
                  </div>
                  <ul className="space-y-1">
                    {fabric.characteristics.map((char, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-start">
                        <span className="mr-2">•</span>
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 适用场景 */}
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <div className="text-gray-700 font-semibold mb-1">适合</div>
                    <div className="text-gray-600">{fabric.suitableFor}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-700 font-semibold mb-1">季节</div>
                    <div className="text-gray-600">{fabric.seasons}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 选择指南 */}
      <div className="bg-gray-50 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            快速选择指南
          </h2>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">需求</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">推荐面料</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-600">夏天穿，要透气</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">纯棉 · 速干冰丝</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-600">春秋穿，要保暖</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">卫衣布</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-600">运动穿，要速干</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">速干冰丝</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-600">工装穿，要耐穿</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">棉涤混纺</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-600">商务穿，要质感</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">珠地棉</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-600">户外穿，要防护</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">功能防护面料</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-12 text-center">
        <p className="text-lg text-gray-600 mb-4">
          拿不准？可以免费索取面料小样
        </p>
        <a
          href="/quote"
          className="inline-block px-8 py-3 text-white font-medium rounded-md transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#00BFFF' }}
        >
          索取样品
        </a>
      </div>
    </div>
  );
}
