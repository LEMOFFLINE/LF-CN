/**
 * YNU6 棰滆壊閲嶆柊鍒嗙被鑴氭湰
 * 闂锛氬師鏈湁 20 寮犲浘鐗囧搴?10 涓鑹? * 鐜板湪 AI 璇嗗埆鎶婁竴浜涢鑹插悎骞朵簡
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
  if (imagePath.startsWith('/LF-Profucts/')) {
    imagePath = path.join(__dirname, '../public', imagePath);
  }
  const buffer = fs.readFileSync(imagePath);
  return buffer.toString('base64');
}

// 鑾峰彇 YNU6 鐨勬墍鏈夐鑹插浘鐗?async function getYNU6ColorImages() {
  const images = await prisma.productImage.findMany({
    where: {
      productId: 'YNU6',
      type: 'color'
    },
    orderBy: { sortOrder: 'asc' }
  });
  return images;
}

// AI 璇嗗埆棰滆壊 - 鏇翠弗鏍肩殑鐗堟湰
async function identifyColor(imageData, index) {
  const base64Image = imageToBase64(imageData.url);

  const prompt = `璇蜂粩缁嗚瀵熻繖寮犳湇瑁呭浘鐗囷紝璇嗗埆鍏堕鑹层€?
瑕佹眰锛?1. 鍙繑鍥為鑹插悕绉帮紝2-4涓瓧
2. 浠旂粏鍖哄垎鐩歌繎棰滆壊锛?   - 绮夎壊绯伙細绮夌孩銆佹潖鑹层€佺強鐟氱矇鏄笉鍚岀殑
   - 钃濊壊绯伙細澶╄摑銆佹祬钃濄€佹繁钃濄€佽棌闈掓槸涓嶅悓鐨?   - 鐧借壊绯伙細鐝嶇彔鐧姐€侀洩鐧姐€佺背鐧姐€佹湀鍏夌櫧鏄笉鍚岀殑
   - 缁胯壊绯伙細钖勮嵎缁裤€佹祬缁裤€佺墰娌规灉缁挎槸涓嶅悓鐨?3. 鍗充娇棰滆壊鐩歌繎涔熻缁欏嚭鍏蜂綋鐨勫尯鍒嗗悕绉?
杩斿洖鏍煎紡锛歿"color": "棰滆壊鍚嶇О"}`;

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
        temperature: 0.1  // 闄嶄綆娓╁害浠ヨ幏寰楁洿涓€鑷寸殑缁撴灉
      })
    });

    const result = await response.json();

    if (result.error) {
      console.error(`  [${index}] API閿欒:`, result.error.message);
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
    console.error(`  [${index}] 璇锋眰澶辫触:`, error.message);
    return null;
  }
}

// 鎵归噺澶勭悊棰滆壊锛岀‘淇濈浉鍚岄鑹插緱鍒扮浉鍚屽悕绉?async function reclassifyYNU6Colors() {
  console.log('馃帹 YNU6 棰滆壊閲嶆柊鍒嗙被\n');

  const colorImages = await getYNU6ColorImages();
  console.log(`鎵惧埌 ${colorImages.length} 寮犻鑹插浘鐗嘰n`);

  // 绗竴閬嶏細璇嗗埆鎵€鏈夐鑹?  const colorResults = [];
  for (let i = 0; i < colorImages.length; i++) {
    const img = colorImages[i];
    const oldColor = img.category;

    process.stdout.write(`[${i + 1}/${colorImages.length}] ${oldColor}... `);

    const result = await identifyColor(img, i);

    if (result && result.color) {
      console.log(`鈫?${result.color}`);
      colorResults.push({
        image: img,
        newColor: result.color
      });
    } else {
      console.log('鉁?璇嗗埆澶辫触锛屼繚鎸佸師鑹?);
      colorResults.push({
        image: img,
        newColor: oldColor
      });
    }
  }

  // 绗簩閬嶏細妫€鏌ユ槸鍚︽湁閲嶅锛屽鏋滄湁閲嶅鍒欐墜鍔ㄦ坊鍔犲簭鍙?  const colorCount = {};
  const finalResults = [];

  console.log('\n馃搳 棰滆壊鍒嗗竷鍒嗘瀽:');
  for (const result of colorResults) {
    const color = result.newColor;
    colorCount[color] = (colorCount[color] || 0) + 1;
  }

  // 鏄剧ず閲嶅鐨勯鑹?  for (const [color, count] of Object.entries(colorCount)) {
    if (count > 1) {
      console.log(`  ${color}: ${count} 寮?鈿狅笍 閲嶅`);
    } else {
      console.log(`  ${color}: ${count} 寮燻);
    }
  }

  // 澶勭悊閲嶅 - 濡傛灉涓ゅ紶鍥剧墖鏄浉鍚岄鑹诧紝淇濈暀绗竴涓紝璇㈤棶鏄惁瑕佸悎骞?  console.log('\n馃挕 寤鸿锛氬鏋滈鑹查噸澶嶄絾瀹為檯涓嶅悓锛屽彲浠ユ墜鍔ㄦ坊鍔犲簭鍙峰尯鍒?);

  // 鏇存柊鏁版嵁搴?  console.log('\n馃捑 鏇存柊鏁版嵁搴?..');
  let updatedCount = 0;

  for (const result of colorResults) {
    if (result.newColor !== result.image.category) {
      await prisma.productImage.update({
        where: { id: result.image.id },
        data: { category: result.newColor }
      });
      updatedCount++;
    }
  }

  console.log(`鉁?鏇存柊浜?${updatedCount} 鏉¤褰昤);

  await prisma.$disconnect();
}

reclassifyYNU6Colors().catch(console.error);
