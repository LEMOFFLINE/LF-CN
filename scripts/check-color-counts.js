/**
 * 检查所有产品的颜色数量是否正确
 * 预期：数据库中 color 类型图片数 = colors 目录文件数 / 2
 * 因为正面/背面过滤只保留了正面图
 */

const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const PRODUCT_BASE_DIR = path.join(__dirname, '../public/LF-Profucts/2026-summer');

async function checkColorCounts() {
  console.log('🔍 检查所有产品的颜色数量\n');

  // 获取所有产品
  const products = await prisma.product.findMany({
    select: { productId: true },
    orderBy: { productId: 'asc' }
  });

  console.log(`总产品数: ${products.length}\n`);

  const issues = [];

  for (const product of products) {
    const productId = product.productId;

    // 检查 colors 目录
    const colorsDir = path.join(PRODUCT_BASE_DIR, productId, 'colors');
    let fileCount = 0;

    if (fs.existsSync(colorsDir)) {
      const files = fs.readdirSync(colorsDir).filter(f =>
        f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png')
      );
      fileCount = files.length;
    }

    // 获取数据库中的 color 类型图片数量
    const dbColorCount = await prisma.productImage.count({
      where: {
        productId: productId,
        type: 'color'
      }
    });

    // 预期的数据库数量应该是文件数的一半（正面图）
    const expectedDbCount = Math.floor(fileCount / 2);

    const status = dbColorCount === expectedDbCount ? '✅' : '⚠️';
    const ratio = fileCount > 0 ? `${dbColorCount}/${fileCount}` : 'N/A';

    console.log(`${status} ${productId}: 数据库=${dbColorCount}, 目录=${fileCount} (${ratio})`);

    if (dbColorCount !== expectedDbCount && fileCount > 0) {
      issues.push({
        productId,
        fileCount,
        dbColorCount,
        expectedDbCount,
        difference: dbColorCount - expectedDbCount
      });
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log(`📊 总结:`);
  console.log(`  有问题的产品: ${issues.length}`);

  if (issues.length > 0) {
    console.log('\n⚠️ 有问题的产品详情:');
    console.log('  产品ID\t目录文件\t数据库\t预期\t差异');
    console.log('  ' + '-'.repeat(50));

    for (const issue of issues) {
      const { productId, fileCount, dbColorCount, expectedDbCount, difference } = issue;
      console.log(`  ${productId}\t${fileCount}\t\t${dbColorCount}\t${expectedDbCount}\t${difference > 0 ? '+' : ''}${difference}`);
    }

    console.log('\n💡 可能的原因:');
    console.log('  - 正面/背面识别不准确');
    console.log('  - 颜色图片没有被正确导入');
    console.log('  - 部分图片被跳过');
  }

  await prisma.$disconnect();
}

checkColorCounts().catch(console.error);
