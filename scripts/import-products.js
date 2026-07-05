const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// 20个产品数据
const products = [
  // T恤系列 TSH-001 到 TSH-007
  { productId: 'TSH-001', name: '经典纯棉T恤', description1: '优质纯棉面料，舒适透气', category: 'tshirt', series: '经典款', tier: 'economy', price: 35, moq: 50, year: 2023 },
  { productId: 'TSH-002', name: '精梳棉T恤', description1: '精梳棉面料，更柔软舒适', category: 'tshirt', series: '舒适款', tier: 'quality', price: 45, moq: 50, year: 2023 },
  { productId: 'TSH-003', name: '5A级抗菌T恤', description1: '抗菌防臭，适合高温环境', category: 'tshirt', series: '功能款', tier: 'quality', price: 55, moq: 50, year: 2024 },
  { productId: 'TSH-004', name: '冰感凉爽T恤', description1: '冰感面料，夏季凉爽', category: 'tshirt', series: '夏日款', tier: 'quality', price: 52, moq: 50, year: 2024 },
  { productId: 'TSH-005', name: '运动工作服T恤', description1: '适合运动型工作环境', category: 'tshirt', series: '运动款', tier: 'economy', price: 38, moq: 50, year: 2023 },
  { productId: 'TSH-006', name: '耐磨涤棉T恤', description1: '耐磨耐穿，经久耐用', category: 'tshirt', series: '耐用款', tier: 'economy', price: 40, moq: 50, year: 2023 },
  { productId: 'TSH-007', name: '冰感速干T恤', description1: '冰感速干面料，极致清爽', category: 'tshirt', series: '功能款', tier: 'quality', price: 58, moq: 50, year: 2024 },

  // POLO衫系列 POLO-001 到 POLO-004
  { productId: 'POLO-001', name: '商务旗舰POLO衫', description1: '高端商务POLO，尽显专业', category: 'polo', series: '旗舰款', tier: 'premium', price: 88, moq: 30, year: 2024 },
  { productId: 'POLO-002', name: '经典商务POLO衫', description1: '经典商务款式，百搭实用', category: 'polo', series: '商务款', tier: 'quality', price: 68, moq: 30, year: 2023 },
  { productId: 'POLO-003', name: '速干POLO衫', description1: '速干透气，适合户外工作', category: 'polo', series: '户外款', tier: 'quality', price: 65, moq: 30, year: 2024 },
  { productId: 'POLO-004', name: 'Sorona科技POLO衫', description1: 'Sorona纤维，环保弹性', category: 'polo', series: '科技款', tier: 'premium', price: 78, moq: 30, year: 2024 },

  // 帽衫系列 HOD-001 到 HOD-002
  { productId: 'HOD-001', name: '加绒保暖帽衫', description1: '内里加绒，冬季保暖', category: 'hoodie', series: '保暖款', tier: 'quality', price: 85, moq: 30, year: 2023 },
  { productId: 'HOD-002', name: '轻薄绒帽衫', description1: '轻薄绒面，春秋舒适', category: 'hoodie', series: '春秋款', tier: 'quality', price: 72, moq: 30, year: 2024 },

  // 卫衣系列 SWT-001
  { productId: 'SWT-001', name: '运动卫衣', description1: '舒适运动卫衣，适合日常穿着', category: 'hoodie', series: '运动款', tier: 'economy', price: 65, moq: 30, year: 2023 },

  // 外套系列 COAT-001 到 COAT-004
  { productId: 'COAT-001', name: '硬壳防护外套', description1: '防风防雨，硬核防护', category: 'outerwear', series: '防护款', tier: 'premium', price: 158, moq: 20, year: 2024 },
  { productId: 'COAT-002', name: '软壳冲锋衣', description1: '柔软舒适，透气防风', category: 'outerwear', series: '冲锋款', tier: 'quality', price: 128, moq: 20, year: 2024 },
  { productId: 'COAT-003', name: '防晒防紫外线外套', description1: 'UPF50+防晒，户外必备', category: 'outerwear', series: '防晒款', tier: 'quality', price: 98, moq: 20, year: 2024 },
  { productId: 'COAT-004', name: '防风保暖外套', description1: '防风保暖，适合春秋', category: 'outerwear', series: '保暖款', tier: 'quality', price: 118, moq: 20, year: 2023 },

  // 西装/套装系列 SUIT-001
  { productId: 'SUIT-001', name: '经典工作服套装', description1: '夹克+长裤套装，适合车间作业', category: 'workwear-set', series: '经典款', tier: 'quality', price: 128, moq: 20, year: 2023 },

  // 防晒服系列 UVP-001
  { productId: 'UVP-001', name: '专业防晒服', description1: 'UPF50+防晒，户外作业必备', category: 'protection', series: '防晒款', tier: 'premium', price: 95, moq: 30, year: 2024 },
];

async function main() {
  console.log('开始导入产品数据...\n');

  for (const product of products) {
    try {
      // 从 productId 提取类型前缀
      const typePrefix = product.productId.split('-')[0];

      // 创建产品和主图
      const result = await prisma.product.create({
        data: {
          productId: product.productId,
          name: product.name,
          description1: product.description1,
          price: product.price,
          year: product.year,
          category: product.category,
          series: product.series,
          tier: product.tier,
          moq: product.moq,
          inStock: true,
          images: {
            create: {
              type: 'main',
              url: `/products/${typePrefix}/${product.productId}/${product.productId}.png`,
              alt: `${product.name} 主图`,
              sortOrder: 0,
            }
          }
        }
      });

      console.log(`✓ ${product.productId} - ${product.name} (${product.year}年)`);
    } catch (error) {
      console.error(`✗ ${product.productId} 失败:`, error.message);
    }
  }

  console.log('\n导入完成！');
  const count = await prisma.product.count();
  const imageCount = await prisma.productImage.count();
  console.log(`产品总数: ${count}`);
  console.log(`图片总数: ${imageCount}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
