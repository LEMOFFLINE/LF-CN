export const metadata = {
  title: '新主色调展示 - 领峰服装',
  description: '深天蓝色 #00BFFF 效果展示',
};

export default function ColorDemoPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* 页头 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            新主色调效果展示
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            深天蓝色 #00BFFF - 比湖蓝更鲜艳，比克莱茵蓝更明亮
          </p>
        </div>

        {/* 色彩对比 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">新旧主色调对比</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* 旧色1: 克莱茵蓝 */}
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-2">❌</span>
                <h3 className="text-xl font-semibold text-gray-700">克莱茵蓝 (过暗)</h3>
              </div>
              <div
                className="h-32 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl"
                style={{ backgroundColor: '#002FA7' }}
              >
                #002FA7
              </div>
              <p className="text-sm text-gray-600 mb-1">深蓝紫色</p>
              <p className="text-sm text-red-600">问题：过分鲜艳，太暗沉</p>
            </div>

            {/* 旧色2: 之前使用的 */}
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-2">⚠️</span>
                <h3 className="text-xl font-semibold text-gray-700">之前的蓝色</h3>
              </div>
              <div
                className="h-32 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl"
                style={{ backgroundColor: '#00BFFF' }}
              >
                #00BFFF
              </div>
              <p className="text-sm text-gray-600 mb-1">中等蓝色</p>
              <p className="text-sm text-orange-600">问题：饱和度不够高</p>
            </div>

            {/* 新色: 深天蓝 */}
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-2">✅</span>
                <h3 className="text-xl font-semibold text-gray-700">深天蓝 (新主色)</h3>
              </div>
              <div
                className="h-32 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl"
                style={{ backgroundColor: '#00BFFF' }}
              >
                #00BFFF
              </div>
              <p className="text-sm text-gray-600 mb-1">深天蓝色</p>
              <p className="text-sm text-green-600">优势：非常鲜艳明亮</p>
            </div>

          </div>
        </div>

        {/* 按钮效果对比 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">按钮效果对比</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* 旧按钮1 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">克莱茵蓝</h3>
              <div className="space-y-3">
                <button
                  className="w-full px-6 py-3 rounded-lg text-white font-medium"
                  style={{ backgroundColor: '#002FA7' }}
                >
                  获取报价
                </button>
                <p className="text-sm text-gray-600">太暗沉，视觉效果弱</p>
              </div>
            </div>

            {/* 旧按钮2 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">之前的蓝色</h3>
              <div className="space-y-3">
                <button
                  className="w-full px-6 py-3 rounded-lg text-white font-medium"
                  style={{ backgroundColor: '#00BFFF' }}
                >
                  获取报价
                </button>
                <p className="text-sm text-gray-600">中等亮度，不够鲜艳</p>
              </div>
            </div>

            {/* 新按钮 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">深天蓝 (新)</h3>
              <div className="space-y-3">
                <button
                  className="w-full px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#00BFFF' }}
                >
                  获取报价
                </button>
                <p className="text-sm text-gray-600">非常明亮鲜艳，吸引注意</p>
              </div>
            </div>

          </div>
        </div>

        {/* 应用场景展示 */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">新主色应用场景</h2>

          <div className="space-y-6">
            {/* CTA按钮组 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">CTA按钮组</h3>
              <div className="flex flex-wrap gap-4">
                <button
                  className="px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#00BFFF' }}
                >
                  立即询价
                </button>
                <button
                  className="px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#00BFFF' }}
                >
                  获取报价
                </button>
                <button
                  className="px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#00BFFF' }}
                >
                  联系我们
                </button>
                <button
                  className="px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#00BFFF' }}
                >
                  提交需求
                </button>
              </div>
            </div>

            {/* 边框高亮 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">选中状态边框</h3>
              <div className="flex flex-wrap gap-4">
                <button className="px-4 py-2 border-2 rounded-lg text-blue-400 font-medium border-blue-400">
                  T恤
                </button>
                <button className="px-4 py-2 border-2 rounded-lg text-gray-700 font-medium border-gray-200">
                  POLO衫
                </button>
                <button className="px-4 py-2 border-2 rounded-lg text-blue-400 font-medium border-blue-400">
                  卫衣
                </button>
              </div>
            </div>

            {/* 文字强调 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">文字强调</h3>
              <div className="space-y-2">
                <p className="text-gray-700">
                  产品种类: <span className="text-blue-400 font-semibold">100+</span>
                </p>
                <p className="text-gray-700">
                  质量检测: <span className="text-blue-400 font-semibold">12道工序</span>
                </p>
                <p className="text-gray-700">
                  客户满意度: <span className="text-blue-400 font-semibold">98%</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 设计说明 */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">新主色调特点</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✅ <strong>色号: #00BFFF (深天蓝/DeepSkyBlue)</strong></li>
            <li>✅ <strong>非常明亮鲜艳</strong> - 饱和度比湖蓝(#0099CC)更高</li>
            <li>✅ <strong>视觉冲击力强</strong> - 比克莱茵蓝(#002FA7)更明亮</li>
            <li>✅ <strong>专业有活力</strong> - 适合B2B企业，同时不沉闷</li>
            <li>✅ <strong>不是青色</strong> - 纯正的天蓝色系，不偏绿</li>
          </ul>
        </div>

        {/* 页脚 */}
        <div className="mt-12 text-center text-gray-600">
          <p className="text-sm">
            主色调更新版本 v3.0 · 深天蓝 #00BFFF · 最后更新 2026年4月27日
          </p>
          <p className="text-xs mt-2">
            非常鲜艳明亮的深天蓝色，专业商务风格的同时保持活力
          </p>
        </div>

      </div>
    </div>
  );
}