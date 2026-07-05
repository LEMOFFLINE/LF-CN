/**
 * 图片路径工具函数
 * 处理新的产品图片目录结构
 */

/**
 * 获取产品主图URL
 * @param productId 产品ID
 * @param category 产品分类
 * @returns 主图URL
 */
export function getProductMainImageURL(productId: string, category: string): string {
  const categoryCode = getCategoryCode(category);
  return `/products/${categoryCode}/${productId}/main.png`;
}

/**
 * 获取展示图片URL
 * @param productId 产品ID
 * @param category 产品分类
 * @param imageIndex 图片索引
 * @returns 展示图片URL
 */
export function getProductShowcaseImageURL(productId: string, category: string, imageIndex: number): string {
  const categoryCode = getCategoryCode(category);
  return `/products/${categoryCode}/${productId}/showcases/${imageIndex}.png`;
}

/**
 * 获取颜色图片URL
 * @param productId 产品ID
 * @param category 产品分类
 * @param colorName 颜色名称
 * @returns 颜色图片URL
 */
export function getProductColorImageURL(productId: string, category: string, colorName: string): string {
  const categoryCode = getCategoryCode(category);
  return `/products/${categoryCode}/${productId}/colors/${colorName}.png`;
}

/**
 * 获取分类代码
 * @param category 分类名称
 * @returns 分类代码
 */
export function getCategoryCode(category: string): string {
  const categoryMap: Record<string, string> = {
    'tshirt': 'TSH',
    'polo': 'POLO',
    'hoodie': 'HOODIE',
    'outerwear': 'OUTER',
    'workwear-set': 'WORKSET',
    'protection': 'PROTECT',
    'education': 'EDU'
  };
  return categoryMap[category] || 'OTHER';
}

/**
 * 备用图片路径映射（用于向后兼容）
 * 将旧的图片路径映射到新路径
 */
export function migrateOldImagePath(oldPath: string): string {
  // 处理旧路径: /images/products/tshirt/TSH-001.png
  if (oldPath.includes('/images/products/')) {
    // 移除 /images 前缀
    return oldPath.replace('/images/products/', '/products/');
  }

  // 处理其他可能的旧路径格式
  return oldPath;
}

/**
 * 验证图片URL是否存在
 * @param url 图片URL
 * @returns 是否存在
 */
export async function validateImageURL(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * 获取产品所有图片URL
 * @param product 产品对象
 * @returns 所有图片URL数组
 */
export function getAllProductImageURLs(product: {
  productId: string;
  category: string;
  mainImage?: string | null;
  showcaseImages?: string[] | null;
  colorImages?: Array<{ color: string; image: string }> | null;
}): string[] {
  const urls: string[] = [];

  // 添加主图
  if (product.mainImage) {
    urls.push(product.mainImage);
  }

  // 添加展示图片
  if (product.showcaseImages && product.showcaseImages.length > 0) {
    urls.push(...product.showcaseImages);
  }

  // 添加颜色图片
  if (product.colorImages && product.colorImages.length > 0) {
    product.colorImages.forEach(colorImage => {
      urls.push(colorImage.image);
    });
  }

  return urls;
}

/**
 * 图片URL构建器类
 */
export class ImageURLBuilder {
  private productId: string;
  private categoryCode: string;

  constructor(productId: string, category: string) {
    this.productId = productId;
    this.categoryCode = getCategoryCode(category);
  }

  /**
   * 构建主图URL
   */
  mainImage(): string {
    return `/products/${this.categoryCode}/${this.productId}/main.png`;
  }

  /**
   * 构建展示图片URL
   */
  showcaseImage(index: number): string {
    return `/products/${this.categoryCode}/${this.productId}/showcases/${index}.png`;
  }

  /**
   * 构建颜色图片URL
   */
  colorImage(colorName: string): string {
    return `/products/${this.categoryCode}/${this.productId}/colors/${colorName}.png`;
  }

  /**
   * 构建所有基础URL
   */
  allBaseURLs(): string[] {
    return [
      this.mainImage(),
      this.showcaseImage(1),
      this.showcaseImage(2),
    ];
  }
}

/**
 * 全局图片配置
 */
export const IMAGE_CONFIG = {
  base: '/products',
  formats: ['png', 'jpg', 'jpeg', 'webp'],
  maxSize: 5 * 1024 * 1024, // 5MB
  quality: 85,
} as const;