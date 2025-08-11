
'use client';

import GuideList from './GuideList';
import SearchFilters from './SearchFilters';

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-stone-900 mb-2">現地ガイドを探す</h1>
          <p className="text-stone-600">信頼できる現地ガイドがあなたの旅行をサポートします</p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column - Filters */}
          <div className="lg:w-80 flex-shrink-0">
            <SearchFilters />
          </div>
          
          {/* Right Column - Guide List */}
          <div className="flex-1">
            <GuideList />
          </div>
        </div>
      </div>
    </div>
  );
}
