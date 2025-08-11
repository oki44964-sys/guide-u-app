
'use client';

import GuideCard from './GuideCard';

const guides = [
  {
    id: 1,
    name: "田中 花子",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20friendly%20Japanese%20woman%20tour%20guide%20smiling%20warmly%2C%20business%20casual%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20approachable%20expression&width=150&height=150&seq=guide1&orientation=squarish",
    catchphrase: "日本語OK！東京の寺巡りに詳しい",
    specialties: ["文化・歴史案内", "寺社仏閣", "伝統体験"],
    certifications: ["通訳案内士", "茶道師範"],
    price: 3500,
    languages: ["日本語", "英語", "中国語"],
    areas: ["東京（新宿〜渋谷）", "浅草・上野"],
    rating: 4.9,
    reviewCount: 127,
    availability: "今日空きあり",
    verified: true,
    responseTime: "通常1時間以内"
  },
  {
    id: 2,
    name: "山田 太郎",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20Japanese%20male%20tour%20guide%20smiling%20confidently%2C%20casual%20business%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20trustworthy%20appearance&width=150&height=150&seq=guide2&orientation=squarish",
    catchphrase: "グルメ通が案内する東京食べ歩きツアー",
    specialties: ["グルメツアー", "食文化体験", "市場見学"],
    certifications: ["食品衛生責任者", "利き酒師"],
    price: 4200,
    languages: ["日本語", "英語"],
    areas: ["東京（銀座・築地）", "原宿・表参道"],
    rating: 4.8,
    reviewCount: 98,
    availability: "明日から空きあり",
    verified: true,
    responseTime: "通常2時間以内"
  },
  {
    id: 3,
    name: "佐藤 美咲",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20young%20Japanese%20woman%20tour%20guide%20with%20bright%20smile%2C%20modern%20casual%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20energetic%20and%20friendly&width=150&height=150&seq=guide3&orientation=squarish",
    catchphrase: "インスタ映えスポット巡りならお任せ！",
    specialties: ["フォトツアー", "トレンドスポット", "ショッピング"],
    certifications: ["フォトマスター検定", "カラーコーディネーター"],
    price: 3800,
    languages: ["日本語", "英語", "韓国語"],
    areas: ["東京（原宿・表参道）", "お台場"],
    rating: 4.7,
    reviewCount: 156,
    availability: "今週末空きあり",
    verified: true,
    responseTime: "通常30分以内"
  },
  {
    id: 4,
    name: "鈴木 健一",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20middle-aged%20Japanese%20man%20tour%20guide%20with%20gentle%20smile%2C%20smart%20casual%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20experienced%20and%20reliable&width=150&height=150&seq=guide4&orientation=squarish",
    catchphrase: "歴史と文化を深く学ぶ京都案内",
    specialties: ["歴史解説", "文化体験", "庭園鑑賞"],
    certifications: ["京都観光おもてなし大使", "華道師範"],
    price: 4500,
    languages: ["日本語", "英語", "フランス語"],
    areas: ["京都（祇園・清水）", "奈良"],
    rating: 5.0,
    reviewCount: 89,
    availability: "来週から予約可能",
    verified: true,
    responseTime: "通常1時間以内"
  },
  {
    id: 5,
    name: "高橋 ゆり",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20Japanese%20woman%20tour%20guide%20with%20warm%20smile%2C%20stylish%20casual%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20cultured%20and%20sophisticated&width=150&height=150&seq=guide5&orientation=squarish",
    catchphrase: "大阪の隠れた名店を案内します",
    specialties: ["大阪グルメ", "商店街案内", "関西文化"],
    certifications: ["大阪観光ボランティア", "調理師免許"],
    price: 3200,
    languages: ["日本語", "英語", "インドネシア語"],
    areas: ["大阪（梅田・難波）", "神戸"],
    rating: 4.6,
    reviewCount: 203,
    availability: "今日空きあり",
    verified: true,
    responseTime: "通常3時間以内"
  },
  {
    id: 6,
    name: "伊藤 大輔",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20Japanese%20man%20tour%20guide%20with%20confident%20smile%2C%20outdoor%20casual%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20adventurous%20and%20knowledgeable&width=150&height=150&seq=guide6&orientation=squarish",
    catchphrase: "富士山エリアの自然ガイド専門",
    specialties: ["自然ガイド", "ハイキング", "温泉案内"],
    certifications: ["登山ガイド", "自然保護指導員"],
    price: 5000,
    languages: ["日本語", "英語"],
    areas: ["富士山周辺", "箱根・伊豆"],
    rating: 4.9,
    reviewCount: 67,
    availability: "要相談",
    verified: true,
    responseTime: "通常6時間以内"
  }
];

export default function GuideList() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <p className="text-stone-600">
          <span className="font-semibold text-stone-900">{guides.length}件</span>のガイドが見つかりました
        </p>
        <div className="flex items-center gap-2">
          <span className="text-sm text-stone-600">並び替え:</span>
          <select className="px-3 py-1 border border-stone-300 rounded-md text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 cursor-pointer pr-8">
            <option>おすすめ順</option>
            <option>評価の高い順</option>
            <option>料金の安い順</option>
            <option>料金の高い順</option>
            <option>レビュー数順</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {guides.map((guide) => (
          <GuideCard key={guide.id} guide={guide} />
        ))}
      </div>
    </div>
  );
}
