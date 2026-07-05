import { promises as fs } from 'fs';
import { join } from 'path';

// 商品数据类型
export interface Product {
  id: string;
  name: string;
  description1: string;
  description2?: string;
  materials?: Record<string, any>;
  price: number;
  photoURLs: string[]; // 改为数组，支持多图片
  category: string;
  series: string;
  tier: string;
  specifications?: Record<string, any>;
  scenarios?: string[];
  customization?: Record<string, any>;
  moq: number;
  deliveryTime?: string;
  inStock: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// 商品管理器 - 使用JSON文件存储
export class ProductManager {
  private dataFilePath: string;

  constructor() {
    this.dataFilePath = join(process.cwd(), 'data', 'products.json');
  }

  // 读取所有商品
  async getAllProducts(): Promise<Product[]> {
    try {
      const data = await fs.readFile(this.dataFilePath, 'utf-8');
      const products = JSON.parse(data);
      return products;
    } catch (error) {
      // 如果文件不存在，返回空数组
      console.log('商品数据文件不存在，返回空数组');
      return [];
    }
  }

  // 根据ID获取商品
  async getProductById(id: string): Promise<Product | null> {
    const products = await this.getAllProducts();
    return products.find(p => p.id === id) || null;
  }

  // 根据分类获取商品
  async getProductsByCategory(category: string): Promise<Product[]> {
    const products = await this.getAllProducts();
    return products.filter(p => p.category === category);
  }

  // 搜索商品
  async searchProducts(query: string): Promise<Product[]> {
    const products = await this.getAllProducts();
    const lowerQuery = query.toLowerCase();

    return products.filter(p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description1.toLowerCase().includes(lowerQuery) ||
      (p.description2 && p.description2.toLowerCase().includes(lowerQuery))
    );
  }

  // 创建商品
  async createProduct(product: Omit<Product, 'createdAt' | 'updatedAt'>): Promise<boolean> {
    try {
      const products = await this.getAllProducts();

      // 检查ID是否已存在
      if (products.find(p => p.id === product.id)) {
        throw new Error(`商品ID ${product.id} 已存在`);
      }

      const newProduct = {
        ...product,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      products.push(newProduct);
      await this.saveProducts(products);

      return true;
    } catch (error) {
      console.error('创建商品失败:', error);
      return false;
    }
  }

  // 更新商品
  async updateProduct(id: string, updates: Partial<Product>): Promise<boolean> {
    try {
      const products = await this.getAllProducts();
      const index = products.findIndex(p => p.id === id);

      if (index === -1) {
        throw new Error(`商品ID ${id} 不存在`);
      }

      // 更新商品信息
      products[index] = {
        ...products[index],
        ...updates,
        id: products[index].id, // 保持ID不变
        createdAt: products[index].createdAt, // 保持创建时间不变
        updatedAt: new Date().toISOString()
      };

      await this.saveProducts(products);
      return true;
    } catch (error) {
      console.error('更新商品失败:', error);
      return false;
    }
  }

  // 删除商品
  async deleteProduct(id: string): Promise<boolean> {
    try {
      const products = await this.getAllProducts();
      const filteredProducts = products.filter(p => p.id !== id);

      if (filteredProducts.length === products.length) {
        throw new Error(`商品ID ${id} 不存在`);
      }

      await this.saveProducts(filteredProducts);
      return true;
    } catch (error) {
      console.error('删除商品失败:', error);
      return false;
    }
  }

  // 批量导入商品
  async importProducts(products: Omit<Product, 'createdAt' | 'updatedAt'>[]): Promise<{ success: number; failed: number }> {
    let success = 0;
    let failed = 0;

    for (const product of products) {
      try {
        await this.createProduct(product);
        success++;
      } catch (error) {
        console.error(`导入商品 ${product.id} 失败:`, error);
        failed++;
      }
    }

    return { success, failed };
  }

  // 保存商品到文件
  private async saveProducts(products: Product[]): Promise<void> {
    // 确保data目录存在
    const dataDir = join(process.cwd(), 'data');
    try {
      await fs.mkdir(dataDir, { recursive: true });
    } catch (error) {
      // 目录可能已存在，忽略错误
    }

    // 保存商品数据
    await fs.writeFile(
      this.dataFilePath,
      JSON.stringify(products, null, 2),
      'utf-8'
    );
  }

  // 获取分类统计
  async getCategoryStats(): Promise<{ category: string; count: number }[]> {
    const products = await this.getAllProducts();
    const stats: Record<string, number> = {};

    products.forEach(product => {
      stats[product.category] = (stats[product.category] || 0) + 1;
    });

    return Object.entries(stats)
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);
  }
}

// 导出单例实例
export const productManager = new ProductManager();
