/**
 * 浜у搧鍥剧墖鑷姩鍒嗙被鑴氭湰
 * 浣跨敤閫氫箟鍗冮棶 qwen3-vl-flash 妯″瀷鍒嗘瀽浜у搧鍥剧墖
 */

const fs = require('fs');
const path = require('path');

// API 閰嶇疆
const API_CONFIG = {
  apiKey: process.env.QWEN_API_KEY || '',
  baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  model: 'qwen3-vl-flash'
};

// 浜у搧鐩綍
const PRODUCTS_DIR = path.join(__dirname, '../public/LF-Profucts/2026-summer');
// 杈撳嚭鐩綍
const OUTPUT_DIR = path.join(__dirname, '../scripts/output');

/**
 * 鑾峰彇鎵€鏈変骇鍝佺洰褰? */
function getProductDirectories() {
  const productsPath = PRODUCTS_DIR;
  if (!fs.existsSync(productsPath)) {
    console.error('浜у搧鐩綍涓嶅瓨鍦?', productsPath);
    return [];
  }

  const entries = fs.readdirSync(productsPath, { withFileTypes: true });
  return entries
    .filter(entry => entry.isDirectory() && entry.name !== 'model')
    .map(entry => ({
      productId: entry.name,
      path: path.join(productsPath, entry.name)
    }))
    .sort((a, b) => a.productId.localeCompare(b.productId));
}

/**
 * 鑾峰彇浜у搧鐨勬墍鏈夊浘鐗? */
function getProductImages(productPath) {
  const images = {
    main: [],
    colors: [],
    detail: []
  };

  const dirs = ['main', 'colors', 'detail'];
  dirs.forEach(dir => {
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

/**
 * 灏嗘湰鍦板浘鐗囪浆鎹负base64
 */
function imageToBase64(imagePath) {
  const buffer = fs.readFileSync(imagePath);
  return buffer.toString('base64');
}

/**
 * 璋冪敤閫氫箟鍗冮棶VL API鍒嗘瀽浜у搧
 */
async function analyzeProduct(productId, images) {
  const mainImage = images.main[0];
  if (!mainImage) {
    return { error: '娌℃湁涓诲浘' };
  }

  const base64Image = imageToBase64(mainImage.path);

  const prompt = `浣犳槸涓€涓湇瑁呬骇鍝佸垎绫讳笓瀹躲€傝鍒嗘瀽杩欏紶鏈嶈浜у搧鍥剧墖锛屼互JSON鏍煎紡杩斿洖浠ヤ笅淇℃伅锛?{
  "type": "鏈嶈绫诲瀷 (蹇呭～: tshirt=鍦嗛T鎭? polo=POLO琛? hoodie=杩炲附鍗。, sweater=鍦嗛鍗。, jacket=澶栧, workwear=宸ヤ綔鏈?",
  "gender": "閫傜敤鎬у埆 (men=鐢疯, women=濂宠, unisex=鐢峰コ閫氱敤)",
  "name": "浜у搧涓枃鍚嶇О锛堝锛氱粡鍏稿晢鍔OLO琛級",
  "description": "涓€鍙ヨ瘽绠€鐭弿杩帮紙15-30瀛楋級",
  "category": "鏁版嵁搴撳垎绫讳唬鐮? tshirt/polo/hoodie/outerwear/workwear-set/protection",
  "series": "绯诲垪鍚嶇О锛堝锛氬晢鍔℃銆佽繍鍔ㄦ銆佺粡鍏告锛?,
  "tier": "妗ｆ: economy=鍩虹娆? quality=涓。娆? premium=楂樻。娆?,
  "price_range": "寤鸿浠锋牸鍖洪棿锛堝锛?8-88锛?,
  "features": ["鐗圭偣1", "鐗圭偣2"],
  "materials": {"闈㈡枡": "鎻忚堪", "鍏嬮噸": "鏁板€糶/m虏"}
}

鍙繑鍥濲SON瀵硅薄锛屼笉瑕佸叾浠栧唴瀹广€俙;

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
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        temperature: 0.3
      })
    });

    const result = await response.json();

    if (result.error) {
      return { error: result.error.message || 'API閿欒', raw: result };
    }

    if (result.choices && result.choices[0]) {
      const content = result.choices[0].message.content;
      // 鎻愬彇JSON
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          return JSON.parse(jsonMatch[0]);
        } catch (e) {
          return { error: 'JSON瑙ｆ瀽澶辫触', raw: content };
        }
      }
    }

    return { error: '鏃犳硶瑙ｆ瀽鍝嶅簲', raw: result };
  } catch (error) {
    return { error: error.message };
  }
}

/**
 * 鍒嗘瀽浜у搧棰滆壊锛堥€氳繃鍒嗘瀽colors鏂囦欢澶逛腑鐨勫浘鐗囷級
 */
async function analyzeProductColors(productId, colorImages) {
  if (!colorImages || colorImages.length === 0) {
    return [];
  }

  const colors = [];

  // 姣忔鍒嗘瀽鏈€澶?寮犻鑹插浘
  const batchSize = 4;
  for (let i = 0; i < colorImages.length; i += batchSize) {
    const batch = colorImages.slice(i, i + batchSize);
    const batchImages = batch.map(img => ({
      type: 'image_url',
      image_url: {
        url: `data:image/jpeg;base64,${imageToBase64(img.path)}`
      }
    }));

    const prompt = `浣犳鍦ㄥ垎鏋愭湇瑁呬骇鍝侀鑹层€傝鎸夐『搴忚瘑鍒繖${batch.length}寮犳湇瑁呭浘鐗囩殑棰滆壊锛屼互JSON鏁扮粍鏍煎紡杩斿洖锛?[
  {"color": "鏍囧噯棰滆壊鍚嶇О锛堝繀椤讳娇鐢細榛戣壊銆佺櫧鑹层€佺伆鑹层€佺孩鑹层€佽摑鑹层€佽棌闈掕壊銆佺豢鑹层€侀粍鑹层€佺矇鑹层€佹鑹层€佺传鑹层€佹鑹层€佸崱鍏惰壊銆佺背鑹层€佸啗缁胯壊锛?, "hex": "棰滆壊浠ｇ爜"},
  ...
]

娉ㄦ剰锛?- 棰滆壊鍚嶇О蹇呴』鏄笂杩版爣鍑嗛鑹蹭箣涓€
- 濡傛灉鏃犳硶纭畾锛岄€夋嫨鏈€鎺ヨ繎鐨勬爣鍑嗛鑹?- 鎸夊浘鐗囬『搴忚繑鍥?
鍙繑鍥濲SON鏁扮粍锛屼笉瑕佸叾浠栧唴瀹广€俙;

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
        console.error(`  棰滆壊鍒嗘瀽API閿欒: ${result.error.message}`);
        continue;
      }

      if (result.choices && result.choices[0]) {
        const content = result.choices[0].message.content;
        const jsonMatch = content.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          try {
            const batchColors = JSON.parse(jsonMatch[0]);
            colors.push(...batchColors);
          } catch (e) {
            console.error(`  棰滆壊JSON瑙ｆ瀽澶辫触: ${e.message}`);
          }
        }
      }
    } catch (error) {
      console.error(`  棰滆壊鍒嗘瀽澶辫触: ${error.message}`);
    }
  }

  return colors;
}

/**
 * 鐢熸垚鏁版嵁搴撳鍏ユ暟鎹? */
function generateImportData(results) {
  const importData = [];

  results.forEach(product => {
    // 濡傛灉鍒嗘瀽澶辫触锛屼娇鐢ㄩ粯璁ゅ€?    const analysis = product.analysis.error ? {
      type: 'unknown',
      name: product.productId,
      description: '闇€瑕佹墜鍔ㄥ垎绫?,
      category: 'workwear-set',
      series: '缁忓吀娆?,
      tier: 'quality',
      price_range: '50-100'
    } : product.analysis;

    // 璁＄畻浠锋牸锛堝彇涓棿鍊硷級
    const priceMatch = analysis.price_range?.match(/(\d+)-(\d+)/);
    const price = priceMatch ? Math.floor((parseInt(priceMatch[1]) + parseInt(priceMatch[2])) / 2) : 68;

    // 鏋勫缓棰滆壊鍥剧墖鏁版嵁
    const colorImages = product.colors.map((c, idx) => ({
      color: c.color,
      image: product.images.colors[idx] ? `/LF-Profucts/2026-summer/${product.productId}/colors/${product.images.colors[idx].name}` : null
    })).filter(c => c.image);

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
      mainImage: product.images.main[0] ? `/LF-Profucts/2026-summer/${product.productId}/main/${product.images.main[0].name}` : null,
      showcaseImages: product.images.detail.map(img => `/LF-Profucts/2026-summer/${product.productId}/detail/${img.name}`),
      colorImages: colorImages,
      specifications: analysis.materials || {},
      scenarios: analysis.features || []
    });
  });

  return importData;
}

/**
 * 涓诲嚱鏁? */
async function main() {
  console.log('馃殌 閫氫箟鍗冮棶 qwen3-vl-flash 浜у搧鑷姩鍒嗙被\n');
  console.log(`API: ${API_CONFIG.baseUrl}`);
  console.log(`妯″瀷: ${API_CONFIG.model}\n`);

  // 纭繚杈撳嚭鐩綍瀛樺湪
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // 鑾峰彇鎵€鏈変骇鍝?  const products = getProductDirectories();
  console.log(`馃摝 鍙戠幇 ${products.length} 涓骇鍝佺洰褰昞n`);

  const results = [];
  let successCount = 0;
  let failCount = 0;

  // 澶勭悊姣忎釜浜у搧
  for (let i = 0; i < products.length; i++) {
    const { productId, path: productPath } = products[i];
    console.log(`[${i + 1}/${products.length}] 鍒嗘瀽浜у搧: ${productId}`);

    // 鑾峰彇鍥剧墖
    const images = getProductImages(productPath);
    console.log(`  鈹溾攢 涓诲浘: ${images.main.length}寮燻);
    console.log(`  鈹溾攢 棰滆壊鍥? ${images.colors.length}寮燻);
    console.log(`  鈹斺攢 缁嗚妭鍥? ${images.detail.length}寮燻);

    // 鍒嗘瀽浜у搧
    const analysis = await analyzeProduct(productId, images);

    if (analysis.error) {
      console.log(`  鉂?浜у搧鍒嗘瀽澶辫触: ${analysis.error}`);
      failCount++;
    } else {
      console.log(`  鉁?${analysis.type} | ${analysis.tier} | ${analysis.name}`);
      successCount++;
    }

    // 鍒嗘瀽棰滆壊锛堝鏋滄湁棰滆壊鍥撅級
    let colors = [];
    if (images.colors.length > 0) {
      console.log(`  馃帹 鍒嗘瀽棰滆壊...`);
      colors = await analyzeProductColors(productId, images.colors);
      if (colors.length > 0) {
        console.log(`     妫€娴嬪埌 ${colors.length} 涓鑹? ${colors.map(c => c.color).join(', ')}`);
      }
    }

    results.push({
      productId,
      images,
      analysis,
      colors
    });

    console.log();
  }

  // 淇濆瓨鍘熷鍒嗘瀽缁撴灉
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'analysis-raw.json'),
    JSON.stringify(results, null, 2)
  );
  console.log(`鉁?鍘熷鍒嗘瀽缁撴灉: scripts/output/analysis-raw.json`);

  // 鐢熸垚鏁版嵁搴撳鍏ヨ剼鏈?  const importData = generateImportData(results);
  const scriptContent = `// 鑷姩鐢熸垚鐨勪骇鍝佸鍏ヨ剼鏈?// 鐢熸垚鏃堕棿: ${new Date().toLocaleString('zh-CN')}
// 璇锋鏌ュ苟瀹屽杽浠锋牸绛変俊鎭悗杩愯

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const products = ${JSON.stringify(importData, null, 2)};

async function importProducts() {
  console.log('寮€濮嬪鍏?, products.length, '涓骇鍝?..');

  for (const product of products) {
    try {
      const imageData = [];

      // 涓诲浘
      if (product.mainImage) {
        imageData.push({
          type: 'main',
          url: product.mainImage,
          alt: product.name + ' 涓诲浘',
          sortOrder: 0
        });
      }

      // 灞曠ず鍥?      if (product.showcaseImages && product.showcaseImages.length > 0) {
        product.showcaseImages.forEach((url, i) => {
          imageData.push({
            type: 'showcase',
            url: url,
            alt: product.name + ' 灞曠ず鍥? + (i + 1),
            sortOrder: i + 1
          });
        });
      }

      // 棰滆壊鍥?      if (product.colorImages && product.colorImages.length > 0) {
        product.colorImages.forEach((c, i) => {
          imageData.push({
            type: 'color',
            category: c.color,
            url: c.image,
            alt: product.name + ' ' + c.color,
            sortOrder: i
          });
        });
      }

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
          specifications: product.specifications,
          scenarios: product.scenarios,
          images: { create: imageData }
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
    path.join(OUTPUT_DIR, 'import-generated.js'),
    scriptContent
  );
  console.log(`鉁?瀵煎叆鑴氭湰: scripts/output/import-generated.js`);

  // 鐢熸垚缁熻鎶ュ憡
  const stats = {
    total: results.length,
    success: successCount,
    fail: failCount,
    byType: {},
    byTier: {},
    byCategory: {},
    withColors: results.filter(r => r.colors && r.colors.length > 0).length,
    totalColors: results.reduce((sum, r) => sum + (r.colors?.length || 0), 0)
  };

  results.forEach(r => {
    const type = r.analysis.type || 'unknown';
    stats.byType[type] = (stats.byType[type] || 0) + 1;

    const tier = r.analysis.tier || 'unknown';
    stats.byTier[tier] = (stats.byTier[tier] || 0) + 1;

    const category = r.analysis.category || 'unknown';
    stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;
  });

  console.log('\n馃搳 缁熻鎶ュ憡:');
  console.log(`  鎬讳骇鍝佹暟: ${stats.total}`);
  console.log(`  鎴愬姛鍒嗘瀽: ${stats.success}`);
  console.log(`  鍒嗘瀽澶辫触: ${stats.fail}`);
  console.log(`  棰滆壊鎬绘暟: ${stats.totalColors}`);
  console.log(`\n  鎸夌被鍨?`);
  Object.entries(stats.byType).forEach(([type, count]) => {
    console.log(`    ${type}: ${count}`);
  });
  console.log(`\n  鎸夋。娆?`);
  Object.entries(stats.byTier).forEach(([tier, count]) => {
    console.log(`    ${tier}: ${count}`);
  });

  console.log('\n鉁?瀹屾垚锛?);
  console.log('\n涓嬩竴姝? 杩愯 node scripts/output/import-generated.js 瀵煎叆鏁版嵁搴?);
}

// 杩愯
main().catch(console.error);
