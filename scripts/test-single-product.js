/**
 * 鍗曚骇鍝佹祴璇曡剼鏈?- 娴嬭瘯瑙嗚API鍒嗙被鏁堟灉
 */

const fs = require('fs');
const path = require('path');

// API 閰嶇疆
const API_CONFIG = {
  apiKey: process.env.QWEN_API_KEY || '',
  baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  model: 'qwen3-vl-flash'
};

// 娴嬭瘯鍗曚釜浜у搧
const TEST_PRODUCT = 'A628010'; // 鍙互鏀规垚鍏朵粬浜у搧ID

const PRODUCTS_DIR = path.join(__dirname, '../public/LF-Profucts/2026-summer');

/**
 * 灏嗘湰鍦板浘鐗囪浆鎹负base64
 */
function imageToBase64(imagePath) {
  const buffer = fs.readFileSync(imagePath);
  return buffer.toString('base64');
}

/**
 * 鍒嗘瀽鍗曚釜浜у搧
 */
async function testSingleProduct() {
  const productPath = path.join(PRODUCTS_DIR, TEST_PRODUCT);

  console.log(`馃И 娴嬭瘯浜у搧: ${TEST_PRODUCT}`);
  console.log(`璺緞: ${productPath}\n`);

  // 鑾峰彇鍥剧墖
  const mainDir = path.join(productPath, 'main');
  const colorsDir = path.join(productPath, 'colors');
  const detailDir = path.join(productPath, 'detail');

  const mainImages = fs.existsSync(mainDir) ? fs.readdirSync(mainDir).filter(f => /\.(jpg|jpeg|png|webp)$/i) : [];
  const colorImages = fs.existsSync(colorsDir) ? fs.readdirSync(colorsDir).filter(f => /\.(jpg|jpeg|png|webp)$/i) : [];
  const detailImages = fs.existsSync(detailDir) ? fs.readdirSync(detailDir).filter(f => /\.(jpg|jpeg|png|webp)$/i) : [];

  console.log(`馃摳 鍥剧墖缁熻:`);
  console.log(`  涓诲浘: ${mainImages.length}寮燻);
  console.log(`  棰滆壊鍥? ${colorImages.length}寮燻);
  console.log(`  缁嗚妭鍥? ${detailImages.length}寮燶n`);

  if (mainImages.length === 0) {
    console.log('鉂?娌℃湁涓诲浘锛屾棤娉曞垎鏋?);
    return;
  }

  // 鍒嗘瀽涓诲浘
  const mainImagePath = path.join(mainDir, mainImages[0]);
  const base64Image = imageToBase64(mainImagePath);

  console.log(`馃攳 鍒嗘瀽涓诲浘: ${mainImages[0]}\n`);

  const prompt = `浣犳槸涓€涓湇瑁呬骇鍝佸垎绫讳笓瀹躲€傝璇︾粏鍒嗘瀽杩欏紶鏈嶈浜у搧鍥剧墖锛屼互JSON鏍煎紡杩斿洖锛?
{
  "type": "鏈嶈绫诲瀷: tshirt=鍦嗛T鎭? polo=POLO琛? hoodie=杩炲附鍗。, sweater=鍦嗛鍗。, jacket=澶栧, workwear=宸ヤ綔鏈?,
  "gender": "閫傜敤鎬у埆: men=鐢疯, women=濂宠, unisex=鐢峰コ閫氱敤",
  "name": "浜у搧涓枃鍚嶇О",
  "description": "涓€鍙ヨ瘽绠€鐭弿杩帮紙15-30瀛楋級",
  "category": "鏁版嵁搴撳垎绫讳唬鐮? tshirt/polo/hoodie/outerwear/workwear-set/protection",
  "series": "绯诲垪鍚嶇О锛堝晢鍔℃/杩愬姩娆?缁忓吀娆?浼戦棽娆撅級",
  "tier": "妗ｆ: economy=鍩虹娆? quality=涓。娆? premium=楂樻。娆?,
  "price_range": "寤鸿浠锋牸鍖洪棿锛堝锛?8-88锛?,
  "features": ["鐗圭偣1", "鐗圭偣2", "鐗圭偣3"],
  "materials": {"闈㈡枡": "鎻忚堪", "鍏嬮噸": "鏁板€糶/m虏", "鎴愬垎": "濡傦細100%妫?}
}

鍙繑鍥濲SON锛屼笉瑕佸叾浠栧唴瀹广€俙;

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
      console.log('鉂?API閿欒:', result.error);
      return;
    }

    const content = result.choices[0].message.content;
    console.log('馃搫 鍘熷鍝嶅簲:\n');
    console.log(content);
    console.log('\n---\n');

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const analysis = JSON.parse(jsonMatch[0]);

      console.log('鉁?瑙ｆ瀽缁撴灉:\n');
      console.log('鈹屸攢鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹?);
      console.log('鈹? 浜у搧鍒嗘瀽缁撴灉                                 鈹?);
      console.log('鈹溾攢鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹?);
      console.log(`鈹? 浜у搧ID: ${TEST_PRODUCT.padEnd(38)}鈹俙);
      console.log(`鈹? 浜у搧绫诲瀷: ${analysis.type.padEnd(38)}鈹俙);
      console.log(`鈹? 閫傜敤鎬у埆: ${analysis.gender.padEnd(38)}鈹俙);
      console.log(`鈹? 浜у搧鍚嶇О: ${analysis.name.padEnd(38)}鈹俙);
      console.log(`鈹? 绠€鐭弿杩? ${analysis.description.padEnd(38)}鈹俙);
      console.log(`鈹? 鍒嗙被浠ｇ爜: ${analysis.category.padEnd(38)}鈹俙);
      console.log(`鈹? 绯诲垪: ${analysis.series.padEnd(38)}鈹俙);
      console.log(`鈹? 妗ｆ: ${analysis.tier.padEnd(38)}鈹俙);
      console.log(`鈹? 浠锋牸鍖洪棿: ${analysis.price_range.padEnd(38)}鈹俙);
      console.log(`鈹? 鐗圭偣: ${analysis.features.join(', ').padEnd(38)}鈹俙);
      console.log('鈹斺攢鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹?);

      // 鍒嗘瀽棰滆壊锛堝鏋滄湁锛?      if (colorImages.length > 0) {
        console.log(`\n馃帹 鍒嗘瀽 ${colorImages.length} 寮犻鑹插浘...\n`);

        const batchSize = 4;
        const allColors = [];

        for (let i = 0; i < Math.min(colorImages.length, 8); i += batchSize) {
          const batch = colorImages.slice(i, i + batchSize);
          const batchImages = batch.map(f => ({
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${imageToBase64(path.join(colorsDir, f))}`
            }
          }));

          const colorPrompt = `璇锋寜椤哄簭璇嗗埆杩?{batch.length}寮犳湇瑁呭浘鐗囩殑棰滆壊锛屼互JSON鏁扮粍杩斿洖锛?[{"color": "鏍囧噯棰滆壊鍚嶏紙榛戣壊/鐧借壊/鐏拌壊/绾㈣壊/钃濊壊/钘忛潚鑹?缁胯壊/榛勮壊/绮夎壊/姗欒壊/绱壊/妫曡壊/鍗″叾鑹?绫宠壊/鍐涚豢鑹诧級", "hex": "棰滆壊浠ｇ爜"}]`;

          try {
            const colorResponse = await fetch(`${API_CONFIG.baseUrl}/chat/completions`, {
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
                      { type: 'text', text: colorPrompt },
                      ...batchImages
                    ]
                  }
                ],
                temperature: 0.2
              })
            });

            const colorResult = await colorResponse.json();
            if (colorResult.choices && colorResult.choices[0]) {
              const colorContent = colorResult.choices[0].message.content;
              const colorJsonMatch = colorContent.match(/\[[\s\S]*\]/);
              if (colorJsonMatch) {
                const batchColors = JSON.parse(colorJsonMatch[0]);
                allColors.push(...batchColors);
              }
            }
          } catch (e) {
            console.log(`  棰滆壊鍒嗘瀽澶辫触: ${e.message}`);
          }
        }

        console.log(`鉁?妫€娴嬪埌 ${allColors.length} 涓鑹?`);
        allColors.forEach((c, i) => {
          console.log(`   ${i + 1}. ${c.color} (${c.hex})`);
        });
      }

      console.log('\n---\n');
      console.log('鉂?杩欎釜鍒嗘瀽缁撴灉姝ｇ‘鍚楋紵');
      console.log('   - 浜у搧绫诲瀷瀵瑰悧锛?);
      console.log('   - 妗ｆ鍒嗙被鍚堢悊鍚楋紵');
      console.log('   - 棰滆壊璇嗗埆鍑嗙‘鍚楋紵');
      console.log('\n濡傛灉鏈夐棶棰橈紝鎴戝彲浠ヨ皟鏁存彁绀鸿瘝銆?);
    }

  } catch (error) {
    console.log('鉂?璇锋眰澶辫触:', error.message);
  }
}

// 杩愯娴嬭瘯
testSingleProduct().catch(console.error);
