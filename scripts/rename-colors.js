/**
 * 棰滆壊閲嶆柊鍛藉悕鑴氭湰 - 浣跨敤 Qwen API 缁欓鑹叉洿鍏蜂綋鐨勫悕绉? * 閬垮厤 "娴呰摑"銆?澶╄摑" 绛夌浉杩戦鑹茶鍚堝苟
 */

const fs = require('fs');
const path = require('path');

const API_CONFIG = {
  apiKey: process.env.QWEN_API_KEY || '',
  baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  model: 'qwen3-vl-flash'
};

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

function imageToBase64(imagePath) {
  // 澶勭悊 URL 璺緞杞崲涓烘枃浠剁郴缁熻矾寰?  if (imagePath.startsWith('/LF-Profucts/')) {
    imagePath = path.join(__dirname, '../public', imagePath);
  }
  const buffer = fs.readFileSync(imagePath);
  return buffer.toString('base64');
}

// 鏍囧噯棰滆壊鍒楄〃锛堢敤浜庨獙璇侊級
const STANDARD_COLORS = [
  '榛戣壊', '鐧借壊', '鐏拌壊', '绾㈣壊', '钃濊壊', '钘忛潚鑹?, '缁胯壊', '榛勮壊',
  '绮夎壊', '姗欒壊', '绱壊', '妫曡壊', '鍗″叾鑹?, '绫宠壊', '鍐涚豢鑹?,
  '娴呰摑鑹?, '娴呯豢鑹?, '娣辫摑鑹?, '娣辩豢鑹?, '閰掔孩鑹?, '澶╄摑鑹?
];

// 鎵╁睍棰滆壊鍚嶇О锛堟洿鍏蜂綋锛?const DETAILED_COLORS = [
  // 榛戣壊绯?  '鏇滅煶榛?, '鐐粦鑹?, '澧ㄩ粦', '涔岄粦', '鐜勯粦', '鏆楀榛?,
  // 鐧借壊绯?  '璞＄墮鐧?, '鐝嶇彔鐧?, '绫崇櫧鑹?, '闆櫧', '濂剁櫧', '鏈堝厜鐧?,
  // 鐏拌壊绯?  '涓伆', '娴呯伆', '娣辩伆', '鐐伆', '鐑熺伆', '浜戠伆', '鏈堥瓌鐏?, '鐞嗘兂鐏?,
  // 钃濊壊绯?  '澶╃┖钃?, '澶╄摑', '鍐拌摑', '钘忚摑', '瀹濊摑', '閽磋摑', '婀栬摑', '娴疯摑',
  '娴呰摑', '娣辫摑', '钄氳摑', '婀涜摑', '澶╅潚钃?, '鐭抽潚', '鐏拌摑',
  // 缁胯壊绯?  '钖勮嵎缁?, '鐗涙补鏋滅豢', '娴呯豢', '娣辩豢', '鍐涚豢', '姗勬缁?, '澧ㄧ豢',
  '妫灄缁?, '鑽夌豢', '缈犵豢', '榛勭豢', '鑻旂棔缁?, '钁辩豢', '鏈ㄧ豢',
  // 绾㈣壊绯?  '閰掔孩', '娣辩孩', '娴呯孩', '绮夌孩', '鐜孩', '姗樼孩', '鏋ｇ孩', '澶х孩',
  // 绱壊绯?  '娣＄传', '娴呯传', '娣辩传', '钖拌。鑽夌传', '绱綏鍏?, '鏋佸厜绱?, '瀹夊摜鎷夌孩',
  // 榛勮壊绯?  '鏉忚壊', '绫宠壊', '鍗″叾鑹?, '娴呴粍', '閲戦粍', '鍦熼粍',
  // 姗欒壊绯?  '姗欒壊', '鐝婄憵绮?, '闇炲厜绮?, '鐖遍┈浠曟', '妗旂孩',
  // 妫曡壊绯?  '妫曡壊', '鍜栧暋', '宸у厠鍔涜壊', '椹艰壊',
  // 鍏朵粬
  '閾剁伆', '閽婚粍', '闆呯伆', '浜摑', '褰╁叞', '澶╁叞', '澶╄摑鑹?
];

async function renameColorForImage(imageData) {
  const base64Image = imageToBase64(imageData.url);

  const prompt = `璇蜂粩缁嗚瀵熻繖寮犳湇瑁呭浘鐗囩殑棰滆壊锛岀粰鍑轰竴涓渶鍑嗙‘銆佹渶鍏蜂綋鐨勪腑鏂囬鑹插悕绉般€?
瑕佹眰锛?1. 棰滆壊鍚嶇О蹇呴』鏄?-4涓瓧鐨勪腑鏂?2. 浼樺厛浣跨敤浠ヤ笅鍏蜂綋棰滆壊鍚嶇О锛?   ${DETAILED_COLORS.join('銆?)}
3. 濡傛灉鍥剧墖棰滆壊涓嶅畬鍏ㄥ尮閰嶏紝閫夋嫨鏈€鎺ヨ繎鐨勫叿浣撻鑹插悕绉?4. 涓嶈浣跨敤"榛戣壊"銆?鐧借壊"銆?钃濊壊"绛夊お绗肩粺鐨勫悕绉?5. 涓嶈浣跨敤浜у搧ID鍚庣紑

浠SON鏍煎紡杩斿洖锛?{"color": "鍏蜂綋棰滆壊鍚嶇О"}

鍙繑鍥濲SON銆俙;

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_CONFIG.apiKey}`
      },
      body: JSON.stringify({
        model: API_CONFIG.model,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64Image}` } }
            ]
          }
        ],
        temperature: 0.3
      })
    });

    const result = await response.json();

    if (result.error) {
      console.error('  API閿欒:', result.error.message);
      return null;
    }

    if (result.choices && result.choices[0]) {
      const content = result.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    }
    return null;
  } catch (error) {
    console.error('  璇锋眰澶辫触:', error.message);
    return null;
  }
}

async function main() {
  console.log('馃帹 棰滆壊閲嶆柊鍛藉悕鑴氭湰\n');

  // 鑾峰彇鎵€鏈夐鑹插浘鐗?  const allColorImages = await prisma.productImage.findMany({
    where: { type: 'color' },
    include: { product: { select: { productId: true } } },
    orderBy: { productId: 'asc' }
  });

  console.log(`鎵惧埌 ${allColorImages.length} 寮犻鑹插浘鐗嘰n`);

  // 鎸変骇鍝佸垎缁?  const byProduct = {};
  allColorImages.forEach(img => {
    if (!byProduct[img.productId]) {
      byProduct[img.productId] = [];
    }
    byProduct[img.productId].push(img);
  });

  console.log(`娑夊強 ${Object.keys(byProduct).length} 涓骇鍝乗n`);

  let successCount = 0;
  let failCount = 0;
  let totalProcessed = 0;

  // 澶勭悊姣忎釜浜у搧
  for (const [productId, images] of Object.entries(byProduct)) {
    console.log(`[${productId}] ${images.length} 寮犻鑹插浘`);

    for (const img of images) {
      const oldColor = img.category;
      totalProcessed++;

      process.stdout.write(`  澶勭悊: ${oldColor}... `);

      // 璋冪敤 AI 閲嶆柊鍛藉悕
      const result = await renameColorForImage(img);

      if (result && result.color) {
        const newColor = result.color;
        console.log(`鈫?${newColor}`);

        // 鏇存柊鏁版嵁搴?        await prisma.productImage.update({
          where: { id: img.id },
          data: { category: newColor }
        });
        successCount++;
      } else {
        console.log('鉁?淇濇寔鍘熷悕绉?);
        failCount++;
      }
    }
    console.log('');
  }

  console.log('\n馃搳 缁熻:');
  console.log(`  鎬诲鐞? ${totalProcessed}`);
  console.log(`  鎴愬姛: ${successCount}`);
  console.log(`  澶辫触: ${failCount}`);

  // 楠岃瘉缁撴灉
  const afterImages = await prisma.productImage.findMany({
    where: { type: 'color' },
    select: { category: true }
  });

  const uniqueColors = new Set(afterImages.map(img => img.category));
  console.log(`\n鍞竴棰滆壊鏁? ${uniqueColors.size}`);

  console.log('\n棰滆壊鍒嗗竷:');
  const colorCount = {};
  afterImages.forEach(img => {
    colorCount[img.category] = (colorCount[img.category] || 0) + 1;
  });

  Object.entries(colorCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .forEach(([color, count]) => {
      console.log(`  ${color}: ${count}`);
    });

  await prisma.$disconnect();
}

main().catch(console.error);
