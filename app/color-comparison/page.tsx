export const metadata = {
  title: '色彩对比 - 领峰服装',
  description: '主色调变化对比',
};

export default function ColorComparisonPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* 页头 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            主色调变化对比
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            从深灰蓝色到鲜艳蓝色的调整，饱和度更高，视觉吸引力更强
          </p>
        </div>

        {/* 色彩对比 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">色彩对比</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* 之前的颜色 */}
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-2">❌</span>
                <h3 className="text-xl font-semibold text-gray-700">之前 - 太暗</h3>
              </div>
              <div
                className="h-32 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl"
                style={{ backgroundColor: '#223a5c' }}
              >
                #223a5c
              </div>
              <p className="text-sm text-gray-600 mb-1">深灰蓝色</p>
              <p className="text-sm text-red-600">问题：太暗，饱和度不足</p>
            </div>

            {/* 现在的颜色 */}
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-2">✅</span>
                <h3 className="text-xl font-semibold text-gray-700">现在 - 饱和度适中</h3>
              </div>
              <div
                className="h-32 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl"
                style={{ backgroundColor: '#00BFFF' }}
              >
                #00BFFF
              </div>
              <p className="text-sm text-gray-600 mb-1">鲜艳蓝色</p>
              <p className="text-sm text-green-600">优势：饱和度高，明亮专业</p>
            </div>

          </div>
        </div>

        {/* 色彩参考 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">色彩参考系列</h2>

          <div className="space-y-4">
            {/* 新主色 */}
            <div className="flex items-center">
              <div
                className="w-32 h-12 rounded mr-4 flex items-center justify-center text-white font-semibold"
                style={{ backgroundColor: '#00BFFF' }}
              >
                #00BFFF
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">新主色 (现在使用)</h4>
                <p className="text-sm text-gray-600">饱和度98%，亮度57%，鲜艳但不刺眼</p>
              </div>
            </div>

            {/* 湖蓝参考 */}
            <div className="flex items-center">
              <div
                className="w-32 h-12 rounded mr-4 flex items-center justify-center text-white font-semibold"
                style={{ backgroundColor: '#0099CC' }}
              >
                #0099CC
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">湖蓝 (参考基准)</h4>
                <p className="text-sm text-gray-600">中等饱和度，作为参考对比</p>
              </div>
            </div>

            {/* 克莱茵蓝 */}
            <div className="flex items-center">
              <div
                className="w-32 h-12 rounded mr-4 flex items-center justify-center text-white font-semibold"
                style={{ backgroundColor: '#002FA7' }}
              >
                #002FA7
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">克莱茵蓝 (避免使用)</h4>
                <p className="text-sm text-red-600">过分鲜艳，刺眼，不符合商务风格</p>
              </div>
            </div>

            {/* 旧颜色 */}
            <div className="flex items-center">
              <div
                className="w-32 h-12 rounded mr-4 flex items-center justify-center text-white font-semibold"
                style={{ backgroundColor: '#223a5c' }}
              >
                #223a5c
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">深灰蓝 (之前使用)</h4>
                <p className="text-sm text-orange-600">太暗沉闷，饱和度不足</p>
              </div>
            </div>
          </div>
        </div>

        {/* 按钮效果对比 */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">按钮效果对比</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* 旧按钮 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">之前的效果</h3>
              <div className="space-y-3">
                <button
                  className="w-full px-6 py-3 rounded-lg text-white font-medium"
                  style={{ backgroundColor: '#223a5c' }}
                >
                  获取报价
                </button>
                <p className="text-sm text-gray-600">深灰蓝色按钮，视觉效果较弱</p>
              </div>
            </div>

            {/* 新按钮 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">现在的效果</h3>
              <div className="space-y-3">
                <button
                  className="w-full px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#00BFFF' }}
                >
                  获取报价
                </button>
                <p className="text-sm text-gray-600">鲜艳蓝色按钮，吸引注意力</p>
              </div>
            </div>

          </div>

          {/* 实际应用示例 */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">实际应用示例</h3>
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
            </div>
            <p className="text-sm text-gray-600 mt-3">
              新主色 #00BFFF 在按钮上的应用效果
            </p>
          </div>
        </div>

        {/* 设计原则 */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">设计原则保持不变</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✅ <strong>#00BFFF 仅用于按钮</strong> - 不大面积使用</li>
            <li>✅ <strong>内容为王</strong> - 设计服务于内容展示</li>
            <li>✅ <strong>极简配色</strong> - 主要使用中性色系</li>
            <li>✅ <strong>专业商务</strong> - 适合B2B企业风格</li>
          </ul>
        </div>

        {/* 页脚 */}
        <div className="mt-12 text-center text-gray-600">
          <p className="text-sm">
            色彩更新版本 v2.1 · 主色调 #00BFFF · 最后更新 2026年4月22日
          </p>
          <p className="text-xs mt-2">
            饱和度更高的蓝色，保持专业性的同时增强视觉吸引力
          </p>
        </div>

      </div>
    </div>
  );
}
