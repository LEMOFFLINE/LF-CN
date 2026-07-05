import Link from 'next/link';
import ProductCard from './ProductCard';
import { Product } from '@/types/product';

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/products`, { cache: 'no-store' });
    if (!response.ok) return [];
    const products = await response.json();
    return products.filter((product: Product) => product.inStock).slice(0, 8);
  } catch {
    return [];
  }
}

export default async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <section className="section-shell bg-[#f7f9fc]">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-label">Product collection</span>
            <h2 className="section-title mt-4">稳定交付的核心产品系列</h2>
            <p className="section-copy mt-4">
              覆盖日常工装、POLO衫、T恤及企业形象服，支持面料、颜色、版型与标识定制。
            </p>
          </div>
          <Link href="/products" className="hidden font-bold text-blue-700 md:inline-flex">
            查看全部 138 款产品 →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-9 text-center md:hidden">
          <Link href="/products" className="button-primary">
            查看全部产品
          </Link>
        </div>
      </div>
    </section>
  );
}
