/**
 * 全局配置
 */

import path from 'path';

function normalizeBaseUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed === '/') return '';
  return trimmed.endsWith('/') ? trimmed.slice(0, -1) : trimmed;
}

function resolveStorageDir(value: string | undefined, fallback: string): string {
  const raw = value?.trim();
  if (!raw) return fallback;
  return path.isAbsolute(raw)
    ? raw
    : path.resolve(
      /* turbopackIgnore: true */
      process.cwd(),
      raw
    );
}

// 产品图片访问 URL 前缀。
// 例：
// - 项目内/软链接/Nginx alias: /LF-Profucts/2026-summer
// - CDN/OSS/COS: https://cdn.example.com/LF-Profucts/2026-summer
export const IMAGE_BASE_URL = normalizeBaseUrl(
  process.env.IMAGE_BASE_URL || '/LF-Profucts/2026-summer'
);

// 产品图片物理存储目录。
// 默认仍写入项目 public 目录；迁移到项目外目录时只需要在 .env 设置这个值。
export const PRODUCT_IMAGE_STORAGE_DIR = resolveStorageDir(
  process.env.PRODUCT_IMAGE_STORAGE_DIR,
  path.join(
    /* turbopackIgnore: true */
    process.cwd(),
    'public',
    'LF-Profucts',
    '2026-summer'
  )
);

// 旧版 /public/products 产品目录，仅用于兼容部分目录扫描/清理逻辑。
export const PRODUCT_LEGACY_STORAGE_DIR = resolveStorageDir(
  process.env.PRODUCT_LEGACY_STORAGE_DIR,
  path.join(
    /* turbopackIgnore: true */
    process.cwd(),
    'public',
    'products'
  )
);

// 数据库里历史保存过的图片 URL 前缀。buildImageUrl 会把它们归一到 IMAGE_BASE_URL。
export const LEGACY_IMAGE_BASE_URLS = [
  '/LF-Profucts/2026-summer',
  ...(process.env.LEGACY_IMAGE_BASE_URLS || '')
    .split(',')
    .map(value => normalizeBaseUrl(value))
    .filter(Boolean)
];

// 数据库配置
export const DATABASE_URL = process.env.DATABASE_URL || '';

// API 配置
export const API_CONFIG = {
  qwenApiKey: process.env.QWEN_API_KEY || '',
  qwenBaseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  qwenModel: 'qwen3-vl-flash'
};

function stripKnownImageBaseUrl(imagePath: string): string {
  for (const prefix of LEGACY_IMAGE_BASE_URLS) {
    const normalizedPrefix = normalizeBaseUrl(prefix);
    if (normalizedPrefix && imagePath.startsWith(`${normalizedPrefix}/`)) {
      return imagePath.slice(normalizedPrefix.length + 1);
    }
  }
  return imagePath;
}

// 辅助函数：构建完整的图片 URL
export function buildImageUrl(imagePath: string): string {
  // 如果已经是完整 URL，直接返回
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  let cleanPath = stripKnownImageBaseUrl(imagePath).replaceAll('\\', '/');

  if (cleanPath.startsWith('/')) {
    cleanPath = cleanPath.slice(1);
  }

  if (!IMAGE_BASE_URL) return `/${cleanPath}`;

  return `${IMAGE_BASE_URL}/${cleanPath}`;
}

// 辅助函数：构建产品图片路径
export function buildProductImageUrl(
  productId: string,
  type: 'main' | 'detail' | 'color',
  filename?: string
): string {
  if (filename) {
    return buildImageUrl(`${productId}/${type}/${filename}`);
  }
  return buildImageUrl(`${productId}/${type}/`);
}
