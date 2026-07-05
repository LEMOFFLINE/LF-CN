import { prisma } from './prisma';
import { buildImageUrl } from './config';

// Color image interface
interface ColorImage {
  color: string;
  image: string;
}

// Product image interface
interface ProductImage {
  id: string;
  type: 'main' | 'detail' | 'color';
  category: string | null;
  url: string;
  alt: string | null;
  sortOrder: number;
  isActive: boolean;
}

// 商品数据类型（与数据库模型匹配）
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
  showcaseImages?: string[] | null; // 保留兼容性（合并 main 除第一张 + detail）
  colorImages?: ColorImage[] | null; // 保留兼容性
  images?: ProductImage[]; // 新的图片结构
  category: string;
  series: string;
  tier: string;
  specifications?: Record<string, any> | null;
  scenarios?: string[] | Record<string, any> | null;
  customization?: Record<string, any> | null;
  moq: number;
  deliveryTime?: string | null;
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// 商品管理器 - 使用 Prisma + PostgreSQL
export class ProductManager {
  // 读取所有商品
  async getAllProducts(): Promise<Product[]> {
    try {
      const products = await prisma.product.findMany({
        include: {
          images: {
            where: { isActive: true },
            orderBy: { sortOrder: 'asc' }
          }
        },
        orderBy: { createdAt: 'desc' }
      });

      return products.map(product => this.formatProduct(product));
    } catch (error) {
      console.error('读取商品失败:', error);
      return [];
    }
  }

  // 根据ID获取商品
  async getProductById(id: string): Promise<Product | null> {
    try {
      const product = await prisma.product.findFirst({
        where: { productId: id },
        include: {
          images: {
            where: { isActive: true },
            orderBy: { sortOrder: 'asc' }
          }
        }
      });

      if (!product) return null;

      return this.formatProduct(product);
    } catch (error) {
      console.error('获取商品失败:', error);
      return null;
    }
  }

  // 根据分类获取商品
  async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const products = await prisma.product.findMany({
        where: { category },
        include: {
          images: {
            where: { isActive: true },
            orderBy: { sortOrder: 'asc' }
          }
        },
        orderBy: { createdAt: 'desc' }
      });

      return products.map(product => this.formatProduct(product));
    } catch (error) {
      console.error('获取分类商品失败:', error);
      return [];
    }
  }

  // 搜索商品
  async searchProducts(query: string): Promise<Product[]> {
    try {
      const products = await prisma.product.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { description1: { contains: query, mode: 'insensitive' } },
            { description2: { contains: query, mode: 'insensitive' } }
          ]
        },
        include: {
          images: {
            where: { isActive: true },
            orderBy: { sortOrder: 'asc' }
          }
        },
        orderBy: { createdAt: 'desc' }
      });

      return products.map(product => this.formatProduct(product));
    } catch (error) {
      console.error('搜索商品失败:', error);
      return [];
    }
  }

  // 创建商品
  async createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<boolean> {
    try {
      await prisma.product.create({
        data: {
          productId: product.productId,
          name: product.name,
          description1: product.description1,
          description2: product.description2,
          materials: (product.materials || {}) as any,
          price: product.price,
          year: product.year,
          category: product.category,
          series: product.series,
          tier: product.tier,
          specifications: (product.specifications || {}) as any,
          scenarios: (product.scenarios || []) as any,
          customization: (product.customization || {}) as any,
          moq: product.moq,
          deliveryTime: product.deliveryTime,
          inStock: product.inStock,
        }
      });

      return true;
    } catch (error) {
      console.error('创建商品失败:', error);
      return false;
    }
  }

  // 更新商品
  async updateProduct(productId: string, updates: Partial<Omit<Product, 'id' | 'productId' | 'createdAt' | 'updatedAt'>>): Promise<boolean> {
    try {
      await prisma.product.updateMany({
        where: { productId },
        data: updates as any
      });

      return true;
    } catch (error) {
      console.error('更新商品失败:', error);
      return false;
    }
  }

  // 删除商品
  async deleteProduct(productId: string): Promise<boolean> {
    try {
      await prisma.product.deleteMany({
        where: { productId }
      });

      return true;
    } catch (error) {
      console.error('删除商品失败:', error);
      return false;
    }
  }

  // 批量导入商品
  async importProducts(products: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>[]): Promise<{ success: number; failed: number }> {
    let success = 0;
    let failed = 0;

    for (const product of products) {
      try {
        await this.createProduct(product);
        success++;
      } catch (error) {
        console.error(`导入商品 ${product.productId} 失败:`, error);
        failed++;
      }
    }

    return { success, failed };
  }

  // 获取分类统计
  async getCategoryStats(): Promise<{ category: string; count: number }[]> {
    try {
      const stats = await prisma.product.groupBy({
        by: ['category'],
        _count: { category: true },
        orderBy: { _count: { category: 'desc' } }
      });

      return stats.map(stat => ({
        category: stat.category,
        count: stat._count.category
      }));
    } catch (error) {
      console.error('获取分类统计失败:', error);
      return [];
    }
  }

  // 格式化产品数据（兼容旧代码）
  private formatProduct(product: any): Product {
    // 从 images 数组中提取兼容的图片字段，并使用 buildImageUrl 构建完整路径
    const mainImage = product.images?.find((img: ProductImage) => img.type === 'main')?.url || null;
    const mainImages = product.images
      ?.filter((img: ProductImage) => img.type === 'main')
      .map((img: ProductImage) => buildImageUrl(img.url)) || [];
    const detailImages = product.images
      ?.filter((img: ProductImage) => img.type === 'detail')
      .map((img: ProductImage) => buildImageUrl(img.url)) || [];
    // showcaseImages 保留兼容性，合并 main（除第一张）和 detail
    const showcaseImages = [...mainImages.slice(1), ...detailImages];
    const colorImages = product.images
      ?.filter((img: ProductImage) => img.type === 'color')
      .map((img: ProductImage) => ({
        color: img.category || '',
        image: buildImageUrl(img.url)
      })) || null;

    return {
      ...product,
      mainImage: mainImage ? buildImageUrl(mainImage) : null,
      mainImages,
      detailImages,
      showcaseImages,
      colorImages,
      materials: (product.materials as Record<string, any> | null) ?? null,
      specifications: (product.specifications as Record<string, any> | null) ?? null,
      customization: (product.customization as Record<string, any> | null) ?? null,
      scenarios: this.ensureArray(product.scenarios),
    };
  }

  // 确保返回数组类型
  private ensureArray(data: any): any[] {
    if (Array.isArray(data)) {
      return data;
    }
    if (typeof data === 'object' && data !== null) {
      return Object.values(data);
    }
    return [];
  }
}

// 导出单例实例
export const productManager = new ProductManager();
