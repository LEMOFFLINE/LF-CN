/**
 * 可视化 A628046 文件，找出问题
 */

const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const PRODUCT_ID = 'A628046';
const COLORS_DIR = path.join(__dirname, '../public/LF-Profucts/2026-summer', PRODUCT_ID, 'colors');

async function visualizeA628046() {
  console.log(`📊 ${PRODUCT_ID} 文件分析\n`);

  // 获取目录中的所有图片文件
  const allFiles = fs.readdirSync(COLORS_DIR)
    .filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png'))
    .sort();

  // 获取数据库中已有的 color 图片
  const dbImages = await prisma.productImage.findMany({
    where: {
      productId: PRODUCT_ID,
      type: 'color'
    },
    select: { url: true, category: true }
  });

  const dbUrls = new Set(dbImages.map(img => path.basename(img.url)));

  console.log('序号 | 文件名 | 状态 | 颜色');
  console.log('-'.repeat(70));

  let pairs = 0;
  let frontInDb = 0;
  let backNotInDb = 0;

  for (let i = 0; i < allFiles.length; i += 2) {
    pairs++;
    const file1 = allFiles[i];
    const file2 = allFiles[i + 1] || '(无)';

    const status1 = dbUrls.has(file1) ? '✅ 正面' : '❌ 背面';
    const status2 = dbUrls.has(file2) ? '✅ 正面' : '❌ 背面';

    if (dbUrls.has(file1)) frontInDb++;
    if (!dbUrls.has(file2)) backNotInDb++;

    const color1 = dbImages.find(img => img.url.endsWith(file1))?.category || '-';
    const color2 = dbImages.find(img => img.url.endsWith(file2))?.category || '-';

    console.log(`第${pairs}对 | ${file1.substring(8, 17)}... | ${status1} | ${color1}`);
    console.log(`     | ${file2.substring(8, 17)}... | ${status2} | ${color2}`);
    console.log('');
  }

  console.log('='.repeat(70));
  console.log(`总文件数: ${allFiles.length}`);
  console.log(`总对数: ${pairs}`);
  console.log(`数据库正面: ${frontInDb}`);
  console.log(`未导入背面: ${backNotInDb}`);
  console.log(`预期正面: ${pairs}`);
  console.log(`差异: ${pairs - frontInDb} 对可能有问题`);

  await prisma.$disconnect();
}

visualizeA628046().catch(console.error);
