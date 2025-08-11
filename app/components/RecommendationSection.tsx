
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface RecommendationSectionProps {
  title: string;
  type: 'country' | 'purpose';
}

export default function RecommendationSection({ title, type }: RecommendationSectionProps) {
  const router = useRouter();
  
  const countryRecommendations = [
    {
      id: 1,
      title: 'タイ',
      subtitle: '古代寺院と現代都市の融合',
      price: '¥2,800〜',
      guides: 45
    },
    {
      id: 2,
      title: 'ベトナム',
      subtitle: 'ストリートフードと歴史探索',
      price: '¥2,200〜',
      guides: 32
    },
    {
      id: 3,
      title: 'フランス',
      subtitle: 'アートと美食の文化体験',
      price: '¥5,500〜',
      guides: 28
    }
  ];

  const purposeRecommendations = [
    {
      id: 1,
      title: 'グルメツアー',
      subtitle: '地元の味を堪能する食べ歩き',
      price: '¥3,200〜',
      guides: 67
    },
    {
      id: 2,
      title: '歴史・文化体験',
      subtitle: '伝統と歴史を深く学ぶ',
      price: '¥4,000〜',
      guides: 89
    },
    {
      id: 3,
      title: 'フォトツアー',
      subtitle: 'インスタ映えスポット巡り',
      price: '¥3,800〜',
      guides: 34
    }
  ];

  const recommendations = type === 'country' ? countryRecommendations : purposeRecommendations;

  const handleCardClick = (item: any) => {
    if (type === 'country') {
      router.push(`/guides?destination=${encodeURIComponent(item.title)}`);
    } else {
      router.push(`/guides?purpose=${encodeURIComponent(item.title)}`);
    }
  };

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-stone-800">{title}</h2>
        <Link href={`/${type === 'country' ? 'destinations' : 'purposes'}`} className="text-amber-600 hover:text-amber-700 font-medium cursor-pointer">
          すべて見る
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((item) => (
          <div 
            key={item.id} 
            onClick={() => handleCardClick(item)}
            className="bg-white rounded-lg shadow-sm border border-stone-200 hover:shadow-md transition-shadow overflow-hidden cursor-pointer"
          >
            <div className="w-full h-48 bg-stone-200"></div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-stone-800 mb-2">{item.title}</h3>
              <p className="text-stone-600 mb-4">{item.subtitle}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-amber-600">{item.price}</p>
                  <p className="text-sm text-stone-500">{item.guides}人のガイド</p>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(item);
                  }}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap text-sm font-medium"
                >
                  詳細を見る
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
