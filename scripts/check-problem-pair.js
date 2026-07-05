/**
 * 妫€鏌ョ4瀵归棶棰樺浘鐗? */

const fs = require('fs');
const path = require('path');

const API_CONFIG = {
  apiKey: process.env.QWEN_API_KEY || '',
  baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  model: 'qwen3-vl-flash'
};

const PRODUCT_ID = 'A628046';
const COLORS_DIR = path.join(__dirname, '../public/LF-Profucts/2026-summer', PRODUCT_ID, 'colors');

// 闂鏂囦欢
const problemFiles = [
  '13423580998430882.jpeg',
  '13423580999202669.jpeg'
];

function imageToBase64(imagePath) {
  const buffer = fs.readFileSync(imagePath);
  return buffer.toString('base64');
}

async function detectFrontBack(imagePath, fileName) {
  const base64Image = imageToBase64(imagePath);

  const prompt = `杩欏紶鏈嶈鍥剧墖鏄闈㈣繕鏄儗闈紵

璇蜂粩缁嗚瀵燂細
1. 姝ｉ潰鐗瑰緛锛氬彲浠ョ湅鍒板畬鏁寸殑棰嗗彛銆佸墠鑳搞€佸彛琚嬬瓑姝ｉ潰璁捐
2. 鑳岄潰鐗瑰緛锛氬彧鑳界湅鍒拌儗閮紝鍙兘鏈夎儗閮ㄨ璁°€佽儗閮ㄥ彛琚嬬瓑

鍙繑鍥?JSON锛?{"isFront": true/false, "reason": "鍘熷洜"}`;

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

    if (result.choices && result.choices[0]) {
      const content = result.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    }
    return null;
  } catch (error) {
    console.error(`璇锋眰澶辫触: ${error.message}`);
    return null;
  }
}

async function checkProblemPair() {
  console.log('馃攳 妫€鏌ョ4瀵归棶棰樺浘鐗嘰n');

  for (const file of problemFiles) {
    const filePath = path.join(COLORS_DIR, file);
    console.log(`妫€鏌? ${file}`);

    const result = await detectFrontBack(filePath, file);

    if (result) {
      const status = result.isFront ? '鉁?姝ｉ潰' : '鉂?鑳岄潰';
      console.log(`  缁撴灉: ${status}`);
      console.log(`  鍘熷洜: ${result.reason}\n`);
    } else {
      console.log('  璇嗗埆澶辫触\n');
    }
  }

  console.log('馃挕 缁撹锛?);
  console.log('  濡傛灉鍏朵腑涓€寮犳槸姝ｉ潰锛岄渶瑕佹坊鍔犲埌鏁版嵁搴?);
  console.log('  濡傛灉涓ゅ紶閮芥槸鑳岄潰锛岃鏄庝箣鍓嶇殑鏁版嵁宸茬粡姝ｇ‘');

  // 鑷姩淇
  console.log('\n馃敡 寮€濮嬩慨澶?..');

  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();

  for (const file of problemFiles) {
    const filePath = path.join(COLORS_DIR, file);
    const result = await detectFrontBack(filePath, file);

    if (result && result.isFront) {
      // 妫€鏌ユ槸鍚﹀凡瀛樺湪
      const existing = await prisma.productImage.findFirst({
        where: {
          productId: PRODUCT_ID,
          type: 'color',
          url: { endsWith: file }
        }
      });

      if (!existing) {
        console.log(`\n鉁?娣诲姞姝ｉ潰鍥? ${file}`);

        // 鑾峰彇鏈€澶?sortOrder
        const maxSortOrder = await prisma.productImage.findFirst({
          where: { productId: PRODUCT_ID },
          orderBy: { sortOrder: 'desc' },
          select: { sortOrder: true }
        });

        const sortOrder = (maxSortOrder?.sortOrder ?? -1) + 1;

        await prisma.productImage.create({
          data: {
            productId: PRODUCT_ID,
            type: 'color',
            category: '鏈垎绫?,
            url: `/LF-Profucts/2026-summer/${PRODUCT_ID}/colors/${file}`,
            alt: `${PRODUCT_ID} 棰滆壊鍥綻,
            sortOrder: sortOrder,
            isActive: true
          }
        });

        console.log(`   宸叉坊鍔犲埌鏁版嵁搴揱);
      }
    }
  }

  console.log('\n鉁?淇瀹屾垚锛?);
  await prisma.$disconnect();
}

checkProblemPair().catch(console.error);
