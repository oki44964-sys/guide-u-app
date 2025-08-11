
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SearchBar from './components/SearchBar';
import RecommendationSection from './components/RecommendationSection';

export default function Home() {
  const router = useRouter();

  const handleDestinationClick = (destination: string) => {
    router.push(`/guides?destination=${encodeURIComponent(destination)}`);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-100 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-6">
              世界中の現地ガイドとつながろう
            </h1>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto mb-8">
              信頼できる現地ガイドが、あなたの旅を特別な体験に変えます。
              地元の人だけが知る隠れた魅力を発見しましょう。
            </p>
          </div>
          
          {/* Search Bar */}
          <SearchBar />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Popular Destinations */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-stone-800">人気の旅行先</h2>
            <Link href="/destinations" className="text-amber-600 hover:text-amber-700 font-medium cursor-pointer">
              すべて見る
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['東京', '京都', '大阪', 'バンコク'].map((destination) => (
              <div 
                key={destination} 
                onClick={() => handleDestinationClick(destination)}
                className="bg-white rounded-lg shadow-sm border border-stone-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="w-full h-32 bg-stone-200 rounded-lg mb-3"></div>
                <h3 className="font-semibold text-stone-800">{destination}</h3>
                <p className="text-sm text-stone-600">ガイド数: 50+</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recommendation Sections */}
        <RecommendationSection 
          title="あなたへのおすすめ：国" 
          type="country"
        />
        
        <RecommendationSection 
          title="あなたへのおすすめ：目的" 
          type="purpose"
        />

        {/* Features Section */}
        <section className="py-16 bg-white rounded-2xl shadow-sm border border-stone-200 my-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-stone-800 mb-12">Guide-Uが選ばれる理由</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-shield-check-line text-amber-600 text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-stone-800 mb-3">安心・信頼</h3>
                <p className="text-stone-600">厳格な審査を通過したプロフェッショナルガイドのみが登録</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-map-pin-line text-green-600 text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-stone-800 mb-3">現地の魅力</h3>
                <p className="text-stone-600">ガイドブックにない隠れた名所や文化を体験</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-smartphone-line text-blue-600 text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-stone-800 mb-3">簡単予約</h3>
                <p className="text-stone-600">スマホで簡単予約、安心の事前決済システム</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
