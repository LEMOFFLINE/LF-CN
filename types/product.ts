// Product type definitions matching the new database structure

// 产品图片类型
export interface ProductImage {
  id: string;
  type: 'main' | 'detail' | 'color';
  category?: string | null; // 颜色分类（当 type=color 时）
  url: string;
  alt?: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface Product {
  id: string;
  productId: string;
  oldProductId?: string | null;
  name: string;
  description1: string;
  description2?: string | null;
  materials?: Record<string, any> | null;
  price: number;
  year: number;
  mainImage?: string | null; // 保留兼容性
  mainImages?: string[]; // main 目录所有图片
  detailImages?: string[]; // detail 目录所有图片
  showcaseImages?: string[] | null; // 保留兼容性
  colorImages?: ColorImage[] | null; // 保留兼容性
  category: ProductCategory;
  series: string;
  tier: ProductTier;
  specifications?: Record<string, any> | null;
  scenarios?: string[] | Record<string, any> | null;
  customization?: Record<string, any> | null;
  moq: number;
  deliveryTime?: string | null;
  inStock: boolean;
  images?: ProductImage[]; // 新的图片关联
  createdAt?: Date;
  updatedAt?: Date;

  // 兼容字段 (用于前端组件)
  description?: string;
}

export interface ColorImage {
  color: string;
  image: string;
}

export interface ProductSpecifications {
  material: string;
  weight?: string;
  seasons: string[];
  sizes: string[];
  colors: string[];
  technology?: string[];
  certification?: string[];
}

export interface CustomizationOptions {
  logo: boolean;
  embroidery: boolean;
  printing: boolean;
  design: boolean;
  customMaterials: boolean;
}

export type ProductCategory =
  | 'tshirt'           // T恤
  | 'polo'             // POLO衫
  | 'hoodie'           // 帽衫/卫衣
  | 'outerwear'        // 外套
  | 'workwear'         // 工装
  | 'workwear-set'     // 工作服套装
  | 'protection';      // 防晒服

export type ProductTier =
  | 'economy'     // ¥22-35 走量获客
  | 'quality'     // ¥38-55 主要利润
  | 'premium';    // ¥60+ 品牌形象

export interface ProductFilter {
  category?: ProductCategory[];
  series?: string[];
  tier?: ProductTier[];
  year?: number[];
  priceRange?: [number, number];
  scenarios?: string[];
  inStock?: boolean;
}

export interface ProductCategoryInfo {
  id: ProductCategory;
  name: string;
  description: string;
  icon: string;
  image: string;
  series: string[];
}

// Helper function to get main image URL
export function getMainImage(product: Product): string | null {
  // 优先使用新的 images 关联，找 main 类型的第一张图
  if (product.images && product.images.length > 0) {
    const mainImages = product.images
      .filter(img => img.type === 'main')
      .sort((a, b) => a.sortOrder - b.sortOrder);
    if (mainImages.length > 0) return mainImages[0].url;
    // 如果没有主图，返回第一张启用的图片
    const firstActive = product.images.find(img => img.isActive);
    if (firstActive) return firstActive.url;
  }

  // 兼容旧的 mainImage 字段
  return product.mainImage || null;
}

// Helper function to get showcase images (兼容旧代码，返回 main 除第一张 + detail)
export function getShowcaseImages(product: Product): string[] {
  if (product.images && product.images.length > 0) {
    const mainImages = product.images
      .filter(img => img.type === 'main' && img.isActive)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map(img => img.url);
    const detailImages = product.images
      .filter(img => img.type === 'detail' && img.isActive)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map(img => img.url);
    // 返回 main 除第一张 + detail 全部
    return [...mainImages.slice(1), ...detailImages];
  }

  return product.showcaseImages || [];
}

// Helper function to get color images
export function getColorImages(product: Product): ColorImage[] {
  if (product.images && product.images.length > 0) {
    return product.images
      .filter(img => img.type === 'color' && img.isActive)
      .map(img => ({
        color: img.category || '',
        image: img.url
      }));
  }

  return product.colorImages || [];
}

// Helper function to get product description
export function getProductDescription(product: Product): string {
  return product.description1 || product.description || '';
}

// Helper function to get product features
export function getProductFeatures(product: Product): string[] {
  if (product.materials && typeof product.materials === 'object') {
    const features: string[] = [];
    Object.entries(product.materials).forEach(([key, value]) => {
      if (value && typeof value === 'string') {
        features.push(`${key}: ${value}`);
      }
    });
    return features.length > 0 ? features : ['高品质面料', '舒适透气', '专业定制'];
  }

  return ['高品质面料', '舒适透气', '专业定制'];
}
