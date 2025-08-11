
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('日本語');
  const [selectedCurrency, setSelectedCurrency] = useState('JPY');

  const languages = [
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' }
  ];

  const currencies = [
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
    { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
    { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
    { code: 'KRW', name: 'Korean Won', symbol: '₩', flag: '🇰🇷' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' }
  ];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setIsLanguageDropdownOpen(false);
  };

  const handleCurrencySelect = (currency: string) => {
    setSelectedCurrency(currency);
    setIsCurrencyDropdownOpen(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center cursor-pointer">
            <span className="text-2xl font-bold text-amber-600" style={{fontFamily: "Pacifico, serif"}}>
              Guide-U
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {/* Currency Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                  className="flex items-center gap-1 text-stone-600 hover:text-stone-800 cursor-pointer"
                >
                  <i className="ri-money-dollar-circle-line"></i>
                  <span>{selectedCurrency}</span>
                  <i className={`ri-arrow-${isCurrencyDropdownOpen ? 'up' : 'down'}-s-line text-sm`}></i>
                </button>
                
                {isCurrencyDropdownOpen && (
                  <div className="absolute top-full right-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-stone-200 py-2 z-50">
                    {currencies.map((currency) => (
                      <button
                        key={currency.code}
                        onClick={() => handleCurrencySelect(currency.code)}
                        className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-stone-50 cursor-pointer"
                      >
                        <span className="text-lg">{currency.flag}</span>
                        <div className="flex-1">
                          <div className="font-medium text-stone-900">{currency.code}</div>
                          <div className="text-xs text-stone-500">{currency.name}</div>
                        </div>
                        <span className="text-stone-600 font-mono">{currency.symbol}</span>
                        {selectedCurrency === currency.code && (
                          <i className="ri-check-line text-amber-600"></i>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Language Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                  className="flex items-center gap-1 text-stone-600 hover:text-stone-800 cursor-pointer"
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

              <Link href="/destinations" className="text-stone-600 hover:text-stone-800 cursor-pointer">
                旅行先
              </Link>
              <Link href="/purposes" className="text-stone-600 hover:text-stone-800 cursor-pointer">
                旅の目的
              </Link>
              <Link href="/guide-register" className="text-stone-600 hover:text-stone-800 cursor-pointer">
                ガイド登録
              </Link>
              <Link href="/mypage" className="text-stone-600 hover:text-stone-800 cursor-pointer">
                マイページ
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl text-stone-600`}></i>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-200">
            <nav className="flex flex-col space-y-4">
              {/* Mobile Currency Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                  className="flex items-center gap-2 text-stone-600 hover:text-stone-800 py-2 cursor-pointer w-full"
                >
                  <i className="ri-money-dollar-circle-line"></i>
                  <span>通貨: {selectedCurrency}</span>
                  <i className={`ri-arrow-${isCurrencyDropdownOpen ? 'up' : 'down'}-s-line text-sm ml-auto`}></i>
                </button>
                
                {isCurrencyDropdownOpen && (
                  <div className="mt-2 bg-stone-50 rounded-lg border border-stone-200 py-2">
                    {currencies.map((currency) => (
                      <button
                        key={currency.code}
                        onClick={() => handleCurrencySelect(currency.code)}
                        className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-stone-100 cursor-pointer"
                      >
                        <span className="text-lg">{currency.flag}</span>
                        <div className="flex-1">
                          <div className="font-medium text-stone-900">{currency.code}</div>
                          <div className="text-xs text-stone-500">{currency.name}</div>
                        </div>
                        <span className="text-stone-600 font-mono">{currency.symbol}</span>
                        {selectedCurrency === currency.code && (
                          <i className="ri-check-line text-amber-600"></i>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Mobile Language Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                  className="flex items-center gap-2 text-stone-600 hover:text-stone-800 py-2 cursor-pointer w-full"
                >
                  <i className="ri-global-line"></i>
                  <span>言語: {selectedLanguage}</span>
                  <i className={`ri-arrow-${isLanguageDropdownOpen ? 'up' : 'down'}-s-line text-sm ml-auto`}></i>
                </button>
                
                {isLanguageDropdownOpen && (
                  <div className="mt-2 bg-stone-50 rounded-lg border border-stone-200 py-2">
                    {languages.map((language) => (
                      <button
                        key={language.code}
                        onClick={() => handleLanguageSelect(language.name)}
                        className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-stone-100 cursor-pointer"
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

              <Link href="/destinations" className="text-stone-600 hover:text-stone-800 py-2 cursor-pointer">
                旅行先
              </Link>
              <Link href="/purposes" className="text-stone-600 hover:text-stone-800 py-2 cursor-pointer">
                旅の目的
              </Link>
              <Link href="/guide-register" className="text-stone-600 hover:text-stone-800 py-2 cursor-pointer">
                ガイド登録
              </Link>
              <Link href="/mypage" className="text-stone-600 hover:text-stone-800 py-2 cursor-pointer">
                マイページ
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
