/**
 * 更新工装产品类别为 workwear
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// 工装产品列表
const workwearProductIds = [
  '1066', '6165', '6166', '6167', '68001', '68003', '68004', '68006',
  '68008', '68011', '68012', '68013', '68015', '68016', '68017', '68018',
  '98002', '98005'
];

async function updateWorkwearCategory() {
  console.log('🏭 更新工装产品类别\n');

  let updateCount = 0;
  const results = [];

  for (const productId of workwearProductIds) {
    const product = await prisma.product.findFirst({
      where: { productId },
      select: { productId: true, name: true, category: true, series: true }
    });

    if (!product) {
      console.log(`⚠️  ${productId}: 产品不存在`);
      continue;
    }

    console.log(`${productId}: ${product.category} → workwear`);

    await prisma.product.update({
      where: { productId },
      data: {
        category: 'workwear',
        series: '工程款'
      }
    });

    updateCount++;
    results.push({ productId, name: product.name, oldCategory: product.category });
  }

  console.log('\n' + '='.repeat(60));
  console.log(`✅ 更新完成: ${updateCount} 个产品`);

  console.log('\n📊 类别更新详情:');
  results.forEach(r => {
    console.log(`  ${r.productId}: ${r.oldCategory} → workwear`);
  });

  await prisma.$disconnect();
}

updateWorkwearCategory().catch(console.error);
