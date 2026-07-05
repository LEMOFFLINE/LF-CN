export const metadata = {
  title: '品牌色彩系统 - 领峰服装',
  description: '领峰服装品牌色彩系统展示',
};

export default function BrandColorsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* 页头 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            领峰服装品牌色彩系统
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            采用深海军蓝作为主色调，避免克莱茵蓝的过分鲜艳，打造专业、稳重的B2B工装企业形象
          </p>
        </div>

        {/* 主色调展示 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">主色调 - 深海军蓝系列</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* 主蓝色 */}
            <div>
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: '#3b82f6' }}></div>
              <h3 className="font-semibold text-gray-900 mb-2">主蓝色</h3>
              <p className="text-sm text-gray-600 mb-1">HEX: #3b82f6</p>
              <p className="text-sm text-gray-500">主按钮、链接、强调元素</p>
            </div>

            {/* 深蓝色 */}
            <div>
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: '#1e40af' }}></div>
              <h3 className="font-semibold text-gray-900 mb-2">深蓝色</h3>
              <p className="text-sm text-gray-600 mb-1">HEX: #1e40af</p>
              <p className="text-sm text-gray-500">悬停状态、次级按钮</p>
            </div>

            {/* 海军蓝 */}
            <div>
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: '#1e3a5f' }}></div>
              <h3 className="font-semibold text-gray-900 mb-2">海军蓝</h3>
              <p className="text-sm text-gray-600 mb-1">HEX: #1e3a5f</p>
              <p className="text-sm text-gray-500">Logo背景、深色品牌元素</p>
            </div>
          </div>
        </div>

        {/* 辅助色展示 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">辅助色 - 钢蓝色系列</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* 浅钢蓝 */}
            <div>
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: '#9fb3c8' }}></div>
              <h3 className="font-semibold text-gray-900 mb-2">浅钢蓝</h3>
              <p className="text-sm text-gray-600 mb-1">HEX: #9fb3c8</p>
              <p className="text-sm text-gray-500">边框、分割线</p>
            </div>

            {/* 中钢蓝 */}
            <div>
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: '#627d98' }}></div>
              <h3 className="font-semibold text-gray-900 mb-2">中钢蓝</h3>
              <p className="text-sm text-gray-600 mb-1">HEX: #627d98</p>
              <p className="text-sm text-gray-500">背景色块</p>
            </div>

            {/* 深钢蓝 */}
            <div>
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: '#334e68' }}></div>
              <h3 className="font-semibold text-gray-900 mb-2">深钢蓝</h3>
              <p className="text-sm text-gray-600 mb-1">HEX: #334e68</p>
              <p className="text-sm text-gray-500">辅助信息</p>
            </div>
          </div>
        </div>

        {/* 色彩对比 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">色彩选择对比</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* 避免的克莱茵蓝 */}
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-2">❌</span>
                <h3 className="text-xl font-semibold text-red-600">避免 - 克莱茵蓝</h3>
              </div>
              <div className="h-24 rounded-lg mb-4" style={{ backgroundColor: '#002FA7' }}></div>
              <p className="text-sm text-gray-600 mb-1">HEX: #002FA7</p>
              <p className="text-sm text-red-600">问题：过分鲜艳、刺眼、不够稳重</p>
            </div>

            {/* 选择的海军蓝 */}
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-2">✅</span>
                <h3 className="text-xl font-semibold text-green-600">选择 - 深海军蓝</h3>
              </div>
              <div className="h-24 rounded-lg mb-4" style={{ backgroundColor: '#1e3a5f' }}></div>
              <p className="text-sm text-gray-600 mb-1">HEX: #1e3a5f</p>
              <p className="text-sm text-green-600">优势：专业、稳重、商务感强</p>
            </div>
          </div>
        </div>

        {/* 应用示例 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">应用示例</h2>

          {/* 按钮示例 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">按钮样式</h3>
            <div className="flex flex-wrap gap-4">
              <button
                className="px-6 py-3 rounded-lg text-white font-medium transition-colors hover:bg-blue-700"
                style={{ backgroundColor: '#3b82f6' }}
              >
                主要按钮
              </button>

              <button
                className="px-6 py-3 rounded-lg text-white font-medium transition-colors hover:bg-blue-900"
                style={{ backgroundColor: '#1e3a5f' }}
              >
                次要按钮
              </button>

              <button
                className="px-6 py-3 rounded-lg font-medium border-2 transition-colors hover:bg-blue-500 hover:text-white"
                style={{
                  color: '#3b82f6',
                  borderColor: '#3b82f6'
                }}
              >
                边框按钮
              </button>
            </div>
          </div>

          {/* 链接示例 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">链接样式</h3>
            <div className="space-y-2">
              <a
                href="#"
                className="text-lg hover:underline transition-colors"
                style={{ color: '#3b82f6' }}
              >
                主要链接
              </a>
              <span className="mx-4 text-gray-300">|</span>
              <a
                href="#"
                className="text-lg hover:underline transition-colors"
                style={{ color: '#627d98' }}
              >
                次要链接
              </a>
            </div>
          </div>

          {/* Logo示例 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Logo样式</h3>
            <div className="flex items-center space-x-4">
              <div
                className="h-12 w-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#1e3a5f' }}
              >
                <span className="text-white font-bold text-xl">领</span>
              </div>
              <span
                className="text-2xl font-bold"
                style={{ color: '#1e3a5f' }}
              >
                领峰服装
              </span>
            </div>
          </div>
        </div>

        {/* 配色方案 */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">完整配色方案</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* 商务专业 */}
            <div className="border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">商务专业</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3"
                    style={{ backgroundColor: '#1e3a5f' }}
                  ></div>
                  <span className="text-sm">主色 #1e3a5f</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3 bg-gray-200"
                  ></div>
                  <span className="text-sm">辅色 #f3f4f6</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3"
                    style={{ backgroundColor: '#3b82f6' }}
                  ></div>
                  <span className="text-sm">强调 #3b82f6</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3 bg-gray-800"
                  ></div>
                  <span className="text-sm">文字 #111827</span>
                </div>
              </div>
            </div>

            {/* 现代清新 */}
            <div className="border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">现代清新</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3"
                    style={{ backgroundColor: '#3b82f6' }}
                  ></div>
                  <span className="text-sm">主色 #3b82f6</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3 bg-blue-100"
                  ></div>
                  <span className="text-sm">辅色 #e0f2fe</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3"
                    style={{ backgroundColor: '#1e40af' }}
                  ></div>
                  <span className="text-sm">强调 #1e40af</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3 bg-gray-700"
                  ></div>
                  <span className="text-sm">文字 #1f2937</span>
                </div>
              </div>
            </div>

            {/* 稳重高端 */}
            <div className="border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">稳重高端</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3"
                    style={{ backgroundColor: '#1e3a5f' }}
                  ></div>
                  <span className="text-sm">主色 #1e3a5f</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3"
                    style={{ backgroundColor: '#9fb3c8' }}
                  ></div>
                  <span className="text-sm">辅色 #9fb3c8</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3"
                    style={{ backgroundColor: '#2563eb' }}
                  ></div>
                  <span className="text-sm">强调 #2563eb</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded mr-3 bg-gray-900"
                  ></div>
                  <span className="text-sm">文字 #111827</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 页脚说明 */}
        <div className="mt-12 text-center text-gray-600">
          <p className="text-sm">
            品牌色彩系统版本 v1.0 · 最后更新 2026年4月21日
          </p>
          <p className="text-xs mt-2">
            采用深海军蓝替代克莱茵蓝，打造更适合B2B工装企业的专业形象
          </p>
        </div>
      </div>
    </div>
  );
}
