
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function GuideRegisterPage() {
  const router = useRouter();

  const handleRegisterStart = () => {
    router.push('/guide-register/auth');
  };

  const handleRegisterResume = () => {
    router.push('/guide-register/auth');
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-amber-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center cursor-pointer">
              <span className="text-2xl font-bold text-yellow-400" style={{fontFamily: "Pacifico, serif"}}>
                Guide-U
              </span>
            </Link>

            {/* Center Navigation */}
            <nav className="flex items-center space-x-8">
              <button className="flex items-center gap-1 text-white hover:text-yellow-400 cursor-pointer transition-colors">
                <i className="ri-global-line"></i>
                <span>言語</span>
              </button>
              <Link href="/mypage" className="text-white hover:text-yellow-400 cursor-pointer transition-colors">
                Myページ
              </Link>
            </nav>

            {/* Right Buttons */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleRegisterStart}
                className="bg-yellow-400 text-amber-900 px-6 py-2 rounded-md font-medium hover:bg-yellow-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                登録に進む
              </button>
              <button 
                onClick={handleRegisterResume}
                className="bg-yellow-400 text-black px-6 py-2 rounded-md font-medium hover:bg-yellow-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                登録を再開する
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative min-h-96 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url(https://readdy.ai/api/search-image?query=Professional%20travel%20guide%20working%20in%20a%20beautiful%20destination%20with%20tourists%2C%20showing%20cultural%20landmarks%20and%20explaining%20local%20history.%20Modern%20tourism%20industry%20concept%20with%20diverse%20travelers.%20Warm%20natural%20lighting%20with%20scenic%20background%20of%20historic%20buildings%20and%20cultural%20sites.%20Professional%20photography%20style%20with%20depth%20of%20field.&width=1200&height=600&seq=hero-guide-register&orientation=landscape)`
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Guide-Uに<br />
            ガイド、通訳を登録
          </h1>
          <p className="text-xl leading-relaxed max-w-2xl mx-auto">
            フルタイムの本業でも隙間時間の活用にも、<br />
            言語学習の一環に旅行しながら稼ぎましょう
          </p>
        </div>
      </section>

      {/* Content Area */}
      <main className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          
          {/* Section 1: 安心して登録する理由 */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-amber-900 mb-12 text-center">
              安心して登録する理由
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-stone-50 p-8 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <i className="ri-shield-check-line text-2xl text-amber-900"></i>
                </div>
                <h3 className="text-xl font-semibold text-amber-900 mb-4 text-center">
                  厳格な審査システム
                </h3>
                <p className="text-stone-600 text-center leading-relaxed">
                  すべてのガイドは事前審査を通過した信頼できる方々です。お客様に安心してサービスを提供できる環境を整えています。
                </p>
              </div>
              
              <div className="bg-stone-50 p-8 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <i className="ri-customer-service-line text-2xl text-amber-900"></i>
                </div>
                <h3 className="text-xl font-semibold text-amber-900 mb-4 text-center">
                  24時間サポート
                </h3>
                <p className="text-stone-600 text-center leading-relaxed">
                  困ったときはいつでもサポートチームが対応します。ガイド業務に集中できるよう、充実したバックアップ体制を提供しています。
                </p>
              </div>
              
              <div className="bg-stone-50 p-8 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <i className="ri-money-dollar-circle-line text-2xl text-amber-900"></i>
                </div>
                <h3 className="text-xl font-semibold text-amber-900 mb-4 text-center">
                  確実な報酬システム
                </h3>
                <p className="text-stone-600 text-center leading-relaxed">
                  透明性の高い報酬体系で、サービス完了後は迅速にお支払いします。安定した収入を得られる仕組みを構築しています。
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: 登録するメリット */}
          <section>
            <h2 className="text-3xl font-bold text-amber-900 mb-12 text-center">
              登録するメリット
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://readdy.ai/api/search-image?query=Happy%20professional%20tour%20guide%20earning%20money%20while%20traveling%2C%20working%20flexible%20hours%20with%20tourists%20in%20beautiful%20destinations.%20Modern%20freelance%20tourism%20concept%20showing%20work-life%20balance.%20Bright%20natural%20lighting%20with%20scenic%20travel%20backgrounds.%20Professional%20lifestyle%20photography%20with%20positive%20atmosphere.&width=600&height=400&seq=benefits-image&orientation=landscape"
                  alt="ガイドのメリット"
                  className="w-full h-80 object-cover rounded-lg shadow-lg"
                />
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-time-line text-amber-900"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-amber-900 mb-2">
                      柔軟な働き方
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      あなたの都合に合わせて働けます。本業の隙間時間や週末だけでも、旅行しながらでも収入を得ることができます。
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-graduation-cap-line text-amber-900"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-amber-900 mb-2">
                      スキルアップ機会
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      多様な国籍のお客様との交流を通じて、語学力やコミュニケーション能力を向上させることができます。
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-heart-line text-amber-900"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-amber-900 mb-2">
                      やりがいのある仕事
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      旅行者の思い出作りをサポートし、日本の魅力を伝える素晴らしい仕事です。お客様の笑顔が何よりの報酬です。
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-star-line text-amber-900"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-amber-900 mb-2">
                      高収入の可能性
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      経験と評価が上がるにつれて、より高い報酬を得ることができます。人気ガイドは月収30万円以上も可能です。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-20 text-center">
            <div className="bg-amber-50 p-12 rounded-lg">
              <h3 className="text-2xl font-bold text-amber-900 mb-6">
                今すぐガイド登録を始めましょう
              </h3>
              <p className="text-stone-600 mb-8 text-lg">
                登録は無料で、わずか5分で完了します。あなたの新しいキャリアをスタートしませんか？
              </p>
              <button 
                onClick={handleRegisterStart}
                className="bg-amber-900 text-white px-12 py-4 rounded-lg text-lg font-semibold hover:bg-amber-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                今すぐ登録する
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
