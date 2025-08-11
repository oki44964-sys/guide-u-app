'use client';

import { useState } from 'react';
import Link from 'next/link';

const guideData = {
  1: {
    id: 1,
    name: "田中 花子",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20friendly%20Japanese%20woman%20tour%20guide%20smiling%20warmly%2C%20business%20casual%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20approachable%20expression&width=200&height=200&seq=guide1detail&orientation=squarish",
    catchphrase: "日本語OK！東京の寺巡りに詳しい",
    description: "東京で生まれ育ち、20年以上にわたって寺社仏閣の案内をしています。特に浅草寺、明治神宮、増上寺などの歴史と文化的背景について詳しく説明できます。茶道師範の資格も持っており、伝統文化体験も組み合わせたツアーが人気です。",
    specialties: ["文化・歴史案内", "寺社仏閣", "伝統体験", "茶道体験", "着物レンタル案内"],
    certifications: ["通訳案内士", "茶道師範", "華道初段", "京都検定2級"],
    price: 3500,
    languages: ["日本語", "英語", "中国語"],
    areas: ["東京（新宿〜渋谷）", "浅草・上野", "皇居周辺", "明治神宮"],
    rating: 4.9,
    reviewCount: 127,
    availability: "今日空きあり",
    verified: true,
    responseTime: "通常1時間以内",
    joinDate: "2019年5月",
    totalTours: 342,
    repeatRate: 68,
    photos: [
      "https://readdy.ai/api/search-image?query=Beautiful%20traditional%20Japanese%20temple%20garden%20with%20cherry%20blossoms%2C%20peaceful%20atmosphere%2C%20tourists%20enjoying%20cultural%20experience%2C%20natural%20lighting%2C%20serene%20and%20spiritual%20setting&width=400&height=300&seq=guide1photo1&orientation=landscape",
      "https://readdy.ai/api/search-image?query=Japanese%20tea%20ceremony%20demonstration%20in%20traditional%20tatami%20room%2C%20elegant%20kimono-clad%20guide%20teaching%20tourists%2C%20authentic%20cultural%20experience%2C%20warm%20lighting%2C%20respectful%20atmosphere&width=400&height=300&seq=guide1photo2&orientation=landscape",
      "https://readdy.ai/api/search-image?query=Group%20of%20international%20tourists%20exploring%20historic%20Japanese%20temple%20grounds%2C%20friendly%20guide%20explaining%20architecture%2C%20cultural%20learning%20experience%2C%20bright%20daylight%2C%20educational%20tour&width=400&height=300&seq=guide1photo3&orientation=landscape",
      "https://readdy.ai/api/search-image?query=Traditional%20Japanese%20shrine%20visit%20with%20guide%20and%20tourists%2C%20wooden%20architecture%2C%20spiritual%20atmosphere%2C%20cultural%20immersion%20experience%2C%20natural%20outdoor%20lighting&width=400&height=300&seq=guide1photo4&orientation=landscape"
    ],
    rules: [
      "ツアー開始15分前までにお集まりください",
      "歩きやすい靴でお越しください",
      "寺社仏閣では撮影禁止エリアがあります",
      "茶道体験では正座が必要な場合があります",
      "雨天時は屋内での文化体験に変更する場合があります"
    ],
    reviews: [
      {
        id: 1,
        name: "Mike Johnson",
        date: "2024年1月15日",
        rating: 5,
        comment: "田中さんのガイドは本当に素晴らしかったです。日本の文化について深く学ぶことができ、茶道体験も含めて最高の一日でした。英語も上手で、質問にも丁寧に答えてくれました。",
        avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20friendly%20Western%20male%20tourist%2C%20casual%20attire%2C%20clean%20background%2C%20natural%20smile%2C%20approachable%20appearance&width=60&height=60&seq=review1&orientation=squarish"
      },
      {
        id: 2,
        name: "李 美娜",
        date: "2024年1月12日",
        rating: 5,
        comment: "중국어로도 설명해주셔서 정말 좋았어요. 일본 전통 문화에 대해 많이 배울 수 있었고, 특히 다도 체험이 인상적이었습니다. 추천합니다!",
        avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20friendly%20Asian%20female%20tourist%2C%20modern%20casual%20attire%2C%20clean%20background%2C%20warm%20smile%2C%20approachable%20appearance&width=60&height=60&seq=review2&orientation=squarish"
      },
      {
        id: 3,
        name: "Sarah Williams",
        date: "2024年1月10日",
        rating: 5,
        comment: "Amazing experience! Tanaka-san showed us hidden gems in Tokyo that we never would have found on our own. Her knowledge of temple history is incredible, and the tea ceremony was magical.",
        avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20friendly%20Western%20female%20tourist%2C%20stylish%20casual%20attire%2C%20clean%20background%2C%20genuine%20smile%2C%20travel%20enthusiast%20appearance&width=60&height=60&seq=review3&orientation=squarish"
      },
      {
        id: 4,
        name: "David Chen",
        date: "2024年1月8日",
        rating: 4,
        comment: "とても知識豊富なガイドさんでした。寺院の歴史について詳しく説明してくれて、写真撮影のポイントも教えてもらいました。次回もお願いしたいです。",
        avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20friendly%20Asian%20male%20tourist%2C%20business%20casual%20attire%2C%20clean%20background%2C%20confident%20smile%2C%20professional%20appearance&width=60&height=60&seq=review4&orientation=squarish"
      }
    ]
  },
  2: {
    id: 2,
    name: "山田 太郎",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20Japanese%20male%20tour%20guide%20smiling%20confidently%2C%20casual%20business%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20trustworthy%20appearance&width=200&height=200&seq=guide2detail&orientation=squarish",
    catchphrase: "グルメ通が案内する東京食べ歩きツアー",
    description: "料理業界で15年間働いた経験を活かし、東京の隠れた名店や老舗を案内しています。築地市場での仕入れ経験もあり、新鮮な食材の見分け方や日本料理の奥深さをお伝えできます。",
    specialties: ["グルメツアー", "食文化体験", "市場見学", "日本酒案内", "料理教室"],
    certifications: ["食品衛生責任者", "利き酒師", "調理師免許", "フードコーディネーター"],
    price: 4200,
    languages: ["日本語", "英語"],
    areas: ["東京（銀座・築地）", "原宿・表参道", "神楽坂", "月島"],
    rating: 4.8,
    reviewCount: 98,
    availability: "明日から空きあり",
    verified: true,
    responseTime: "通常2時間以内",
    joinDate: "2020年3月",
    totalTours: 256,
    repeatRate: 72,
    photos: [
      "https://readdy.ai/api/search-image?query=Bustling%20Japanese%20fish%20market%20with%20fresh%20seafood%20display%2C%20guide%20explaining%20to%20tourists%2C%20authentic%20market%20atmosphere%2C%20bright%20lighting%2C%20culinary%20cultural%20experience&width=400&height=300&seq=guide2photo1&orientation=landscape",
      "https://readdy.ai/api/search-image?query=Traditional%20Japanese%20sushi%20chef%20preparing%20fresh%20sushi%2C%20tourists%20watching%20cooking%20demonstration%2C%20authentic%20restaurant%20setting%2C%20warm%20lighting%2C%20culinary%20education%20experience&width=400&height=300&seq=guide2photo2&orientation=landscape"
    ],
    rules: [
      "食物アレルギーは事前にお知らせください",
      "市場見学は朝早い時間からとなります",
      "飲酒を伴うツアーは20歳以上限定です",
      "食べ歩きに適した服装でお越しください"
    ],
    reviews: [
      {
        id: 1,
        name: "Emma Thompson",
        date: "2024年1月14日",
        rating: 5,
        comment: "Incredible food tour! Yamada-san took us to places we never would have found. The sushi was amazing and learning about sake was fascinating.",
        avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20friendly%20Western%20female%20food%20enthusiast%2C%20casual%20attire%2C%20clean%20background%2C%20excited%20expression&width=60&height=60&seq=review5&orientation=squarish"
      }
    ]
  }
};

interface GuideDetailPageProps {
  guideId: string;
}

export default function GuideDetailPageComponent({ guideId }: GuideDetailPageProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const guide = guideData[parseInt(guideId) as keyof typeof guideData] || guideData[1];

  const tabs = [
    { id: 'overview', label: '概要' },
    { id: 'qualifications', label: '資格や専門性' },
    { id: 'rules', label: 'ルール' },
    { id: 'reviews', label: '口コミ' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link href="/guides" className="flex items-center gap-2 text-stone-600 hover:text-stone-800 cursor-pointer">
            <i className="ri-arrow-left-line"></i>
            <span>ガイド一覧に戻る</span>
          </Link>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-black text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Guide Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="relative">
              <img
                src={guide.avatar}
                alt={guide.name}
                className="w-32 h-32 rounded-2xl object-cover border-4 border-stone-100"
              />
              {guide.verified && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <i className="ri-verified-badge-fill text-white text-lg"></i>
                </div>
              )}
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-stone-900 mb-2">{guide.name}</h1>
              <p className="text-xl text-stone-700 mb-4">{guide.catchphrase}</p>

              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`ri-star-${i < Math.floor(guide.rating) ? 'fill' : 'line'} text-yellow-400`}
                      ></i>
                    ))}
                  </div>
                  <span className="font-semibold text-stone-900">{guide.rating}</span>
                  <span className="text-stone-600">({guide.reviewCount}件の口コミ)</span>
                </div>

                <div className="flex items-center gap-2 text-stone-600">
                  <i className="ri-time-line"></i>
                  <span>{guide.responseTime}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {guide.languages.map((lang) => (
                  <span key={lang} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                    {lang}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-6 text-sm text-stone-600">
                <div>登録: {guide.joinDate}</div>
                <div>ツアー実績: {guide.totalTours}件</div>
                <div>リピート率: {guide.repeatRate}%</div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-3xl font-bold text-stone-900 mb-1">¥{guide.price.toLocaleString()}</div>
              <div className="text-stone-600 mb-4">/時間</div>
              <Link
                href={`/chat/${guide.id}`}
                className="inline-block px-8 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium text-lg cursor-pointer whitespace-nowrap"
              >
                予約に進む
              </Link>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Photos */}
          <div className="lg:w-1/2">
            <h3 className="text-xl font-semibold text-stone-900 mb-4">ツアーの様子</h3>
            <div className="grid grid-cols-2 gap-4">
              {guide.photos.map((photo, index) => (
                <div key={index} className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    src={photo}
                    alt={`ツアー写真 ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:w-1/2">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-xl font-semibold text-stone-900 mb-4">ガイド紹介</h3>
                <p className="text-stone-700 leading-relaxed mb-6">{guide.description}</p>

                <h4 className="text-lg font-semibold text-stone-900 mb-3">対応可能な内容</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {guide.specialties.map((specialty) => (
                    <span key={specialty} className="px-3 py-2 bg-amber-50 text-amber-700 rounded-lg">
                      {specialty}
                    </span>
                  ))}
                </div>

                <h4 className="text-lg font-semibold text-stone-900 mb-3">案内エリア</h4>
                <ul className="space-y-2">
                  {guide.areas.map((area) => (
                    <li key={area} className="flex items-center gap-2 text-stone-700">
                      <i className="ri-map-pin-line text-amber-600"></i>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'qualifications' && (
              <div>
                <h3 className="text-xl font-semibold text-stone-900 mb-4">資格・認定</h3>
                <div className="space-y-3">
                  {guide.certifications.map((cert) => (
                    <div key={cert} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <i className="ri-award-line text-green-600 text-xl"></i>
                      <span className="font-medium text-green-800">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'rules' && (
              <div>
                <h3 className="text-xl font-semibold text-stone-900 mb-4">ツアールール・注意事項</h3>
                <ul className="space-y-3">
                  {guide.rules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <i className="ri-information-line text-blue-600 text-xl mt-0.5"></i>
                      <span className="text-blue-800">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-xl font-semibold text-stone-900 mb-4">最新の口コミ</h3>
                <div className="space-y-6">
                  {guide.reviews.map((review) => (
                    <div key={review.id} className="p-4 border border-stone-200 rounded-lg">
                      <div className="flex items-start gap-3 mb-3">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-stone-900">{review.name}</span>
                            <span className="text-sm text-stone-500">{review.date}</span>
                          </div>
                          <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <i
                                key={i}
                                className={`ri-star-${i < review.rating ? 'fill' : 'line'} text-yellow-400 text-sm`}
                              ></i>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-stone-700 leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
