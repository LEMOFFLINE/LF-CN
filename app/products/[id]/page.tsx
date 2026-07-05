import { notFound } from 'next/navigation';
import { productManager } from '@/lib/product-manager';
import ProductDetailClient from './product-detail-client';

interface ProductDetail {
  id: string;
  productId: string;
  name: string;
  description1: string;
  description2?: string;
  materials?: Record<string, any>;
  price: number;
  year: number;
  mainImage?: string;
  mainImages?: string[];
  detailImages?: string[];
  showcaseImages?: string[];
  colorImages?: Array<{ color: string; image: string }>;
  category: string;
  series: string;
  tier: string;
  specifications?: Record<string, any>;
  scenarios?: string[];
  customization?: Record<string, any>;
  moq: number;
  deliveryTime?: string;
  inStock: boolean;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await productManager.getProductById(id);

  if (!product) {
    return {
      title: '产品未找到 - 领峰服装',
    };
  }

  return {
    title: `${product.name} - 领峰服装`,
    description: product.description1,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // 验证ID参数
  if (!id || id === 'undefined') {
    console.error('Invalid product ID:', id);
    notFound();
  }

  const product = await productManager.getProductById(id);

  if (!product) {
    console.error('Product not found for ID:', id);
    notFound();
  }

  // 处理 null 值，确保类型兼容
  const productDetail: ProductDetail = {
    id: product.id,
    productId: product.productId,
    name: product.name,
    description1: product.description1,
    description2: product.description2 ?? undefined,
    materials: product.materials ?? undefined,
    price: product.price,
    year: product.year,
    mainImage: product.mainImage ?? undefined,
    mainImages: product.mainImages ?? [],
    detailImages: product.detailImages ?? [],
    showcaseImages: product.showcaseImages ?? undefined,
    colorImages: product.colorImages ?? undefined,
    category: product.category,
    series: product.series,
    tier: product.tier,
    specifications: product.specifications ?? undefined,
    scenarios: Array.isArray(product.scenarios) ? product.scenarios : undefined,
    customization: product.customization ?? undefined,
    moq: product.moq,
    deliveryTime: product.deliveryTime ?? undefined,
    inStock: product.inStock
  };

  return <ProductDetailClient product={productDetail} />;
}
