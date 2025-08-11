
'use client';

import Link from 'next/link';

interface Guide {
  id: number;
  name: string;
  avatar: string;
  catchphrase: string;
  specialties: string[];
  certifications: string[];
  price: number;
  languages: string[];
  areas: string[];
  rating: number;
  reviewCount: number;
  availability: string;
  verified: boolean;
  responseTime: string;
}

interface GuideCardProps {
  guide: Guide;
}

export default function GuideCard({ guide }: GuideCardProps) {
  const availabilityColor = guide.availability.includes('今日') ? 'text-green-600' : 
                           guide.availability.includes('明日') ? 'text-blue-600' : 'text-stone-600';

  return (
    <div className="bg-white rounded-lg shadow-sm border border-stone-200 hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left: Photo and Basic Info */}
          <div className="flex lg:flex-col items-start gap-4 lg:w-48 flex-shrink-0">
            <div className="relative">
              <img
                src={guide.avatar}
                alt={guide.name}
                className="w-20 h-20 lg:w-24 lg:h-24 rounded-lg object-cover border-2 border-stone-100"
              />
              {guide.verified && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <i className="ri-verified-badge-fill text-white text-xs"></i>
                </div>
              )}
            </div>
            
            <div className="lg:mt-3">
              <h3 className="font-semibold text-stone-900 text-lg mb-1">{guide.name}</h3>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  <i className="ri-star-fill text-yellow-400 text-sm"></i>
                  <span className="font-medium text-stone-900">{guide.rating}</span>
                  <span className="text-sm text-stone-500">({guide.reviewCount})</span>
                </div>
              </div>
              <p className="text-sm text-stone-600 mb-2">{guide.responseTime}</p>
            </div>
          </div>

          {/* Center: Details */}
          <div className="flex-1 space-y-4">
            <div>
              <p className="text-stone-700 font-medium mb-2">{guide.catchphrase}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-stone-700 mb-2">対応言語</p>
                <div className="flex flex-wrap gap-1">
                  {guide.languages.map((lang) => (
                    <span key={lang} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-stone-700 mb-2">できること</p>
                <div className="flex flex-wrap gap-1">
                  {guide.specialties.map((specialty) => (
                    <span key={specialty} className="px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-stone-700 mb-2">案内エリア</p>
                <div className="space-y-1">
                  {guide.areas.map((area) => (
                    <span key={area} className="block text-sm text-stone-600">{area}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-stone-700 mb-2">資格・認定</p>
                <div className="flex flex-wrap gap-1">
                  {guide.certifications.map((cert) => (
                    <span key={cert} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2">
                <i className="ri-calendar-line text-stone-400 text-sm"></i>
                <span className={`text-sm font-medium ${availabilityColor}`}>
                  {guide.availability}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Price and Actions */}
          <div className="lg:w-48 flex-shrink-0 flex flex-col justify-between">
            <div className="text-right lg:text-left mb-4">
              <div className="text-2xl font-bold text-stone-900">¥{guide.price.toLocaleString()}</div>
              <div className="text-sm text-stone-500">/時間</div>
            </div>

            <div className="space-y-3">
              <Link 
                href={`/chat/${guide.id}`}
                className="block w-full px-4 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium whitespace-nowrap cursor-pointer text-center"
              >
                今すぐ予約
              </Link>
              
              <Link 
                href={`/chat/${guide.id}`}
                className="block w-full px-4 py-2 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors text-sm font-medium whitespace-nowrap cursor-pointer text-center"
              >
                質問する
              </Link>
              
              <Link 
                href={`/guides/${guide.id}`}
                className="block w-full px-4 py-2 text-center border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                詳細を見る
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
