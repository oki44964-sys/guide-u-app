'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GuideAuthPage() {
  const [email, setEmail] = useState('');
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('日本語');
  const router = useRouter();

  const languages = [
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' }
  ];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setIsLanguageDropdownOpen(false);
  };

  const handleNext = () => {
    if (email) {
      router.push('/guide-register/contact');
    }
  };

  const handleLogin = () => {
    // ログイン画面へ遷移
    console.log('ログイン画面へ');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-amber-900 text-white" style={{backgroundColor: '#6B4000'}}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center cursor-pointer">
              <span className="text-2xl font-bold text-yellow-400" style={{fontFamily: "Pacifico, serif"}}>
                Guide-U
              </span>
            </Link>

            {/* Right Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {/* Language Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                  className="flex items-center gap-1 text-white hover:text-yellow-400 cursor-pointer transition-colors"
                >
                  <i className="ri-global-line"></i>
                  <span>{selectedLanguage}</span>
                  <i className={`ri-arrow-${isLanguageDropdownOpen ? 'up' : 'down'}-s-line text-sm`}></i>
                </button>
                
                {isLanguageDropdownOpen && (
                  <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-stone-200 py-2 z-50">
                    {languages.map((language) => (
                      <button
                        key={language.code}
                        onClick={() => handleLanguageSelect(language.name)}
                        className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-stone-50 cursor-pointer"
                      >
                        <span className="text-lg">{language.flag}</span>
                        <span className="text-stone-700">{language.name}</span>
                        {selectedLanguage === language.name && (
                          <i className="ri-check-line text-amber-600 ml-auto"></i>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/mypage" className="text-white hover:text-yellow-400 cursor-pointer transition-colors">
                Myページ
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 cursor-pointer"
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
            >
              <i className="ri-menu-line text-xl text-white"></i>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isLanguageDropdownOpen && (
            <div className="md:hidden py-4 border-t border-amber-800">
              <nav className="flex flex-col space-y-4">
                {/* Mobile Language Dropdown */}
                <div className="space-y-2">
                  <div className="text-sm text-yellow-400 font-medium">言語選択</div>
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageSelect(language.name)}
                      className="w-full flex items-center gap-3 px-2 py-2 text-left hover:bg-amber-800 cursor-pointer rounded"
                    >
                      <span className="text-lg">{language.flag}</span>
                      <span className="text-white">{language.name}</span>
                      {selectedLanguage === language.name && (
                        <i className="ri-check-line text-yellow-400 ml-auto"></i>
                      )}
                    </button>
                  ))}
                </div>

                <Link href="/mypage" className="text-white hover:text-yellow-400 py-2 cursor-pointer">
                  Myページ
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-stone-800 mb-4">
              認証ガイド登録をする
            </h1>
            <p className="text-stone-600 text-lg">
              ガイドとして登録・管理するには、アカウントを新規登録してください。
            </p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
                メールアドレス
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="入力"
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              disabled={!email}
              className="w-full py-3 px-4 text-white font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: email ? '#6B4000' : '#9CA3AF'
              }}
            >
              次へ
            </button>

            {/* Login Button */}
            <button
              onClick={handleLogin}
              className="w-full py-3 px-4 bg-white border-2 font-medium rounded-lg hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
              style={{
                borderColor: '#6B4000',
                color: '#6B4000'
              }}
            >
              ログイン
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-sm text-stone-500">
              登録することで、
              <Link href="/terms" className="text-amber-600 hover:text-amber-700 cursor-pointer">
                利用規約
              </Link>
              および
              <Link href="/privacy" className="text-amber-600 hover:text-amber-700 cursor-pointer">
                プライバシーポリシー
              </Link>
              に同意したものとみなされます。
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}