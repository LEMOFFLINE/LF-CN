import fs from 'fs';
import path from 'path';
import { PRODUCT_IMAGE_STORAGE_DIR, PRODUCT_LEGACY_STORAGE_DIR } from './config';
import { ALLOWED_CATEGORIES, isSafeProductId } from './security';

interface DirectoryMoveResult {
  success: boolean;
  oldPath?: string;
  newPath?: string;
  error?: string;
}

interface CategoryChange {
  oldCategory: string;
  newCategory: string;
  productId: string;
}

export class ProductDirectoryManager {
  private readonly basePath: string;
  private readonly imageBasePath: string;

  constructor() {
    this.basePath = PRODUCT_LEGACY_STORAGE_DIR;
    // 实际产品图片存放路径（与 IMAGE_BASE_URL 对应）
    this.imageBasePath = PRODUCT_IMAGE_STORAGE_DIR;
  }

  /**
   * 创建产品目录结构
   */
  createProductDirectory(category: string, productId: string): string {
    this.assertSafePathParts(category, productId);
    const categoryCode = this.getCategoryCode(category);
    const productPath = path.join(this.basePath, categoryCode, productId);

    try {
      // 创建主目录
      if (!fs.existsSync(productPath)) {
        fs.mkdirSync(productPath, { recursive: true });
      }

      // 创建子目录
      const showcasesDir = path.join(productPath, 'showcases');
      const colorsDir = path.join(productPath, 'colors');

      if (!fs.existsSync(showcasesDir)) {
        fs.mkdirSync(showcasesDir, { recursive: true });
      }

      if (!fs.existsSync(colorsDir)) {
        fs.mkdirSync(colorsDir, { recursive: true });
      }

      console.log(`✓ 创建产品目录: ${categoryCode}/${productId}`);
      return productPath;
    } catch (error) {
      console.error(`✗ 创建目录失败:`, error);
      throw new Error(`创建产品目录失败: ${error}`);
    }
  }

  /**
   * 删除产品目录及其所有内容
   */
  deleteProductDirectory(category: string, productId: string): { success: boolean; freedSpace?: number; error?: string } {
    try {
      this.assertSafePathParts(category, productId);
    } catch (error) {
      return { success: false, error: String(error) };
    }
    const categoryCode = this.getCategoryCode(category);
    const productPath = path.join(this.basePath, categoryCode, productId);

    // 实际产品图片路径（在 LF-Profucts/2026-summer/{productId}/）
    const actualImagePath = path.join(this.imageBasePath, productId);

    try {
      let totalFreedSpace = 0;

      // 1. 删除旧的 products 目录结构（如果存在）
      if (fs.existsSync(productPath)) {
        const size = this.getDirectorySize(productPath);
        totalFreedSpace += size;
        fs.rmSync(productPath, { recursive: true, force: true });
        console.log(`✓ 删除旧目录: ${categoryCode}/${productId}`);
        this.cleanupEmptyCategoryDirectory(categoryCode);
      }

      // 2. 删除实际的产品图片目录（主要位置）
      if (fs.existsSync(actualImagePath)) {
        const imageSize = this.getDirectorySize(actualImagePath);
        totalFreedSpace += imageSize;
        fs.rmSync(actualImagePath, { recursive: true, force: true });
        console.log(`✓ 删除产品图片: ${productId}/ (释放 ${this.formatBytes(imageSize)})`);
      }

      if (totalFreedSpace > 0) {
        console.log(`✓ 删除产品目录: ${categoryCode}/${productId} (总计释放 ${this.formatBytes(totalFreedSpace)})`);
      } else {
        console.log(`⚠️  产品 ${productId} 没有找到可删除的图片文件`);
      }

      return { success: true, freedSpace: totalFreedSpace };
    } catch (error) {
      console.error(`✗ 删除目录失败:`, error);
      return { success: false, error: `删除目录失败: ${error}` };
    }
  }

  /**
   * 更换产品分类时移动目录
   */
  moveProductDirectory(categoryChange: CategoryChange): DirectoryMoveResult {
    const { oldCategory, newCategory, productId } = categoryChange;
    try {
      this.assertSafePathParts(oldCategory, productId);
      this.assertSafePathParts(newCategory, productId);
    } catch (error) {
      return { success: false, error: String(error) };
    }
    const oldCategoryCode = this.getCategoryCode(oldCategory);
    const newCategoryCode = this.getCategoryCode(newCategory);

    const oldPath = path.join(this.basePath, oldCategoryCode, productId);
    const newPath = path.join(this.basePath, newCategoryCode, productId);

    try {
      // 如果源目录不存在，只创建新目录
      if (!fs.existsSync(oldPath)) {
        console.log(`⚠️  源目录不存在，创建新目录: ${newCategoryCode}/${productId}`);
        this.createProductDirectory(newCategory, productId);
        return { success: true, newPath };
      }

      // 如果分类没有变化，不需要移动
      if (oldCategoryCode === newCategoryCode) {
        return { success: true, oldPath, newPath };
      }

      // 创建目标分类目录（如果不存在）
      const targetCategoryDir = path.join(this.basePath, newCategoryCode);
      if (!fs.existsSync(targetCategoryDir)) {
        fs.mkdirSync(targetCategoryDir, { recursive: true });
      }

      // 如果目标目录已存在，先删除
      if (fs.existsSync(newPath)) {
        fs.rmSync(newPath, { recursive: true, force: true });
      }

      // 移动目录
      fs.renameSync(oldPath, newPath);

      console.log(`✓ 移动产品目录: ${oldCategoryCode}/${productId} -> ${newCategoryCode}/${productId}`);

      // 清理空的分类目录
      this.cleanupEmptyCategoryDirectory(oldCategoryCode);

      return { success: true, oldPath, newPath };
    } catch (error) {
      console.error(`✗ 移动目录失败:`, error);
      return { success: false, error: `移动目录失败: ${error}` };
    }
  }

  /**
   * 批量更换产品分类
   */
  batchMoveProductDirectories(categoryChanges: CategoryChange[]): DirectoryMoveResult[] {
    return categoryChanges.map(change => this.moveProductDirectory(change));
  }

  /**
   * 更新产品图片路径
   */
  updateImagePaths(oldCategory: string, newCategory: string, productId: string): {
    mainImage: string;
    showcaseImages: string[];
    colorImages: Array<{ color: string; image: string }>;
  } {
    const oldCategoryCode = this.getCategoryCode(oldCategory);
    const newCategoryCode = this.getCategoryCode(newCategory);

    return {
      mainImage: `/products/${newCategoryCode}/${productId}/main.png`,
      showcaseImages: [], // 需要从实际文件重新扫描
      colorImages: []     // 需要从实际文件重新扫描
    };
  }

  /**
   * 扫描产品目录中的实际图片文件
   */
  scanProductImages(category: string, productId: string): {
    mainImage: string | null;
    showcaseImages: string[];
    colorImages: Array<{ color: string; image: string }>;
  } {
    const categoryCode = this.getCategoryCode(category);
    const productPath = path.join(this.basePath, categoryCode, productId);

    const result = {
      mainImage: null as string | null,
      showcaseImages: [] as string[],
      colorImages: [] as Array<{ color: string; image: string }>
    };

    if (!fs.existsSync(productPath)) {
      return result;
    }

    try {
      // 检查主图
      const mainPath = path.join(productPath, 'main.png');
      if (fs.existsSync(mainPath)) {
        result.mainImage = `/products/${categoryCode}/${productId}/main.png`;
      }

      // 扫描showcases目录
      const showcasesDir = path.join(productPath, 'showcases');
      if (fs.existsSync(showcasesDir)) {
        const files = fs.readdirSync(showcasesDir)
          .filter(file => file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg'))
          .sort();

        result.showcaseImages = files.map(file =>
          `/products/${categoryCode}/${productId}/showcases/${file}`
        );
      }

      // 扫描colors目录
      const colorsDir = path.join(productPath, 'colors');
      if (fs.existsSync(colorsDir)) {
        const files = fs.readdirSync(colorsDir)
          .filter(file => file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg'));

        result.colorImages = files.map(file => ({
          color: path.parse(file).name, // 使用文件名（不含扩展名）作为颜色名
          image: `/products/${categoryCode}/${productId}/colors/${file}`
        }));
      }
    } catch (error) {
      console.error(`扫描产品图片失败:`, error);
    }

    return result;
  }

  /**
   * 清理空的分类目录
   */
  private cleanupEmptyCategoryDirectory(categoryCode: string): void {
    const categoryPath = path.join(this.basePath, categoryCode);

    try {
      if (fs.existsSync(categoryPath)) {
        const files = fs.readdirSync(categoryPath);
        if (files.length === 0) {
          fs.rmSync(categoryPath, { recursive: true, force: true });
          console.log(`✓ 删除空的分类目录: ${categoryCode}`);
        }
      }
    } catch (error) {
      console.error(`清理分类目录失败:`, error);
    }
  }

  /**
   * 计算目录大小
   */
  private getDirectorySize(dirPath: string): number {
    let totalSize = 0;

    try {
      const files = fs.readdirSync(dirPath);

      for (const file of files) {
        const filePath = path.join(dirPath, file);
        const stats = fs.statSync(filePath);

        if (stats.isDirectory()) {
          totalSize += this.getDirectorySize(filePath);
        } else {
          totalSize += stats.size;
        }
      }
    } catch (error) {
      console.error(`计算目录大小失败:`, error);
    }

    return totalSize;
  }

  /**
   * 格式化字节数
   */
  private formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * 获取分类代码
   */
  private getCategoryCode(category: string): string {
    const categoryMap: Record<string, string> = {
      'tshirt': 'TSH',
      'polo': 'POLO',
      'hoodie': 'HOODIE',
      'outerwear': 'OUTER',
      'workwear': 'WORK',
      'workwear-set': 'WORKSET',
      'protection': 'PROTECT',
      'education': 'EDU'
    };
    return categoryMap[category] || 'OTHER';
  }

  private assertSafePathParts(category: string, productId: string): void {
    if (!ALLOWED_CATEGORIES.has(category) || !isSafeProductId(productId)) {
      throw new Error('Invalid product path');
    }
  }
}

// 导出单例
export const productDirectoryManager = new ProductDirectoryManager();
