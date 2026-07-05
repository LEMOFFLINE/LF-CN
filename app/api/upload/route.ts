import { NextRequest, NextResponse } from 'next/server';
import { mkdir, readdir, unlink, writeFile } from 'fs/promises';
import { extname, join, resolve, sep } from 'path';
import { buildImageUrl, PRODUCT_IMAGE_STORAGE_DIR } from '@/lib/config';
import {
  ALLOWED_CATEGORIES,
  isSafeProductId,
  requireAdmin,
  requireTrustedOrigin,
  sanitizeFileStem
} from '@/lib/security';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const IMAGE_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp'
};

function hasValidSignature(buffer: Buffer, mimeType: string): boolean {
  if (mimeType === 'image/jpeg') {
    return buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return buffer.length >= 8 &&
      buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  if (mimeType === 'image/webp') {
    return buffer.length >= 12 &&
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  }
  return false;
}

function ensureInside(root: string, candidate: string): boolean {
  const normalizedRoot = resolve(root);
  const normalizedCandidate = resolve(candidate);
  return normalizedCandidate === normalizedRoot ||
    normalizedCandidate.startsWith(`${normalizedRoot}${sep}`);
}

export async function POST(request: NextRequest) {
  const invalidOrigin = requireTrustedOrigin(request);
  if (invalidOrigin) return invalidOrigin;

  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const category = formData.get('category');
    const productId = formData.get('productId');
    const imageType = formData.get('imageType');
    const colorName = formData.get('colorName');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: '没有上传文件' }, { status: 400 });
    }
    if (typeof category !== 'string' || !ALLOWED_CATEGORIES.has(category)) {
      return NextResponse.json({ error: '商品分类无效' }, { status: 400 });
    }
    if (!isSafeProductId(productId)) {
      return NextResponse.json({ error: '商品编号无效' }, { status: 400 });
    }
    if (!['main', 'showcase', 'color'].includes(String(imageType))) {
      return NextResponse.json({ error: '图片类型无效' }, { status: 400 });
    }
    if (!IMAGE_EXTENSIONS[file.type]) {
      return NextResponse.json({ error: '仅支持 JPEG、PNG、WebP 格式' }, { status: 400 });
    }
    if (file.size < 1 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: '图片大小必须在 5MB 以内' }, { status: 413 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (!hasValidSignature(buffer, file.type)) {
      return NextResponse.json({ error: '图片内容与文件格式不匹配' }, { status: 400 });
    }

    const imageRoot = PRODUCT_IMAGE_STORAGE_DIR;
    const baseDir = join(imageRoot, productId);
    const extension = IMAGE_EXTENSIONS[file.type];
    let folder = '';
    let fileName = '';

    if (imageType === 'main') {
      folder = 'main';
      fileName = `main.${extension}`;
    } else if (imageType === 'showcase') {
      folder = 'detail';
      const targetDir = join(baseDir, folder);
      await mkdir(targetDir, { recursive: true });
      const existing = await readdir(targetDir);
      const highestNumber = existing.reduce((highest, name) => {
        const parsed = Number.parseInt(name.split('.')[0], 10);
        return Number.isFinite(parsed) ? Math.max(highest, parsed) : highest;
      }, 0);
      fileName = `${highestNumber + 1}.${extension}`;
    } else {
      folder = 'colors';
      fileName = `${sanitizeFileStem(colorName, 'color')}.${extension}`;
    }

    const targetDir = join(baseDir, folder);
    const filePath = join(targetDir, fileName);
    if (!ensureInside(imageRoot, filePath)) {
      return NextResponse.json({ error: '文件路径无效' }, { status: 400 });
    }

    await mkdir(targetDir, { recursive: true });
    if (imageType === 'main') {
      const existing = await readdir(targetDir);
      await Promise.all(
        existing
          .filter(name => name.startsWith('main.') && extname(name))
          .map(name => unlink(join(targetDir, name)).catch(() => undefined))
      );
    }
    await writeFile(filePath, buffer, { flag: imageType === 'showcase' ? 'wx' : 'w' });

    const relativePath = buildImageUrl(`${productId}/${folder}/${fileName}`);
    return NextResponse.json({
      success: true,
      path: relativePath,
      fileName,
      size: file.size,
      type: file.type
    });
  } catch (error) {
    console.error('文件上传失败:', error);
    return NextResponse.json({ error: '文件上传失败' }, { status: 500 });
  }
}
