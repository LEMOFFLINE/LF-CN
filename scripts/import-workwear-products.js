/**
 * 宸ヨ浜у搧瀵煎叆鑴氭湰
 * 璋冪敤 Qwen API 杩涜瑙嗚鐞嗚В鍜屽綊绫伙紝鐒跺悗褰曞叆鏁版嵁搴? */

const fs = require('fs');
const path = require('path');

const API_CONFIG = {
  apiKey: process.env.QWEN_API_KEY || '',
  baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  model: 'qwen3-vl-flash'
};

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const WORKWEAR_DIR = 'C:/Users/lemoff/Desktop/products-work';
const TARGET_DIR = path.join(__dirname, '../public/LF-Profucts/2026-summer');

// 浜у搧绫诲埆
const PRODUCT_CATEGORIES = {
  'tshirt': 'T鎭?,
  'polo': 'POLO琛?,
  'hoodie': '鍗。/甯借～',
  'outerwear': '澶栧',
  'workwear-set': '宸ヤ綔鏈嶅瑁?,
  'protection': '闃叉檼鏈?
};

function imageToBase64(imagePath) {
  const buffer = fs.readFileSync(imagePath);
  return buffer.toString('base64');
}

// 浣跨敤 Qwen API 鍒嗘瀽浜у搧鍥剧墖
async function analyzeProduct(imagePath, productId) {
  const base64Image = imageToBase64(imagePath);

  const prompt = `璇蜂粩缁嗚瀵熻繖寮犲伐瑁呮湇瑁呭浘鐗囷紝鎻愬彇浠ヤ笅淇℃伅锛?
1. **浜у搧绫诲埆**锛堝繀椤讳粠浠ヤ笅閫夐」涓€夋嫨涓€涓級锛?   - tshirt: T鎭わ紙鐭/闀胯锛屾棤棰嗘垨鍦嗛锛?   - polo: POLO琛紙缈婚锛屾湁鎵ｅ瓙锛?   - hoodie: 鍗。/甯借～锛堟湁甯藉瓙鎴栧附瀛?鎷夐摼锛?   - outerwear: 澶栧锛堝す鍏嬨€佸啿閿嬭。绛夛級
   - workwear-set: 宸ヤ綔鏈嶅瑁咃紙涓婁笅濂楄锛?   - protection: 闃叉檼鏈嶏紙杞昏杽閫忔皵鍨嬶級

2. **浜у搧鍚嶇О**锛氱畝娲佺殑涓枃鍚嶇О锛堝"鐢峰＋鐭宸ヨT鎭?銆?鍟嗗姟POLO琛?绛夛級

3. **浜у搧鎻忚堪**锛?0-50瀛楁弿杩版潗璐ㄣ€佹寮忋€侀€傜敤鍦烘櫙

4. **閫傜敤鍦烘櫙**锛堜粠浠ヤ笅閫夋嫨锛屽彲澶氶€夛級锛?   - 寤虹瓚銆佸伐鍘傘€佺墿娴併€侀楗€佸尰鐤椼€佸姙鍏€佹埛澶栥€佷繚娲併€佷繚瀹夈€佸叾浠?
5. **闈㈡枡鎻忚堪**锛氬"妫夎川"銆?娑ゆ"銆?閫熷共"銆?閫忔皵缃戠溂"绛?
6. **妗ｆ鍒ゆ柇**锛堟牴鎹潰鏂欏拰鍋氬伐锛夛細
   - economy: 鍩虹娆撅紙绠€鍗曢潰鏂欙紝鍩虹鍋氬伐锛?   - quality: 涓。娆撅紙杈冨ソ闈㈡枡锛岀簿缁嗗仛宸ワ級
   - premium: 楂樻。娆撅紙楂樼闈㈡枡锛岀簿鑷村仛宸ワ級

杩斿洖JSON鏍煎紡锛?{
  "category": "浜у搧绫诲埆浠ｇ爜",
  "name": "浜у搧鍚嶇О",
  "description": "浜у搧鎻忚堪",
  "scenarios": ["鍦烘櫙1", "鍦烘櫙2"],
  "materials": "闈㈡枡鎻忚堪",
  "tier": "妗ｆ浠ｇ爜"
}`;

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
              { type: 'image_url', image_url: { url: `data:image/png;base64,${base64Image}` } }
            ]
          }
        ],
        temperature: 0.3
      })
    });

    const result = await response.json();

    if (result.error) {
      console.error(`  API閿欒: ${result.error.message}`);
      return null;
    }

    if (result.choices && result.choices[0]) {
      const content = result.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const data = JSON.parse(jsonMatch[0]);
        return data;
      }
    }
    return null;
  } catch (error) {
    console.error(`  璇锋眰澶辫触: ${error.message}`);
    return null;
  }
}

// 澶嶅埗鍥剧墖鍒扮洰鏍囩洰褰?function copyImageToProductDir(sourcePath, productId) {
  const targetDir = path.join(TARGET_DIR, productId);
  const mainDir = path.join(targetDir, 'main');

  // 鍒涘缓鐩綍
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  if (!fs.existsSync(mainDir)) {
    fs.mkdirSync(mainDir, { recursive: true });
  }

  // 澶嶅埗鍥剧墖锛堣浆鎹负 .jpeg 鏍煎紡锛?  const targetPath = path.join(mainDir, `${productId}.jpeg`);
  fs.copyFileSync(sourcePath, targetPath);

  return `/LF-Profucts/2026-summer/${productId}/main/${productId}.jpeg`;
}

// 鐢熸垚闅忔満浠锋牸
function getRandomPrice() {
  return Math.floor(Math.random() * (80 - 30 + 1)) + 30;
}

// 鐢熸垚浜у搧绯诲垪鍚嶇О
function getSeriesName(category, tier) {
  const seriesMap = {
    'tshirt': '缁忓吀娆?,
    'polo': '鍟嗗姟娆?,
    'hoodie': '浼戦棽娆?,
    'outerwear': '闃叉姢娆?,
    'workwear-set': '宸ョ▼娆?,
    'protection': '鎴峰娆?
  };
  return seriesMap[category] || '鏍囧噯娆?;
}

async function importWorkwearProducts() {
  console.log('馃彮 宸ヨ浜у搧瀵煎叆鑴氭湰\n');

  // 鑾峰彇鎵€鏈夊浘鐗囨枃浠?  const files = fs.readdirSync(WORKWEAR_DIR)
    .filter(f => f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.jpeg'));

  console.log(`鎵惧埌 ${files.length} 涓骇鍝乗n`);

  const results = {
    success: [],
    failed: []
  };

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const productId = path.basename(file, path.extname(file));
    const sourcePath = path.join(WORKWEAR_DIR, file);

    console.log(`[${i + 1}/${files.length}] 澶勭悊浜у搧: ${productId}`);

    // 妫€鏌ヤ骇鍝佹槸鍚﹀凡瀛樺湪
    const existing = await prisma.product.findFirst({
      where: { productId }
    });

    if (existing) {
      console.log(`  鈿狅笍  浜у搧宸插瓨鍦紝璺宠繃\n`);
      continue;
    }

    // 璋冪敤 AI 鍒嗘瀽
    process.stdout.write(`  馃攳 AI 鍒嗘瀽涓?.. `);
    const analysis = await analyzeProduct(sourcePath, productId);

    if (!analysis) {
      console.log('鉁?鍒嗘瀽澶辫触');
      results.failed.push({ productId, reason: 'AI鍒嗘瀽澶辫触' });
      continue;
    }

    console.log('鉁?);
    console.log(`  绫诲埆: ${PRODUCT_CATEGORIES[analysis.category] || analysis.category}`);
    console.log(`  鍚嶇О: ${analysis.name}`);
    console.log(`  鎻忚堪: ${analysis.description}`);

    // 澶嶅埗鍥剧墖
    process.stdout.write(`  馃搧 澶嶅埗鍥剧墖... `);
    const imageUrl = copyImageToProductDir(sourcePath, productId);
    console.log('鉁?);

    // 鍒涘缓浜у搧璁板綍
    process.stdout.write(`  馃捑 褰曞叆鏁版嵁搴?.. `);
    try {
      await prisma.product.create({
        data: {
          productId: productId,
          name: analysis.name,
          description1: analysis.description,
          description2: null,
          materials: { main: analysis.materials },
          price: getRandomPrice(),
          year: 2026,
          category: analysis.category,
          series: getSeriesName(analysis.category, analysis.tier),
          tier: analysis.tier || 'economy',
          specifications: { material: analysis.materials },
          scenarios: analysis.scenarios || [],
          customization: { logo: true, embroidery: true, printing: true, design: false },
          moq: 50,
          deliveryTime: '7-15澶?,
          inStock: true,
          images: {
            create: [
              {
                type: 'main',
                url: imageUrl,
                alt: `${analysis.name} 涓诲浘`,
                sortOrder: 0,
                isActive: true
              }
            ]
          }
        }
      });

      console.log('鉁?);
      results.success.push({ productId, name: analysis.name });
    } catch (error) {
      console.log(`鉁?${error.message}`);
      results.failed.push({ productId, reason: error.message });
    }

    console.log('');
  }

  console.log('='.repeat(60));
  console.log(`馃搳 瀵煎叆瀹屾垚:`);
  console.log(`  鎴愬姛: ${results.success.length}`);
  console.log(`  澶辫触: ${results.failed.length}`);

  if (results.success.length > 0) {
    console.log(`\n鉁?鎴愬姛瀵煎叆鐨勪骇鍝?`);
    results.success.forEach(p => {
      console.log(`  ${p.productId}: ${p.name}`);
    });
  }

  if (results.failed.length > 0) {
    console.log(`\n鉂?瀵煎叆澶辫触鐨勪骇鍝?`);
    results.failed.forEach(p => {
      console.log(`  ${p.productId}: ${p.reason}`);
    });
  }

  await prisma.$disconnect();
}

importWorkwearProducts().catch(console.error);
