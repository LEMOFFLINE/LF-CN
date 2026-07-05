import Image from 'next/image';
import Link from 'next/link';
import { Product, getMainImage } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

const categoryNames: Record<string, string> = {
  tshirt: 'T恤',
  polo: 'POLO衫',
  hoodie: '卫衣',
  outerwear: '外套',
  workwear: '工装',
  'workwear-set': '工作服套装',
  protection: '防护服'
};

export default function ProductCard({ product }: ProductCardProps) {
  const displayImage = getMainImage(product);
  if (!product.productId) return null;

  return (
    <Link
      href={`/products/${product.productId}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,35,65,0.06)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_48px_rgba(15,70,120,0.13)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {displayImage ? (
          <Image
            src={displayImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            暂无产品图片
          </div>
        )}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-700 shadow-sm backdrop-blur">
            {categoryNames[product.category] || '职业装'}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold shadow-sm ${
              product.inStock
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-700 text-white'
            }`}
          >
            {product.inStock ? '现货' : '可预订'}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-lg font-extrabold text-[#0b2344] transition-colors group-hover:text-blue-700">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
          {product.description1}
        </p>
        <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <div className="text-xs text-slate-400">参考起订价</div>
            <div className="mt-1 text-2xl font-black text-[#0b2344]">
              <span className="text-base">¥</span>{product.price}
              <span className="ml-1 text-xs font-medium text-slate-400">起</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400">起订量</div>
            <div className="mt-1 text-sm font-bold text-slate-700">{product.moq} 件</div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm font-bold text-blue-700">
          查看产品详情
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </div>
      </div>
    </Link>
  );
}
