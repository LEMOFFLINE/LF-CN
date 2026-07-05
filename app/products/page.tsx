'use client';

import { useEffect, useMemo, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import PageHero from '@/components/PageHero';
import { Product, ProductCategory } from '@/types/product';

const categories: Array<{ id: ProductCategory | 'all'; name: string }> = [
  { id: 'all', name: '全部产品' },
  { id: 'polo', name: 'POLO衫' },
  { id: 'workwear', name: '工装' },
  { id: 'tshirt', name: 'T恤' },
  { id: 'outerwear', name: '外套' },
  { id: 'hoodie', name: '卫衣' },
  { id: 'workwear-set', name: '工作服套装' },
  { id: 'protection', name: '防护服' }
];

const tierNames: Record<string, string> = {
  economy: '基础款',
  quality: '品质款',
  premium: '高端款'
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'all'>(() => {
    if (typeof window === 'undefined') return 'all';
    const value = new URLSearchParams(window.location.search).get('category');
    return categories.some(item => item.id === value)
      ? value as ProductCategory
      : 'all';
  });
  const [tier, setTier] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const [visibleCount, setVisibleCount] = useState(24);

  useEffect(() => {
    fetch(`/api/products?t=${Date.now()}`, { cache: 'no-store' })
      .then(response => {
        if (!response.ok) throw new Error('产品加载失败');
        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error('产品数据格式异常');
        setProducts(data);
      })
      .catch(error => {
        console.error('产品加载失败:', error);
        setErrorMessage(error instanceof Error ? error.message : '产品加载失败');
      })
      .finally(() => setLoading(false));
  }, []);

  const categoryCounts = useMemo(() => {
    return products.reduce<Record<string, number>>((result, product) => {
      result[product.category] = (result[product.category] || 0) + 1;
      return result;
    }, {});
  }, [products]);

  const visibleCategories = categories.filter(
    item => item.id === 'all' || categoryCounts[item.id]
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = products.filter(product => {
      const matchesCategory = category === 'all' || product.category === category;
      const matchesTier = tier === 'all' || product.tier === tier;
      const matchesQuery = !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.productId.toLowerCase().includes(normalizedQuery) ||
        product.description1.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesTier && matchesQuery;
    });

    if (sort === 'price-asc') return [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...result].sort((a, b) => b.price - a.price);
    if (sort === 'newest') return [...result].sort((a, b) => b.year - a.year);
    return result;
  }, [products, category, tier, query, sort]);

  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <PageHero
        label="Product center"
        title="产品中心"
        description="从标准现货到企业定制，快速查找适合岗位、预算与使用场景的产品。"
        image="/heropage3.jpg"
        imageOpacity="opacity-30"
      >
        <div className="mt-8 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/15 text-center">
          <div className="bg-white/5 p-4"><strong className="block text-2xl">{products.length}</strong><span className="text-xs text-slate-300">产品款式</span></div>
          <div className="bg-white/5 p-4"><strong className="block text-2xl">{visibleCategories.length - 1}</strong><span className="text-xs text-slate-300">有效分类</span></div>
          <div className="bg-white/5 p-4"><strong className="block text-2xl">50件</strong><span className="text-xs text-slate-300">常规起订</span></div>
        </div>
      </PageHero>

      <div className="container-shell py-8 sm:py-12">
        <div className="surface-card sticky top-[88px] z-20 p-4 sm:p-5">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
            <label className="relative block">
              <span className="sr-only">搜索产品</span>
              <svg className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <input
                value={query}
                onChange={event => { setQuery(event.target.value); setVisibleCount(24); }}
                placeholder="搜索产品名称或编号"
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
              />
            </label>
            <select value={tier} onChange={event => { setTier(event.target.value); setVisibleCount(24); }} className="h-12 rounded-xl border border-slate-200 bg-white px-4 font-semibold text-slate-700">
              <option value="all">全部档次</option>
              {Object.entries(tierNames).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
            <select value={sort} onChange={event => { setSort(event.target.value); setVisibleCount(24); }} className="h-12 rounded-xl border border-slate-200 bg-white px-4 font-semibold text-slate-700">
              <option value="default">默认排序</option>
              <option value="newest">新品优先</option>
              <option value="price-asc">价格从低到高</option>
              <option value="price-desc">价格从高到低</option>
            </select>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {visibleCategories.map(item => {
              const count = item.id === 'all' ? products.length : categoryCounts[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setCategory(item.id); setVisibleCount(24); }}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${
                    category === item.id
                      ? 'bg-[#1677c8] text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {item.name} <span className="ml-1 opacity-70">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#0b2344]">
              {categories.find(item => item.id === category)?.name}
            </h2>
            <p className="mt-1 text-sm text-slate-500">找到 {filteredProducts.length} 款产品</p>
          </div>
          {(query || category !== 'all' || tier !== 'all') && (
            <button type="button" onClick={() => { setQuery(''); setCategory('all'); setTier('all'); setVisibleCount(24); }} className="text-sm font-bold text-blue-700">
              清除筛选
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <div key={index} className="h-[430px] animate-pulse rounded-2xl bg-slate-200" />)}
          </div>
        ) : errorMessage ? (
          <div className="surface-card mt-6 py-20 text-center">
            <div className="text-4xl">!</div>
            <h3 className="mt-4 text-xl font-extrabold text-[#0b2344]">产品加载失败</h3>
            <p className="mt-2 text-slate-500">{errorMessage}，请刷新页面重试。</p>
          </div>
        ) : filteredProducts.length ? (
          <>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.slice(0, visibleCount).map(product => <ProductCard key={product.id} product={product} />)}
            </div>
            {visibleCount < filteredProducts.length && (
              <div className="mt-10 text-center">
                <button type="button" onClick={() => setVisibleCount(count => count + 24)} className="button-primary">
                  加载更多（{Math.min(visibleCount, filteredProducts.length)} / {filteredProducts.length}）
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="surface-card mt-6 py-20 text-center">
            <div className="text-4xl">⌕</div>
            <h3 className="mt-4 text-xl font-extrabold text-[#0b2344]">没有找到匹配产品</h3>
            <p className="mt-2 text-slate-500">尝试更换关键词或清除筛选条件。</p>
          </div>
        )}
      </div>
    </div>
  );
}
