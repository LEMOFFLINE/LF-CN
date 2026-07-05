'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';

interface ProductDetail {
  id: string;
  productId: string;
  name: string;
  description1: string;
  description2?: string;
  materials?: Record<string, unknown>;
  price: number;
  mainImage?: string;
  mainImages?: string[];
  detailImages?: string[];
  colorImages?: Array<{ color: string; image: string }>;
  category: string;
  series: string;
  tier: string;
  specifications?: Record<string, unknown>;
  scenarios?: string[];
  customization?: Record<string, unknown>;
  moq: number;
  deliveryTime?: string;
  inStock: boolean;
}

export default function ProductDetailClient({ product }: { product: ProductDetail }) {
  const images = useMemo(
    () => [...new Set([...(product.mainImages || []), product.mainImage].filter(Boolean) as string[])],
    [product.mainImages, product.mainImage]
  );
  const [selectedImage, setSelectedImage] = useState(images[0]);

  const material = typeof product.materials?.main === 'string'
    ? product.materials.main
    : '面料可按使用场景定制';
  const sizes = Array.isArray(product.specifications?.sizes)
    ? (product.specifications.sizes as string[]).join('、')
    : '支持多尺码配码';
  const customizations = Object.entries(product.customization || {})
    .filter(([, enabled]) => Boolean(enabled))
    .map(([key]) => ({
      logo: 'Logo 定制',
      embroidery: '刺绣工艺',
      printing: '印花工艺',
      design: '版型设计',
      customMaterials: '面料定制'
    }[key] || key));

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-24 lg:pb-0">
      <div className="border-b border-slate-200 bg-white">
        <nav className="container-shell flex gap-2 overflow-hidden py-4 text-sm text-slate-500" aria-label="面包屑">
          <Link href="/" className="hover:text-blue-700">首页</Link><span>/</span>
          <Link href="/products" className="hover:text-blue-700">产品中心</Link><span>/</span>
          <span className="truncate font-semibold text-slate-800">{product.name}</span>
        </nav>
      </div>

      <div className="container-shell py-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              {selectedImage ? (
                <Image src={selectedImage} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-contain p-2" />
              ) : (
                <div className="flex h-full items-center justify-center text-slate-400">暂无产品图片</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {images.map(image => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    className={`relative h-20 w-20 flex-none overflow-hidden rounded-xl border-2 bg-white ${
                      selectedImage === image ? 'border-blue-500' : 'border-transparent'
                    }`}
                  >
                    <Image src={image} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="surface-card p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${product.inStock ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                  {product.inStock ? '现货供应' : '可预订生产'}
                </span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">编号 {product.productId}</span>
              </div>
              <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-[#0b2344]">{product.name}</h1>
              <p className="mt-4 leading-7 text-slate-600">{product.description1}</p>

              <div className="mt-7 rounded-2xl bg-[#f1f8ff] p-5">
                <div className="text-sm text-slate-500">参考起订价</div>
                <div className="mt-1 text-4xl font-black text-[#0b2344]"><span className="text-xl">¥</span>{product.price}<span className="ml-2 text-sm font-semibold text-slate-500">起</span></div>
                <p className="mt-2 text-xs leading-5 text-slate-500">实际价格根据面料、工艺、数量与交期核算。</p>
              </div>

              <dl className="mt-6 divide-y divide-slate-100 text-sm">
                <div className="flex justify-between gap-5 py-4"><dt className="text-slate-500">起订数量</dt><dd className="text-right font-bold text-slate-800">{product.moq} 件</dd></div>
                <div className="flex justify-between gap-5 py-4"><dt className="text-slate-500">参考交期</dt><dd className="text-right font-bold text-slate-800">{product.deliveryTime || '根据订单确认'}</dd></div>
                <div className="flex justify-between gap-5 py-4"><dt className="text-slate-500">主要面料</dt><dd className="max-w-[65%] text-right font-bold text-slate-800">{material}</dd></div>
                <div className="flex justify-between gap-5 py-4"><dt className="text-slate-500">尺码范围</dt><dd className="max-w-[65%] text-right font-bold text-slate-800">{sizes}</dd></div>
              </dl>

              {customizations.length > 0 && (
                <div className="mt-5">
                  <div className="text-sm font-bold text-slate-800">可选定制服务</div>
                  <div className="mt-3 flex flex-wrap gap-2">{customizations.map(item => <span key={item} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">{item}</span>)}</div>
                </div>
              )}

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <Link href="/quote" className="button-primary">获取产品报价</Link>
                <Link href="/contact" className="flex min-h-12 items-center justify-center rounded-xl border border-slate-300 px-5 font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-700">联系专业顾问</Link>
              </div>
              <p className="mt-4 text-center text-xs text-slate-400">支持样衣确认 · 企业标识定制 · 批量配码</p>
            </div>
          </aside>
        </div>

        {(product.description2 || (product.scenarios && product.scenarios.length > 0)) && (
          <section className="surface-card mt-10 p-6 sm:p-9">
            <h2 className="text-2xl font-black text-[#0b2344]">产品说明</h2>
            {product.description2 && <p className="mt-4 whitespace-pre-line leading-8 text-slate-600">{product.description2}</p>}
            {product.scenarios && product.scenarios.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2">{product.scenarios.map(item => <span key={item} className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">{item}</span>)}</div>
            )}
          </section>
        )}

        {product.detailImages && product.detailImages.length > 0 && (
          <section className="mt-12">
            <div className="mb-6 text-center"><span className="section-label">Product details</span><h2 className="section-title mt-3">产品细节展示</h2></div>
            <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white">
              {product.detailImages.map((image, index) => <Image key={image} src={image} alt={`${product.name} 详情图 ${index + 1}`} width={1200} height={900} className="h-auto w-full" />)}
            </div>
          </section>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-3 lg:hidden">
        <Link href="/contact" className="flex items-center justify-center rounded-xl border border-slate-300 font-bold text-slate-700">联系顾问</Link>
        <Link href="/quote" className="button-primary">获取报价</Link>
      </div>
    </div>
  );
}
