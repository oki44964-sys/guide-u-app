
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [people, setPeople] = useState('2');
  const [language, setLanguage] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (destination) params.append('destination', destination);
    if (date) params.append('date', date);
    if (people) params.append('people', people);
    if (language) params.append('language', language);
    
    router.push(`/guides?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-6 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Destination Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-stone-700">
            旅先 or 目的
          </label>
          <div className="relative">
            <i className="ri-map-pin-line absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400"></i>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="例: 東京、寺院巡り"
              className="w-full pl-10 pr-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm"
            />
          </div>
        </div>

        {/* Date Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-stone-700">
            日程
          </label>
          <div className="relative">
            <i className="ri-calendar-line absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400"></i>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm"
            />
          </div>
        </div>

        {/* People Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-stone-700">
            人数
          </label>
          <div className="relative">
            <i className="ri-group-line absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400"></i>
            <select
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm appearance-none bg-white"
            >
              <option value="1">1人</option>
              <option value="2">2人</option>
              <option value="3">3人</option>
              <option value="4">4人</option>
              <option value="5+">5人以上</option>
            </select>
            <i className="ri-arrow-down-s-line absolute right-3 top-1/2 transform -translate-y-1/2 text-stone-400 pointer-events-none"></i>
          </div>
        </div>

        {/* Language Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-stone-700">
            言語
          </label>
          <div className="relative">
            <i className="ri-translate-2 absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400"></i>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm appearance-none bg-white"
            >
              <option value="">言語を選択</option>
              <option value="japanese">日本語</option>
              <option value="english">英語</option>
              <option value="chinese">中国語</option>
              <option value="korean">韓国語</option>
              <option value="spanish">スペイン語</option>
              <option value="french">フランス語</option>
            </select>
            <i className="ri-arrow-down-s-line absolute right-3 top-1/2 transform -translate-y-1/2 text-stone-400 pointer-events-none"></i>
          </div>
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={handleSearch}
          className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2"
        >
          <i className="ri-search-line"></i>
          ガイドを検索
        </button>
      </div>
    </div>
  );
}
