
'use client';

import { useState } from 'react';

export default function SearchFilters() {
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [isAvailableToday, setIsAvailableToday] = useState(false);
  const [showMap, setShowMap] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-stone-200 p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-stone-900">絞り込み</h2>
        <button className="text-sm text-stone-500 hover:text-stone-700 cursor-pointer">
          リセット
        </button>
      </div>

      {/* Quick Filter Buttons */}
      <div className="mb-6 space-y-3">
        <button 
          onClick={() => setShowMap(!showMap)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
            showMap ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
          }`}
        >
          <div className="flex items-center gap-3">
            <i className="ri-map-pin-line text-lg"></i>
            <span className="font-medium">地図で表示</span>
          </div>
          <i className={`ri-arrow-${showMap ? 'up' : 'down'}-s-line`}></i>
        </button>

        <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <i className="ri-money-yen-circle-line text-lg"></i>
            <span className="font-medium">予算設定</span>
          </div>
          <i className="ri-arrow-down-s-line"></i>
        </button>

        <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <i className="ri-filter-line text-lg"></i>
            <span className="font-medium">詳細条件</span>
          </div>
          <i className="ri-arrow-down-s-line"></i>
        </button>
      </div>

      {/* Detailed Filters */}
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-3">エリア</label>
          <div className="relative">
            <select 
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 appearance-none bg-white pr-8 cursor-pointer text-sm"
            >
              <option value="">すべてのエリア</option>
              <option value="tokyo">東京都</option>
              <option value="osaka">大阪府</option>
              <option value="kyoto">京都府</option>
              <option value="fuji">富士山周辺</option>
              <option value="kanagawa">神奈川県</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <i className="ri-arrow-down-s-line text-stone-400"></i>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-3">対応言語</label>
          <div className="space-y-2">
            {['日本語', '英語', '中国語', '韓国語', 'フランス語'].map((lang) => (
              <label key={lang} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500 cursor-pointer"
                />
                <span className="text-sm text-stone-700">{lang}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-3">料金範囲（1時間あたり）</label>
          <div className="space-y-2">
            {[
              { value: '0-3000', label: '¥3,000以下' },
              { value: '3000-4000', label: '¥3,000-4,000' },
              { value: '4000-5000', label: '¥4,000-5,000' },
              { value: '5000+', label: '¥5,000以上' }
            ].map((price) => (
              <label key={price.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="priceRange"
                  value={price.value}
                  className="w-4 h-4 text-amber-600 border-stone-300 focus:ring-amber-500 cursor-pointer"
                />
                <span className="text-sm text-stone-700">{price.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-3">評価</label>
          <div className="space-y-2">
            {[
              { stars: 5, label: '5つ星' },
              { stars: 4, label: '4つ星以上' },
              { stars: 3, label: '3つ星以上' }
            ].map((rating) => (
              <label key={rating.stars} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  className="w-4 h-4 text-amber-600 border-stone-300 focus:ring-amber-500 cursor-pointer"
                />
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`ri-star-${i < rating.stars ? 'fill' : 'line'} text-yellow-400 text-xs`}></i>
                    ))}
                  </div>
                  <span className="text-sm text-stone-700">{rating.label}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAvailableToday}
              onChange={(e) => setIsAvailableToday(e.target.checked)}
              className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500 cursor-pointer"
            />
            <span className="text-sm text-stone-700">今日予約可能</span>
          </label>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-stone-200">
        <button className="w-full px-4 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium whitespace-nowrap cursor-pointer">
          検索結果を更新
        </button>
      </div>
    </div>
  );
}
