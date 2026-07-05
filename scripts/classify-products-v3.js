/**
 * 浜у搧鍥剧墖鍒嗙被鑴氭湰 v3
 * - main/detail: 鐩存帴浣跨敤
 * - colors: AI 璇嗗埆姝ｉ潰/鍙嶉潰锛屽彧淇濈暀姝ｉ潰 + 棰滆壊璇嗗埆
 */

const fs = require('fs');
const path = require('path');

const API_CONFIG = {
  apiKey: process.env.QWEN_API_KEY || '',
  baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  model: 'qwen3-vl-flash'
};

const PRODUCTS_DIR = path.join(__dirname, '../public/LF-Profucts/2026-summer');
const OUTPUT_DIR = path.join(__dirname, '../scripts/output');

function getProductDirectories() {
  const productsPath = PRODUCTS_DIR;
  if (!fs.existsSync(productsPath)) return [];

  const entries = fs.readdirSync(productsPath, { withFileTypes: true });
  return entries
    .filter(entry => entry.isDirectory() && entry.name !== 'model')
    .map(entry => ({
      productId: entry.name,
      path: path.join(productsPath, entry.name)
    }))
    .sort((a, b) => a.productId.localeCompare(b.productId));
}

function getProductImages(productPath) {
  const images = { main: [], colors: [], detail: [] };

  ['main', 'colors', 'detail'].forEach(dir => {
    const dirPath = path.join(productPath, dir);
    if (fs.existsSync(dirPath)) {
      images[dir] = fs.readdirSync(dirPath)
        .filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
        .sort()
        .map(f => ({
          path: path.join(dirPath, f),
          name: f,
          relative: `${dir}/${f}`
        }));
    }
  });

  return images;
}

function imageToBase64(imagePath) {
  const buffer = fs.readFileSync(imagePath);
  return buffer.toString('base64');
}

// AI 鍒嗘瀽浜у搧绫诲瀷锛堜富鍥剧涓€寮狅級
async function analyzeProductType(productId, images) {
  const mainImage = images.main[0];
  if (!mainImage) return { error: '娌℃湁涓诲浘' };

  const base64Image = imageToBase64(mainImage.path);

  const prompt = `璇嗗埆杩欏紶鏈嶈浜у搧鐨勭被鍨嬶紝浠SON杩斿洖锛?{
  "type": "tshirt|polo|hoodie|sweater|jacket|workwear",
  "name": "浜у搧涓枃鍚?,
  "description": "涓€鍙ヨ瘽鎻忚堪锛?5-30瀛楋級",
  "category": "tshirt|polo|hoodie|outerwear|workwear-set|protection",
  "series": "缁忓吀娆緗鍟嗗姟娆緗杩愬姩娆緗浼戦棽娆?,
  "tier": "economy|quality|premium",
  "price_range": "浠锋牸鍖洪棿濡傦細68-88"
}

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
    if (result.error) return { error: result.error.message };

    if (result.choices && result.choices[0]) {
      const content = result.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) return JSON.parse(jsonMatch[0]);
    }
    return { error: '瑙ｆ瀽澶辫触' };
  } catch (error) {
    return { error: error.message };
  }
}

// AI 鍒嗘瀽棰滆壊鍥撅細璇嗗埆姝ｉ潰/鍙嶉潰 + 棰滆壊
async function analyzeColorImages(productId, colorImages) {
  if (!colorImages || colorImages.length === 0) return [];

  const batchSize = 4;
  const results = [];

  for (let i = 0; i < colorImages.length; i += batchSize) {
    const batch = colorImages.slice(i, i + batchSize);
    const batchImages = batch.map(img => ({
      type: 'image_url',
      image_url: { url: `data:image/jpeg;base64,${imageToBase64(img.path)}` }
    }));

    const prompt = `鎸夐『搴忓垎鏋愯繖${batch.length}寮犳湇瑁呭浘鐗囷紝瀵规瘡寮犲浘鍒ゆ柇锛?1. 鏄闈㈣繕鏄弽闈紙姝ｉ潰=鑳界湅鍒板畬鏁存闈㈣璁★紝鍙嶉潰=鍙兘鐪嬪埌鑳岄潰锛?2. 棰滆壊鍚嶇О

浠SON鏁扮粍杩斿洖锛?[
  {"is_front": true/false, "color": "鏍囧噯棰滆壊鍚嶏紙榛戣壊/鐧借壊/鐏拌壊/绾㈣壊/钃濊壊/钘忛潚鑹?缁胯壊/榛勮壊/绮夎壊/姗欒壊/绱壊/妫曡壊/鍗″叾鑹?绫宠壊/鍐涚豢鑹?娴呰摑鑹?娴呯豢鑹?娣辫摑鑹?娣辩豢鑹?閰掔孩鑹?澶╄摑鑹诧級"}
]

娉ㄦ剰锛氬彧璇嗗埆姝ｉ潰鐨勯鑹诧紝鍙嶉潰鍥句篃璇锋爣璁?is_front: false銆?
鍙繑鍥濲SON鏁扮粍銆俙;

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
                ...batchImages
              ]
            }
          ],
          temperature: 0.2
        })
      });

      const result = await response.json();
      if (result.error) {
        console.error(`  棰滆壊API閿欒: ${result.error.message}`);
        // 澶辫触鏃堕粯璁ゅ綋浣滄闈?        batch.forEach(() => results.push({ is_front: true, color: null }));
        continue;
      }

      if (result.choices && result.choices[0]) {
        const content = result.choices[0].message.content;
        const jsonMatch = content.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          try {
            const batchResults = JSON.parse(jsonMatch[0]);
            results.push(...batchResults);
          } catch (e) {
            // 瑙ｆ瀽澶辫触锛岄粯璁ゅ綋浣滄闈?            batch.forEach(() => results.push({ is_front: true, color: null }));
          }
        }
      }
    } catch (error) {
      console.error(`  棰滆壊鍒嗘瀽澶辫触: ${error.message}`);
      batch.forEach(() => results.push({ is_front: true, color: null }));
    }
  }

  return results;
}

function generateImportData(results) {
  const importData = [];

  results.forEach(product => {
    const analysis = product.analysis.error ? {
      type: 'unknown',
      name: product.productId,
      description: '闇€瑕佹墜鍔ㄥ垎绫?,
      category: 'workwear-set',
      series: '缁忓吀娆?,
      tier: 'quality',
      price_range: '50-100'
    } : product.analysis;

    const priceMatch = analysis.price_range?.match(/(\d+)-(\d+)/);
    const price = priceMatch ? Math.floor((parseInt(priceMatch[1]) + parseInt(priceMatch[2])) / 2) : 68;

    // 鏋勫缓鍥剧墖鏁版嵁
    const imageData = [];

    // 涓诲浘锛堝叏閮ㄤ綔涓?main锛?    product.images.main.forEach((img, i) => {
      imageData.push({
        type: 'main',
        url: `/LF-Profucts/2026-summer/${product.productId}/main/${img.name}`,
        alt: `${analysis.name} 涓诲浘${i + 1}`,
        sortOrder: i
      });
    });

    // 璇︽儏鍥撅紙鍏ㄩ儴浣滀负 detail锛?    product.images.detail.forEach((img, i) => {
      imageData.push({
        type: 'detail',
        url: `/LF-Profucts/2026-summer/${product.productId}/detail/${img.name}`,
        alt: `${analysis.name} 璇︽儏鍥?{i + 1}`,
        sortOrder: i
      });
    });

    // 棰滆壊鍥撅細鍙繚鐣欐闈?    // 璺熻釜姣忎釜棰滆壊鍦ㄥ悓涓€浜у搧涓殑鍑虹幇娆℃暟
    const colorCount = {};
    let colorIndex = 0;

    product.colorAnalysis.forEach((c, i) => {
      // 鍙繚鐣欐闈㈠浘
      if (c.is_front && product.images.colors[i]) {
        const baseColor = c.color || '鏈煡';
        let uniqueColorName = `${baseColor}-${product.productId}`;

        if (colorCount[baseColor]) {
          colorCount[baseColor]++;
          uniqueColorName = `${baseColor}-${product.productId}-${colorCount[baseColor]}`;
        } else {
          colorCount[baseColor] = 1;
        }

        imageData.push({
          type: 'color',
          category: uniqueColorName,
          url: `/LF-Profucts/2026-summer/${product.productId}/colors/${product.images.colors[i].name}`,
          alt: `${analysis.name} ${baseColor}`,
          sortOrder: colorIndex++
        });
      }
    });

    importData.push({
      productId: product.productId,
      oldProductId: product.productId,
      name: analysis.name,
      description1: analysis.description,
      description2: null,
      price: price,
      year: 2024,
      category: analysis.category,
      series: analysis.series,
      tier: analysis.tier,
      moq: 50,
      deliveryTime: '7-15澶?,
      inStock: true,
      images: imageData
    });
  });

  return importData;
}

async function main() {
  console.log('馃殌 浜у搧鑷姩鍒嗙被 v3锛堝彧淇濈暀姝ｉ潰棰滆壊鍥撅級\n');
  console.log(`馃搧 鎵弿鐩綍: ${PRODUCTS_DIR}\n`);

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const products = getProductDirectories();
  console.log(`馃摝 鍙戠幇 ${products.length} 涓骇鍝乗n`);

  console.log('鍗冲皢澶勭悊:');
  console.log('  鉁?浜у搧绫诲瀷鍒嗘瀽锛圓I锛屼富鍥撅級');
  console.log('  鉁?棰滆壊鍥炬闈?鍙嶉潰璇嗗埆锛圓I锛? 棰滆壊璇嗗埆');
  console.log('  鉁?鍙繚鐣欐闈㈤鑹插浘');
  console.log('  鉁?閲嶅棰滆壊鑷姩娣诲姞搴忓彿\n');

  const results = [];
  let successCount = 0;
  let failCount = 0;
  let totalColors = 0;
  let frontColors = 0;
  let backColors = 0;

  for (let i = 0; i < products.length; i++) {
    const { productId, path: productPath } = products[i];
    console.log(`[${i + 1}/${products.length}] ${productId}`);

    const images = getProductImages(productPath);
    const imgCount = images.main.length + images.colors.length + images.detail.length;
    console.log(`  鈹斺攢 鍥剧墖: ${images.main.length}涓?+ ${images.colors.length}鑹?+ ${images.detail.length}璇︽儏 = ${imgCount}寮燻);

    // AI 鍒嗘瀽浜у搧绫诲瀷
    const analysis = await analyzeProductType(productId, images);

    if (analysis.error) {
      console.log(`    鉂?${analysis.error}`);
      failCount++;
    } else {
      console.log(`    鉁?${analysis.type} | ${analysis.tier} | ${analysis.name}`);
      successCount++;
    }

    // AI 鍒嗘瀽棰滆壊鍥撅紙姝ｉ潰/鍙嶉潰 + 棰滆壊锛?    let colorAnalysis = [];
    if (images.colors.length > 0) {
      console.log(`    馃帹 鍒嗘瀽 ${images.colors.length} 寮犻鑹插浘...`);
      colorAnalysis = await analyzeColorImages(productId, images.colors);

      const front = colorAnalysis.filter(c => c.is_front).length;
      const back = colorAnalysis.filter(c => c.is_front === false).length;
      const colors = colorAnalysis.filter(c => c.is_front && c.color).map(c => c.color);

      console.log(`    鈫?姝ｉ潰: ${front} | 鍙嶉潰: ${back} | 棰滆壊: ${colors.join(', ')}`);

      totalColors += images.colors.length;
      frontColors += front;
      backColors += back;
    }

    results.push({ productId, images, analysis, colorAnalysis });
    console.log();
  }

  // 淇濆瓨鍘熷缁撴灉
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'analysis-v3-raw.json'),
    JSON.stringify(results, null, 2)
  );
  console.log(`鉁?鍘熷鏁版嵁: scripts/output/analysis-v3-raw.json`);

  // 鐢熸垚瀵煎叆鑴氭湰
  const importData = generateImportData(results);

  const scriptContent = `// 鑷姩鐢熸垚鐨勪骇鍝佸鍏ヨ剼鏈?v3
// 鐢熸垚鏃堕棿: ${new Date().toLocaleString('zh-CN')}
// 浜у搧鏁? ${importData.length}
// 鐗圭偣: 鍙繚鐣欐闈㈤鑹插浘

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const products = ${JSON.stringify(importData, null, 2)};

async function importProducts() {
  console.log('寮€濮嬪鍏?, products.length, '涓骇鍝?..\\n');

  for (const product of products) {
    try {
      await prisma.product.create({
        data: {
          productId: product.productId,
          oldProductId: product.oldProductId,
          name: product.name,
          description1: product.description1,
          description2: product.description2,
          price: product.price,
          year: product.year,
          category: product.category,
          series: product.series,
          tier: product.tier,
          moq: product.moq,
          deliveryTime: product.deliveryTime,
          inStock: product.inStock,
          images: { create: product.images }
        }
      });
      console.log('鉁?, product.productId, product.name);
    } catch (error) {
      if (error.code !== 'P2002') {
        console.error('鉁?, product.productId, error.message);
      }
    }
  }

  console.log('\\n瀵煎叆瀹屾垚锛?);
}

importProducts().catch(console.error).finally(() => prisma.$disconnect());
`;

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'import-v3.js'),
    scriptContent
  );
  console.log(`鉁?瀵煎叆鑴氭湰: scripts/output/import-v3.js`);

  // 缁熻
  const stats = {
    total: results.length,
    success: successCount,
    fail: failCount,
    totalColorImages: totalColors,
    frontImages: frontColors,
    backImages: backColors,
    keptColors: frontColors
  };

  console.log('\\n馃搳 缁熻:');
  console.log(`  浜у搧: ${stats.total} (鎴愬姛:${successCount}, 澶辫触:${failCount})`);
  console.log(`  棰滆壊鍥? ${stats.totalColorImages}寮?鈫?姝ｉ潰:${stats.frontImages} + 鍙嶉潰:${stats.backImages}`);
  console.log(`  淇濈暀: ${stats.keptColors} 寮犳闈㈤鑹插浘`);
  console.log(`  杩囨护: ${stats.backImages} 寮犲弽闈㈠浘`);

  console.log('\\n鉁?瀹屾垚锛佽繍琛屼互涓嬪懡浠ゅ鍏ユ暟鎹簱:');
  console.log('   node scripts/output/import-v3.js');
}

main().catch(console.error);
