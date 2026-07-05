/**
 * 淇 A628046 棰滆壊鍥剧墖
 * 鎵惧嚭琚仐婕忕殑姝ｉ潰鍥惧苟娣诲姞鍒版暟鎹簱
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

const PRODUCT_ID = 'A628046';
const COLORS_DIR = path.join(__dirname, '../public/LF-Profucts/2026-summer', PRODUCT_ID, 'colors');

function imageToBase64(imagePath) {
  const buffer = fs.readFileSync(imagePath);
  return buffer.toString('base64');
}

// 妫€娴嬪浘鐗囨槸姝ｉ潰杩樻槸鑳岄潰
async function detectFrontBack(imagePath) {
  const base64Image = imageToBase64(imagePath);

  const prompt = `杩欏紶鏈嶈鍥剧墖鏄闈㈣繕鏄儗闈紵

璇峰彧杩斿洖 JSON锛?{"isFront": true/false}
- 濡傛灉鏄闈紙鑳界湅鍒板畬鏁存闈€侀鍙ｃ€佸彛琚嬬瓑锛夛紝杩斿洖 {"isFront": true}
- 濡傛灉鏄儗闈紙鍙兘鐪嬪埌鑳岄儴銆佽儗閮ㄨ璁＄瓑锛夛紝杩斿洖 {"isFront": false}`;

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
        temperature: 0.1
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
        return JSON.parse(jsonMatch[0]);
      }
    }
    return null;
  } catch (error) {
    console.error(`  璇锋眰澶辫触: ${error.message}`);
    return null;
  }
}

async function fixA628046Colors() {
  console.log(`馃敡 淇 ${PRODUCT_ID} 棰滆壊鍥剧墖\n`);

  // 鑾峰彇鐩綍涓殑鎵€鏈夊浘鐗囨枃浠?  const allFiles = fs.readdirSync(COLORS_DIR)
    .filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png'))
    .sort();

  console.log(`鐩綍涓殑鍥剧墖: ${allFiles.length} 寮燶n`);

  // 鑾峰彇鏁版嵁搴撲腑宸叉湁鐨?color 鍥剧墖
  const dbImages = await prisma.productImage.findMany({
    where: {
      productId: PRODUCT_ID,
      type: 'color'
    },
    select: { url: true }
  });

  const dbUrls = new Set(dbImages.map(img => path.basename(img.url)));
  console.log(`鏁版嵁搴撲腑鐨勫浘鐗? ${dbUrls.size} 寮燶n`);

  // 鎵惧嚭涓嶅湪鏁版嵁搴撲腑鐨勫浘鐗?  const missingFiles = allFiles.filter(f => !dbUrls.has(f));
  console.log(`闇€瑕佹鏌ョ殑鍥剧墖: ${missingFiles.length} 寮燶n`);

  if (missingFiles.length === 0) {
    console.log('鉁?鎵€鏈夊浘鐗囬兘宸插湪鏁版嵁搴撲腑');
    await prisma.$disconnect();
    return;
  }

  // 妫€鏌ユ瘡寮犵己澶辩殑鍥剧墖鏄惁鏄闈?  const frontImagesToAdd = [];

  for (let i = 0; i < missingFiles.length; i++) {
    const file = missingFiles[i];
    const filePath = path.join(COLORS_DIR, file);

    process.stdout.write(`[${i + 1}/${missingFiles.length}] ${file}... `);

    const result = await detectFrontBack(filePath);

    if (result && result.isFront) {
      console.log('鉁?姝ｉ潰 鈫?闇€瑕佹坊鍔?);
      frontImagesToAdd.push(file);
    } else if (result && !result.isFront) {
      console.log('鉂?鑳岄潰 鈫?璺宠繃');
    } else {
      console.log('鈿狅笍 璇嗗埆澶辫触 鈫?璺宠繃');
    }
  }

  // 娣诲姞姝ｉ潰鍥惧埌鏁版嵁搴?  console.log(`\n馃搳 鎬荤粨:`);
  console.log(`  缂哄け鍥剧墖: ${missingFiles.length}`);
  console.log(`  姝ｉ潰鍥? ${frontImagesToAdd.length}`);

  if (frontImagesToAdd.length > 0) {
    console.log(`\n馃捑 娣诲姞 ${frontImagesToAdd.length} 寮犳闈㈠浘鍒版暟鎹簱...`);

    // 鑾峰彇褰撳墠鐨?sortOrder
    const maxSortOrder = await prisma.productImage.findFirst({
      where: { productId: PRODUCT_ID },
      orderBy: { sortOrder: 'desc' },
      select: { sortOrder: true }
    });

    let sortOrder = (maxSortOrder?.sortOrder ?? -1) + 1;

    for (const file of frontImagesToAdd) {
      const url = `/LF-Profucts/2026-summer/${PRODUCT_ID}/colors/${file}`;

      await prisma.productImage.create({
        data: {
          productId: PRODUCT_ID,
          type: 'color',
          category: '鏈垎绫?, // 绋嶅悗浼氶€氳繃 AI 閲嶆柊鍛藉悕
          url: url,
          alt: `${PRODUCT_ID} 棰滆壊鍥綻,
          sortOrder: sortOrder++,
          isActive: true
        }
      });

      console.log(`  鉁?娣诲姞: ${file}`);
    }

    console.log(`\n鉁?瀹屾垚锛佺幇鍦ㄦ暟鎹簱涓湁 ${dbUrls.size + frontImagesToAdd.length} 寮犻鑹插浘`);
    console.log(`\n馃挕 寤鸿锛氳繍琛岄噸鍛藉悕鑴氭湰鏇存柊鏂板鍥剧墖鐨勯鑹插悕绉癭);
  } else {
    console.log(`\n鈿狅笍 娌℃湁鎵惧埌闇€瑕佹坊鍔犵殑姝ｉ潰鍥綻);
    console.log(`   杩欐剰鍛崇潃鎵€鏈夌己澶辩殑鍥剧墖閮芥槸鑳岄潰鍥撅紝鏁版嵁搴撳凡缁忔纭甡);
  }

  await prisma.$disconnect();
}

fixA628046Colors().catch(console.error);
