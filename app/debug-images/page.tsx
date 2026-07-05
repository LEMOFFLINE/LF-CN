'use client';

import { useEffect, useState } from 'react';

interface Product {
  productId: string;
  name: string;
  mainImage?: string;
  price: number;
}

export default function DebugImagesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        console.log('API返回的数据:', data);
        setProducts(data.slice(0, 3)); // 只显示前3个产品
        setLoading(false);
      })
      .catch(error => {
        console.error('获取数据失败:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-8">加载中...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">图片路径调试页面</h1>

      <div className="space-y-8">
        {products.map((product) => (
          <div key={product.productId} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p>产品ID: {product.productId}</p>
            <p>主图URL: {product.mainImage}</p>
            <p>价格: ¥{product.price}</p>

            {/* 图片显示测试 */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium mb-2">原始 Next.js Image 组件:</h3>
                {product.mainImage ? (
                  <div className="relative h-48 bg-gray-100">
                    <img
                      src={product.mainImage}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                    <div className="text-xs text-center mt-1">
                      使用 img 标签: {product.mainImage}
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-100 p-4">无主图URL</div>
                )}
              </div>

              <div>
                <h3 className="font-medium mb-2">链接测试:</h3>
                <a
                  href={product.mainImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline"
                >
                  点击查看原图
                </a>
                {product.mainImage && (
                  <div className="mt-2 text-xs text-gray-500">
                    完整URL: {window.location.origin}{product.mainImage}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded">
        <h2 className="text-lg font-semibold mb-2">调试信息:</h2>
        <p>加载产品数量: {products.length}</p>
        <p>所有主图URL:</p>
        <ul className="list-disc pl-6">
          {products.map(p => (
            <li key={p.productId}>{p.mainImage || '无图片'}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}