'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface Product {
  id: string;
  productId: string;
  oldProductId?: string;
  name: string;
  description1: string;
  materials?: Record<string, any>;
  price: number;
  year: number;
  mainImage?: string;
  showcaseImages?: string[];
  colorImages?: Array<{ color: string; image: string }>;
  category: string;
  series: string;
  tier: string;
  inStock: boolean;
  moq: number;
  deliveryTime?: string;
}

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  // 检查认证状态
  useEffect(() => {
    fetch('/api/auth/session', { cache: 'no-store' })
      .then(async response => {
        if (!response.ok) throw new Error('Unauthorized');
        return response.json();
      })
      .then(data => setUser(data.user))
      .catch(() => router.replace('/login'));
  }, [router]);

  // 登出功能
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.replace('/login');
    router.refresh();
  };

  // 加载商品数据
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products?includeImages=1', { cache: 'no-store' });
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('加载商品失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 保存商品
  const handleSave = async (product: Product) => {
    try {
      const method = editingProduct ? 'PUT' : 'POST';
      const url = editingProduct ? `/api/products?id=${editingProduct.productId}` : '/api/products';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });

      if (response.ok) {
        await fetchProducts();
        setEditingProduct(null);
        setShowAddForm(false);
        alert(editingProduct ? '商品更新成功' : '商品添加成功');
      } else {
        const error = await response.json();
        alert(`操作失败: ${error.error || '未知错误'}`);
        console.error('保存失败详情:', error);
      }
    } catch (error) {
      console.error('保存商品失败:', error);
      alert('保存失败');
    }
  };

  // 删除商品
  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个商品吗？这将同时删除所有相关的图片文件。')) return;

    try {
      const response = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const result = await response.json();
        await fetchProducts();
        alert(`商品删除成功！${result.freedSpace || ''}`);
      } else {
        alert('删除失败');
      }
    } catch (error) {
      console.error('删除商品失败:', error);
      alert('删除失败');
    }
  };

  // 文件上传组件 - 支持批量上传
  const FileUploadZone = ({ type, onUpload, maxFiles, currentFiles, category, productId }: {
    type: 'main' | 'showcase' | 'color';
    onUpload: (path: string, colorName?: string) => void;
    maxFiles: number;
    currentFiles: string[] | Array<{ color: string; image: string }>;
    category: string;
    productId: string;
  }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const currentCount = type === 'color'
      ? (currentFiles as Array<{ color: string; image: string }>).length
      : (currentFiles as string[]).length;

    const canUpload = currentCount < maxFiles;

    const handleFiles = async (files: FileList, colorName?: string) => {
      const remainingSlots = maxFiles - currentCount;
      const filesToUpload = Array.from(files).slice(0, remainingSlots);

      if (filesToUpload.length === 0) {
        alert(`${type === 'main' ? '主图' : type === 'showcase' ? '展示图' : '颜色图'}已达上限${maxFiles}张`);
        return;
      }

      // 验证所有文件
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      for (const file of filesToUpload) {
        if (!allowedTypes.includes(file.type)) {
          alert(`文件 ${file.name} 格式不支持，只支持JPEG、PNG、WebP`);
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
          alert(`文件 ${file.name} 超过5MB限制`);
          return;
        }
      }

      setUploading(true);
      setUploadProgress(0);

      // 逐个上传
      for (let i = 0; i < filesToUpload.length; i++) {
        try {
          const file = filesToUpload[i];
          const formData = new FormData();
          formData.append('file', file);
          formData.append('category', category);
          formData.append('productId', productId);
          formData.append('imageType', type);

          // 颜色图需要颜色名称
          let currentColorName: string | undefined = colorName;
          if (type === 'color' && !currentColorName) {
            const inputName = prompt(`请输入第 ${i + 1} 张图片的颜色名称:`, `颜色${currentCount + i + 1}`);
            currentColorName = inputName || undefined;
            if (!currentColorName) break;
          }
          if (currentColorName) {
            formData.append('colorName', currentColorName);
          }

          const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData
          });

          if (response.ok) {
            const result = await response.json();
            onUpload(result.path, currentColorName);
            setUploadProgress(((i + 1) / filesToUpload.length) * 100);
          } else {
            const error = await response.json();
            alert(`上传 ${file.name} 失败: ${error.error || '未知错误'}`);
          }
        } catch (error) {
          console.error('上传失败:', error);
          alert(`上传第 ${i + 1} 张图片失败`);
        }
      }

      setUploading(false);
      setUploadProgress(0);
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      if (!canUpload) return;

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        if (type === 'color') {
          // 颜色图统一颜色名称
          const colorName = prompt('请输入这些图片的颜色名称（所有图片将使用此颜色）:', '新颜色');
          if (colorName) {
            handleFiles(files, colorName);
          }
        } else {
          handleFiles(files);
        }
      }
    }, [canUpload, type, category, productId, currentCount, maxFiles]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      if (canUpload) {
        setIsDragging(true);
      }
    }, [canUpload]);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
    }, []);

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        if (type === 'color') {
          const colorName = prompt('请输入这些图片的颜色名称（所有图片将使用此颜色）:', '新颜色');
          if (colorName) {
            handleFiles(files, colorName);
          }
        } else {
          handleFiles(files);
        }
      }
      // 清空 input 允许重复选择同一文件
      e.target.value = '';
    };

    return (
      <div className="space-y-2">
        {canUpload && (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`
              border-2 border-dashed rounded-lg p-4 text-center transition-colors relative
              ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
              ${uploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {uploading && (
              <div className="absolute top-0 left-0 h-1 bg-blue-500 transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
            )}
            <input
              type="file"
              onChange={handleFileInput}
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              id={`file-input-${type}`}
              disabled={uploading}
              multiple
            />
            <label
              htmlFor={`file-input-${type}`}
              className={`cursor-pointer ${uploading ? 'pointer-events-none' : ''}`}
            >
              <div className="text-4xl mb-2">📁</div>
              <div className="text-sm text-gray-600">
                {uploading ? `上传中... ${Math.round(uploadProgress)}%` : '拖拽图片到此处或点击选择'}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                支持批量上传 • JPEG、PNG、WebP • 最大5MB/张
              </div>
            </label>
          </div>
        )}
        <div className="text-xs text-gray-500 flex justify-between">
          <span>{type === 'main' ? '主图' : type === 'showcase' ? '展示图' : '颜色图'}: {currentCount}/{maxFiles}</span>
          {currentCount > 0 && (
            <button
              type="button"
              onClick={() => {
                if (type === 'color') {
                  // 清空所有颜色图
                  const onConfirm = confirm('确定清空所有颜色图吗？');
                  if (onConfirm) {
                    // 需要父组件处理
                  }
                }
              }}
              className="text-red-500 hover:text-red-700"
            >
              清空
            </button>
          )}
        </div>
      </div>
    );
  };

  // 商品表单组件
  const ProductForm = ({ product, onSave, onCancel }: {
    product?: Product;
    onSave: (product: Product) => void;
    onCancel: () => void;
  }) => {
    const [formData, setFormData] = useState<Product>(
      product || {
        id: '',
        productId: '',
        oldProductId: '',
        name: '',
        description1: '',
        materials: { main: '100%纯棉' },
        price: 0,
        year: new Date().getFullYear(),
        mainImage: '',
        showcaseImages: [],
        colorImages: [],
        category: 'tshirt',
        series: 'basic-economy',
        tier: 'economy',
        inStock: true,
        moq: 10,
        deliveryTime: '7-10工作日'
      }
    );

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();

      // 验证图片数量限制
      if (!formData.mainImage) {
        alert('请上传主图');
        return;
      }

      const showcaseCount = (formData.showcaseImages || []).length;
      if (showcaseCount > 8) {
        alert('展示图最多8张');
        return;
      }

      // 过滤掉没有命名的颜色（忽略空颜色名称）
      const validColorImages = (formData.colorImages || []).filter(ci => ci.color && ci.color.trim());
      const colorCount = validColorImages.length;
      if (colorCount > 20) {
        alert('颜色图最多20种');
        return;
      }

      // 保存时只使用有效的颜色数据
      const productToSave = {
        ...formData,
        colorImages: validColorImages
      };

      onSave(productToSave);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-2xl w-full flex flex-col max-h-[90vh]">
          {/* 固定头部 */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 pb-4 flex items-center justify-between rounded-t-lg z-10">
            <h2 className="text-2xl font-bold text-gray-900">
              {product ? '编辑商品' : '添加商品'}
            </h2>
            <button
              type="button"
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600 transition-colors text-2xl leading-none"
            >
              ×
            </button>
          </div>

          {/* 可滚动内容区 */}
          <div className="overflow-y-auto p-6 pt-4">

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 基本信息 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  商品ID *
                </label>
                <input
                  type="text"
                  required
                  disabled={!!product}
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                  placeholder="如: tshirt-classic-cotton"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  商品名称 *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                  placeholder="如: 经典纯棉工作T"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  价格 *
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  value={formData.price === 0 ? '' : formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value === '' ? 0 : Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                  placeholder="请输入价格"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  最小起订量 *
                </label>
                <input
                  type="number"
                  required
                  value={formData.moq}
                  onChange={(e) => setFormData({ ...formData, moq: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                  placeholder="10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  产品年份 *
                </label>
                <input
                  type="number"
                  required
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                  placeholder="2026"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  旧产品编号
                </label>
                <input
                  type="text"
                  value={formData.oldProductId || ''}
                  onChange={(e) => setFormData({ ...formData, oldProductId: e.target.value || undefined })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                  placeholder="如: TSH-001 (可选)"
                />
              </div>
            </div>

            {/* 描述 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                商品描述 *
              </label>
              <textarea
                required
                value={formData.description1}
                onChange={(e) => setFormData({ ...formData, description1: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                rows={3}
                placeholder="商品的详细描述"
              />
            </div>

            {/* 图片上传管理 - 简化版本 */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">图片上传</h3>

              {/* 主图上传 */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  主图 <span className="text-red-500">*</span> <span className="text-xs text-gray-500">(1张)</span>
                </label>
                <FileUploadZone
                  type="main"
                  onUpload={(path) => setFormData({ ...formData, mainImage: path })}
                  maxFiles={1}
                  currentFiles={formData.mainImage ? [formData.mainImage] : []}
                  category={formData.category}
                  productId={formData.productId}
                />
                {formData.mainImage && (
                  <div className="mt-2 relative inline-block group">
                    <div className="relative h-24 w-24 border rounded overflow-hidden">
                      <Image
                        src={formData.mainImage}
                        alt="主图预览"
                        fill
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, mainImage: '' })}
                        className="absolute top-0 right-0 bg-red-500 text-white rounded-bl w-6 h-6 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                        title="删除主图"
                      >
                        ×
                      </button>
                    </div>
                    <div className="mt-1 text-xs text-green-600">✓ 已上传</div>
                  </div>
                )}
              </div>

              {/* 展示图上传 */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  展示图片 <span className="text-xs text-gray-500">(最多8张)</span>
                </label>
                <FileUploadZone
                  type="showcase"
                  onUpload={(path) => setFormData({
                    ...formData,
                    showcaseImages: [...(formData.showcaseImages || []), path]
                  })}
                  maxFiles={8}
                  currentFiles={formData.showcaseImages || []}
                  category={formData.category}
                  productId={formData.productId}
                />
                {(formData.showcaseImages || []).length > 0 && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">
                        已上传 {(formData.showcaseImages || []).length}/8 张
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('确定清空所有展示图吗？')) {
                            setFormData({ ...formData, showcaseImages: [] });
                          }
                        }}
                        className="text-xs text-red-600 hover:text-red-800"
                      >
                        清空全部
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {(formData.showcaseImages || []).map((url, index) => (
                        <div key={index} className="relative">
                          <div className="relative h-20 w-full border rounded overflow-hidden bg-white">
                            <Image
                              src={url}
                              alt={`展示图${index + 1}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="absolute top-1 left-1 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                            {index + 1}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`确定删除第 ${index + 1} 张展示图吗？`)) {
                                const newUrls = (formData.showcaseImages || []).filter((_, i) => i !== index);
                                setFormData({ ...formData, showcaseImages: newUrls });
                              }
                            }}
                            className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded w-6 h-6 flex items-center justify-center text-sm transition-colors shadow-md"
                            title="删除此图片"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 颜色图上传 - 表格形式 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  颜色图片 <span className="text-xs text-gray-500">(最多20种)</span>
                </label>

                {/* 颜色表格 */}
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">颜色名称</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">颜色图片</th>
                        <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase w-24">操作</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {(formData.colorImages || []).map((colorImg, index) => (
                        <tr key={index}>
                          <td className="px-4 py-2">
                            <input
                              type="text"
                              value={colorImg.color}
                              onChange={(e) => {
                                const newColorName = e.target.value;
                                setFormData({
                                  ...formData,
                                  colorImages: (formData.colorImages || []).map((ci, i) =>
                                    i === index ? { ...ci, color: newColorName } : ci
                                  )
                                });
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900"
                              placeholder="颜色名称"
                            />
                          </td>
                          <td className="px-4 py-2">
                            {colorImg.image ? (
                              <div className="flex items-center gap-3">
                                <div className="relative h-12 w-12 border rounded overflow-hidden bg-gray-100">
                                  <Image
                                    src={colorImg.image}
                                    alt={colorImg.color || '颜色'}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <span className="text-xs text-green-600">✓ 已上传</span>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">未上传</span>
                            )}
                          </td>
                          <td className="px-4 py-2 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="hidden"
                                id={`color-upload-${index}`}
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;

                                  // 验证文件
                                  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
                                  if (!allowedTypes.includes(file.type)) {
                                    alert('只支持JPEG、PNG、WebP格式');
                                    return;
                                  }
                                  if (file.size > 5 * 1024 * 1024) {
                                    alert('文件大小不能超过5MB');
                                    return;
                                  }

                                  // 上传
                                  try {
                                    const uploadFormData = new FormData();
                                    uploadFormData.append('file', file);
                                    uploadFormData.append('category', formData.category);
                                    uploadFormData.append('productId', formData.productId);
                                    uploadFormData.append('imageType', 'color');
                                    uploadFormData.append('colorName', colorImg.color || '未命名');

                                    const response = await fetch('/api/upload', {
                                      method: 'POST',
                                      body: uploadFormData
                                    });

                                    if (response.ok) {
                                      const result = await response.json();
                                      setFormData({
                                        ...formData,
                                        colorImages: (formData.colorImages || []).map((ci, i) =>
                                          i === index ? { ...ci, image: result.path } : ci
                                        )
                                      });
                                    } else {
                                      const error = await response.json();
                                      alert(error.error || '上传失败');
                                    }
                                  } catch (error) {
                                    alert('上传失败');
                                  }

                                  // 清空 input
                                  e.target.value = '';
                                }}
                              />
                              <label
                                htmlFor={`color-upload-${index}`}
                                className="cursor-pointer text-blue-600 hover:text-blue-800 text-xs"
                              >
                                {colorImg.image ? '更换' : '上传'}
                              </label>
                              <button
                                type="button"
                                onClick={() => {
                                  setFormData({
                                    ...formData,
                                    colorImages: (formData.colorImages || []).filter((_, i) => i !== index)
                                  });
                                }}
                                className="text-red-600 hover:text-red-800 text-xs"
                              >
                                删除
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {/* 添加颜色按钮行 */}
                      <tr>
                        <td colSpan={3} className="px-4 py-2 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              if ((formData.colorImages || []).length >= 20) {
                                alert('最多添加20种颜色');
                                return;
                              }
                              setFormData({
                                ...formData,
                                colorImages: [...(formData.colorImages || []), { color: '', image: '' }]
                              });
                            }}
                            disabled={(formData.colorImages || []).length >= 20}
                            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm disabled:bg-gray-300 disabled:cursor-not-allowed"
                          >
                            + 添加颜色
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 材料信息 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                材料信息
              </label>
              <input
                type="text"
                value={formData.materials?.main || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  materials: { ...formData.materials, main: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                placeholder="如：100%纯棉、涤棉混纺、速干面料"
              />
            </div>

            {/* 分类信息 */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  分类 *
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                >
                  <option value="tshirt">T恤</option>
                  <option value="polo">POLO衫</option>
                  <option value="hoodie">卫衣</option>
                  <option value="outerwear">外套</option>
                  <option value="workwear">工装</option>
                  <option value="workwear-set">工作服套装</option>
                  <option value="protection">特种防护</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  系列 *
                </label>
                <select
                  required
                  value={formData.series}
                  onChange={(e) => setFormData({ ...formData, series: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                >
                  <option value="basic-economy">基础经济款</option>
                  <option value="quality-premium">品质优选款</option>
                  <option value="business">商务系列</option>
                  <option value="outdoor">户外系列</option>
                  <option value="special-protection">特种防护</option>
                  <option value="functional">功能系列</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  档次 *
                </label>
                <select
                  required
                  value={formData.tier}
                  onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                >
                  <option value="economy">经济款</option>
                  <option value="quality">品质款</option>
                  <option value="premium">高端款</option>
                </select>
              </div>
            </div>

            {/* 交付信息 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  交付时间
                </label>
                <input
                  type="text"
                  value={formData.deliveryTime}
                  onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900"
                  placeholder="7-10工作日"
                />
              </div>

              <div className="flex items-center">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.inStock}
                    onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="text-sm font-medium text-gray-700">现货供应</span>
                </label>
              </div>
            </div>
          </form>
          </div>

          {/* 固定底部按钮 */}
          <div className="border-t border-gray-200 p-4 flex justify-end space-x-3 bg-white rounded-b-lg">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-900"
            >
              取消
            </button>
            <button
              type="button"
              onClick={() => document.querySelector('form')?.requestSubmit()}
              className="px-4 py-2 text-white rounded-md hover:opacity-90"
              style={{ backgroundColor: '#00BFFF' }}
            >
              保存
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">加载中...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">商品管理</h1>
              <p className="text-gray-600 mt-1">共 {products.length} 个商品</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-600">当前用户</div>
                <div className="text-lg font-semibold text-gray-900">{user?.name}</div>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
              >
                登出
              </button>
              <button
                onClick={() => setShowAddForm(true)}
                className="px-4 py-2 text-white rounded-md hover:opacity-90"
                style={{ backgroundColor: '#00BFFF' }}
              >
                添加商品
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 商品列表 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  商品信息
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  分类
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  价格
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  图片数量
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-16 w-16">
                        {product.mainImage && (
                          <Image
                            src={product.mainImage}
                            alt={product.name}
                            width={64}
                            height={64}
                            className="object-cover rounded"
                          />
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-500">{product.productId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">¥{product.price}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">
                      主图: {product.mainImage ? '✓' : '✗'} |
                      展示: {product.showcaseImages?.length || 0}张 |
                      颜色: {product.colorImages?.length || 0}种
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {product.series} | {product.tier}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => setEditingProduct(product)}
                      className="text-blue-400 hover:text-blue-400 mr-4"
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => handleDelete(product.productId)}
                      className="text-red-600 hover:text-red-900"
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 表单弹窗 */}
      {(editingProduct || showAddForm) && (
        <ProductForm
          product={editingProduct || undefined}
          onSave={handleSave}
          onCancel={() => {
            setEditingProduct(null);
            setShowAddForm(false);
          }}
        />
      )}
    </div>
  );
}
