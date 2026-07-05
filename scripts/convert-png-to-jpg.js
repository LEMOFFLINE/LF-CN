/**
 * PNG 转 JPG 批量转换脚本
 * 使用方法：node scripts/convert-png-to-jpg.js
 */

const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// 需要转换的文件
const filesToConvert = [
  'public/heropage1.png',
  'public/heropage2.png',
  'public/heropage3.png',
  'public/logo.png'
];

// 使用 ImageMagick 转换
function convertWithImageMagick(pngPath, jpgPath) {
  return new Promise((resolve, reject) => {
    exec(`magick "${pngPath}" -quality 80 "${jpgPath}"`, (error, stdout, stderr) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });
}

// 使用 sharp (Node.js 库) 转换
async function convertWithSharp(pngPath, jpgPath) {
  try {
    const sharp = require('sharp');
    await sharp(pngPath)
      .jpeg({ quality: 80 })
      .toFile(jpgPath);
    console.log(`✓ 转换成功: ${pngPath} → ${jpgPath}`);
  } catch (error) {
    console.error(`✗ 转换失败: ${pngPath}`, error.message);
  }
}

// 主函数
async function main() {
  console.log('PNG 转 JPG 批量转换...\n');

  // 检查使用哪个工具
  let useSharp = false;
  try {
    require('sharp');
    useSharp = true;
    console.log('使用 sharp 库转换\n');
  } catch {
    console.log('使用 ImageMagick 转换（需安装 ImageMagick）\n');
  }

  for (const pngPath of filesToConvert) {
    if (!fs.existsSync(pngPath)) {
      console.log(`⚠ 文件不存在: ${pngPath}`);
      continue;
    }

    const jpgPath = pngPath.replace('.png', '.jpg');

    try {
      if (useSharp) {
        await convertWithSharp(pngPath, jpgPath);
      } else {
        await convertWithImageMagick(pngPath, jpgPath);
        console.log(`✓ 转换成功: ${pngPath} → ${jpgPath}`);
      }
    } catch (error) {
      console.error(`✗ 转换失败: ${pngPath}`, error.message);
    }
  }

  console.log('\n转换完成！');
  console.log('提示：更新代码中的文件引用（.png → .jpg）');
}

main().catch(console.error);
