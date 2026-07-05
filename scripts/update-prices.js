/**
 * 更新所有产品的价格
 * 使用随机数生成器生成，范围 [30, 80]
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

function getRandomPrice(min, max) {
  // 生成[min, max]范围内的随机整数
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function updateAllProductPrices() {
  console.log('💰 更新所有产品价格\n');

  // 获取所有产品
  const products = await prisma.product.findMany({
    select: { id: true, productId: true, name: true, price: true }
  });

  console.log(`找到 ${products.length} 个产品\n`);

  let updateCount = 0;
  const priceChanges = [];

  for (const product of products) {
    const oldPrice = product.price;
    const newPrice = getRandomPrice(30, 80);

    if (oldPrice !== newPrice) {
      await prisma.product.update({
        where: { id: product.id },
        data: { price: newPrice }
      });

      updateCount++;
      priceChanges.push({
        productId: product.productId,
        name: product.name,
        oldPrice,
        newPrice
      });

      console.log(`✅ ${product.productId}: ${oldPrice} → ${newPrice}`);
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log(`📊 统计:`);
  console.log(`  总产品数: ${products.length}`);
  console.log(`  更新数: ${updateCount}`);

  // 价格分布
  const priceDistribution = {};
  priceChanges.forEach(change => {
    const price = change.newPrice;
    priceDistribution[price] = (priceDistribution[price] || 0) + 1;
  });

  console.log(`\n💰 新价格分布:`);
  Object.entries(priceDistribution)
    .sort((a, b) => a[0] - b[0])
    .forEach(([price, count]) => {
      console.log(`  ¥${price}: ${count} 个产品`);
    });

  await prisma.$disconnect();
}

updateAllProductPrices().catch(console.error);
