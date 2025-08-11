'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function VerifyPage() {
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('日本語');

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
        <div className="w-full max-w-md text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-mail-check-line text-4xl text-green-600"></i>
            </div>
          </div>

          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-stone-800 mb-4">
              アカウントを認証
            </h1>
            <p className="text-stone-600 text-lg leading-relaxed">
              Guide-Uで認証リンクが記載されたメールを送信しました。<br />
              アカウントを認証するには、先ほどお送りしたメールのリンクから手続きを行ってください。
            </p>
          </div>

          {/* Additional Info */}
          <div className="bg-stone-50 p-6 rounded-lg mb-8">
            <div className="flex items-start gap-3">
              <i className="ri-information-line text-amber-600 text-xl flex-shrink-0 mt-1"></i>
              <div className="text-left">
                <h3 className="text-sm font-medium text-stone-800 mb-2">
                  メールが届かない場合
                </h3>
                <ul className="text-sm text-stone-600 space-y-1">
                  <li>• 迷惑メールフォルダをご確認ください</li>
                  <li>• メールアドレスが正しく入力されているか確認してください</li>
                  <li>• 数分後に再度お試しください</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Back to Login */}
          <div className="text-center">
            <Link 
              href="/guide-register/auth" 
              className="text-amber-600 hover:text-amber-700 cursor-pointer text-sm"
            >
              ← 前の画面に戻る
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}