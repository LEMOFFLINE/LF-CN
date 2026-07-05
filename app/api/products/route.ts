import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { productManager } from '@/lib/product-manager';
import { productDirectoryManager } from '@/lib/product-directory-manager';
import type { Prisma } from '@prisma/client';
import {
  ALLOWED_CATEGORIES,
  isSafeProductId,
  requireAdmin,
  requireTrustedOrigin
} from '@/lib/security';
import { getAdminFromRequest } from '@/lib/auth';

type InputImage = {
  type: string;
  category?: string | null;
  url: string;
  alt?: string | null;
  sortOrder?: number;
  isActive?: boolean;
};

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
};

function productJson(data: unknown, init?: ResponseInit) {
  return NextResponse.json(data, {
    ...init,
    headers: {
      ...NO_STORE_HEADERS,
      ...init?.headers
    }
  });
}

function text(value: unknown, maxLength = 500): string | undefined {
  if (typeof value !== 'string') return undefined;
  const normalized = value.trim();
  return normalized ? normalized.slice(0, maxLength) : undefined;
}

function optionalText(value: unknown, maxLength = 1000): string | null | undefined {
  if (value === null || value === '') return null;
  return text(value, maxLength);
}

function finiteNumber(value: unknown): number | undefined {
  const number = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(number) ? number : undefined;
}

function finiteInteger(value: unknown): number | undefined {
  const number = finiteNumber(value);
  return number !== undefined && Number.isInteger(number) ? number : undefined;
}

function buildImages(product: Record<string, unknown>): InputImage[] {
  const result: InputImage[] = [];
  const mainImage = text(product.mainImage, 500);
  if (mainImage) {
    result.push({
      type: 'main',
      url: mainImage,
      alt: `${text(product.name, 120) || '商品'} 主图`,
      sortOrder: 0
    });
  }

  if (Array.isArray(product.showcaseImages)) {
    product.showcaseImages.slice(0, 20).forEach((value, index) => {
      const url = text(value, 500);
      if (url) {
        result.push({
          type: 'detail',
          url,
          alt: `${text(product.name, 120) || '商品'} 详情图 ${index + 1}`,
          sortOrder: index + 1
        });
      }
    });
  }

  if (Array.isArray(product.colorImages)) {
    product.colorImages.slice(0, 20).forEach((value, index) => {
      if (!value || typeof value !== 'object') return;
      const item = value as Record<string, unknown>;
      const url = text(item.image, 500);
      if (!url) return;
      result.push({
        type: 'color',
        category: text(item.color, 60) || `颜色${index + 1}`,
        url,
        alt: `${text(product.name, 120) || '商品'} ${text(item.color, 60) || ''}`.trim(),
        sortOrder: index
      });
    });
  }

  return result;
}

function buildProductData(
  product: Record<string, unknown>,
  partial = false
): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  const assign = (key: string, value: unknown) => {
    if (value !== undefined) data[key] = value;
  };

  assign('oldProductId', optionalText(product.oldProductId, 64));
  assign('name', text(product.name, 120));
  assign('description1', text(product.description1, 2000));
  assign('description2', optionalText(product.description2, 4000));
  assign('materials', product.materials);
  assign('price', finiteNumber(product.price));
  assign('year', finiteInteger(product.year));
  assign('category', text(product.category, 40));
  assign('series', text(product.series, 80));
  assign('tier', text(product.tier, 40));
  assign('specifications', product.specifications);
  assign('scenarios', product.scenarios);
  assign('customization', product.customization);
  assign('moq', finiteInteger(product.moq));
  assign('deliveryTime', optionalText(product.deliveryTime, 120));
  assign('inStock', typeof product.inStock === 'boolean' ? product.inStock : undefined);

  if (!partial) {
    data.year ??= new Date().getFullYear();
    data.materials ??= {};
    data.specifications ??= {};
    data.scenarios ??= [];
    data.customization ??= {};
    data.moq ??= 10;
    data.inStock ??= true;
  }

  return data;
}

function validateProduct(product: Record<string, unknown>, partial = false): string | null {
  if (!partial && !isSafeProductId(product.productId)) {
    return '商品编号只能包含字母、数字、下划线和连字符，最长 64 位';
  }

  const category = product.category;
  if (category !== undefined && (
    typeof category !== 'string' ||
    !ALLOWED_CATEGORIES.has(category)
  )) {
    return '商品分类无效';
  }

  if (!partial) {
    for (const field of ['name', 'description1', 'category', 'series', 'tier']) {
      if (!text(product[field])) return `缺少必填字段: ${field}`;
    }
  }

  if (product.price !== undefined) {
    const price = finiteNumber(product.price);
    if (price === undefined || price < 0 || price > 1_000_000) return '商品价格无效';
  } else if (!partial) {
    return '缺少必填字段: price';
  }

  if (product.moq !== undefined) {
    const moq = finiteInteger(product.moq);
    if (moq === undefined || moq < 1 || moq > 1_000_000) return '起订量无效';
  }

  if (product.year !== undefined) {
    const year = finiteInteger(product.year);
    if (year === undefined || year < 2000 || year > 2100) return '年份无效';
  }

  return null;
}

function summarizeProducts(products: Awaited<ReturnType<typeof productManager.getAllProducts>>) {
  return products.map(product => {
    const {
      images,
      mainImages,
      detailImages,
      showcaseImages,
      colorImages,
      ...summary
    } = product;
    return summary;
  });
}

export async function GET(request: NextRequest) {
  try {
    const category = request.nextUrl.searchParams.get('category');
    const search = request.nextUrl.searchParams.get('search');
    const id = request.nextUrl.searchParams.get('id');
    const includeImages = request.nextUrl.searchParams.get('includeImages') === '1' &&
      Boolean(getAdminFromRequest(request));

    if (id) {
      if (!isSafeProductId(id)) {
        return productJson({ error: '商品编号无效' }, { status: 400 });
      }
      const product = await productManager.getProductById(id);
      return product
        ? productJson(product)
        : productJson({ error: '商品不存在' }, { status: 404 });
    }

    if (category) {
      if (!ALLOWED_CATEGORIES.has(category)) {
        return productJson({ error: '商品分类无效' }, { status: 400 });
      }
      const products = await productManager.getProductsByCategory(category);
      return productJson(includeImages ? products : summarizeProducts(products));
    }

    if (search) {
      const products = await productManager.searchProducts(search.trim().slice(0, 100));
      return productJson(includeImages ? products : summarizeProducts(products));
    }

    const products = await productManager.getAllProducts();
    return productJson(includeImages ? products : summarizeProducts(products));
  } catch (error) {
    console.error('获取商品失败:', error);
    return productJson({ error: '获取商品失败' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const invalidOrigin = requireTrustedOrigin(request);
  if (invalidOrigin) return invalidOrigin;

  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  let product: Record<string, unknown> | null = null;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ error: '商品数据格式无效' }, { status: 400 });
    }
    product = parsed as Record<string, unknown>;
    const validationError = validateProduct(product);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const productId = product.productId as string;
    const category = product.category as string;
    const existing = await prisma.product.findUnique({ where: { productId } });
    if (existing) {
      return NextResponse.json({ error: '商品编号已存在' }, { status: 409 });
    }

    productDirectoryManager.createProductDirectory(category, productId);
    const images = buildImages(product);
    const productData = buildProductData(product);

    const created = await prisma.product.create({
      data: {
        productId,
        name: productData.name as string,
        description1: productData.description1 as string,
        description2: productData.description2 as string | null | undefined,
        materials: productData.materials as Prisma.InputJsonValue,
        price: productData.price as number,
        year: productData.year as number,
        category: productData.category as string,
        series: productData.series as string,
        tier: productData.tier as string,
        specifications: productData.specifications as Prisma.InputJsonValue,
        scenarios: productData.scenarios as Prisma.InputJsonValue,
        customization: productData.customization as Prisma.InputJsonValue,
        moq: productData.moq as number,
        deliveryTime: productData.deliveryTime as string | null | undefined,
        inStock: productData.inStock as boolean,
        oldProductId: productData.oldProductId as string | null | undefined,
        images: { create: images }
      },
      include: { images: true }
    });

    return NextResponse.json(
      { success: true, message: '商品创建成功', product: created },
      { status: 201 }
    );
  } catch (error) {
    console.error('创建商品失败:', error);
    return NextResponse.json({ error: '商品创建失败' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const invalidOrigin = requireTrustedOrigin(request);
  if (invalidOrigin) return invalidOrigin;

  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const id = request.nextUrl.searchParams.get('id');
    if (!isSafeProductId(id)) {
      return NextResponse.json({ error: '商品编号无效' }, { status: 400 });
    }

    const updates = await request.json() as Record<string, unknown>;
    const validationError = validateProduct(updates, true);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const existing = await prisma.product.findUnique({
      where: { productId: id },
      include: { images: true }
    });
    if (!existing) {
      return NextResponse.json({ error: '商品不存在' }, { status: 404 });
    }

    if (
      typeof updates.category === 'string' &&
      updates.category !== existing.category
    ) {
      const moved = productDirectoryManager.moveProductDirectory({
        oldCategory: existing.category,
        newCategory: updates.category,
        productId: existing.productId
      });
      if (!moved.success) {
        return NextResponse.json({ error: moved.error || '移动商品目录失败' }, { status: 500 });
      }
    }

    const includesImageFields = ['mainImage', 'showcaseImages', 'colorImages']
      .some(field => Object.hasOwn(updates, field));

    const updateData = buildProductData(updates, true) as Prisma.ProductUpdateInput;
    const updated = await prisma.product.update({
      where: { productId: id },
      data: {
        ...updateData,
        ...(includesImageFields
          ? {
              images: {
                deleteMany: {},
                create: buildImages(updates)
              }
            }
          : {})
      },
      include: { images: true }
    });

    return NextResponse.json({
      success: true,
      message: '商品更新成功',
      product: updated
    });
  } catch (error) {
    console.error('更新商品失败:', error);
    return NextResponse.json({ error: '商品更新失败' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const invalidOrigin = requireTrustedOrigin(request);
  if (invalidOrigin) return invalidOrigin;

  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const id = request.nextUrl.searchParams.get('id');
    if (!isSafeProductId(id)) {
      return NextResponse.json({ error: '商品编号无效' }, { status: 400 });
    }

    const product = await prisma.product.findUnique({ where: { productId: id } });
    if (!product) {
      return NextResponse.json({ error: '商品不存在' }, { status: 404 });
    }

    const directoryResult = productDirectoryManager.deleteProductDirectory(
      product.category,
      product.productId
    );
    if (!directoryResult.success) {
      return NextResponse.json(
        { error: directoryResult.error || '删除商品文件失败' },
        { status: 500 }
      );
    }

    await prisma.product.delete({ where: { productId: id } });
    return NextResponse.json({
      success: true,
      message: '商品删除成功',
      freedSpace: `${Math.round((directoryResult.freedSpace || 0) / 1024)} KB`
    });
  } catch (error) {
    console.error('删除商品失败:', error);
    return NextResponse.json({ error: '商品删除失败' }, { status: 500 });
  }
}
