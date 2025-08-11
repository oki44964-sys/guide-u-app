'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const guideData = {
  1: {
    id: 1,
    name: "田中 花子",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20friendly%20Japanese%20woman%20tour%20guide%20smiling%20warmly%2C%20business%20casual%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20approachable%20expression&width=80&height=80&seq=guide1chat&orientation=squarish",
    status: "オンライン",
    responseTime: "通常1時間以内"
  },
  2: {
    id: 2,
    name: "山田 太郎",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20Japanese%20male%20tour%20guide%20smiling%20confidently%2C%20casual%20business%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20trustworthy%20appearance&width=80&height=80&seq=guide2chat&orientation=squarish",
    status: "オンライン",
    responseTime: "通常2時間以内"
  }
};

const initialMessages = {
  1: [
    {
      id: 1,
      sender: 'guide',
      content: 'こんにちは！田中です。東京での旅行についてご質問がございましたら、お気軽にお聞かせください。寺社仏閣や伝統文化体験についてお手伝いできます。',
      timestamp: '2024年1月20日 14:30',
      avatar: "https://readdy.ai/api/search-image?query=Professional%20friendly%20Japanese%20woman%20tour%20guide%20smiling%20warmly%2C%20business%20casual%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20approachable%20expression&width=40&height=40&seq=guide1chatmsg&orientation=squarish"
    }
  ],
  2: [
    {
      id: 1,
      sender: 'guide',
      content: 'はじめまして、山田です！東京のグルメツアーに興味をお持ちいただきありがとうございます。どのような食べ物や体験をお探しでしょうか？',
      timestamp: '2024年1月20日 15:15',
      avatar: "https://readdy.ai/api/search-image?query=Professional%20Japanese%20male%20tour%20guide%20smiling%20confidently%2C%20casual%20business%20attire%2C%20clean%20white%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20trustworthy%20appearance&width=40&height=40&seq=guide2chatmsg&orientation=squarish"
    }
  ]
};

interface ChatPageProps {
  guideId: string;
}

export default function ChatPageComponent({ guideId }: ChatPageProps) {
  const [messages, setMessages] = useState(initialMessages[parseInt(guideId) as keyof typeof initialMessages] || []);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const guide = guideData[parseInt(guideId) as keyof typeof guideData] || guideData[1];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      sender: 'user' as const,
      content: newMessage,
      timestamp: new Date().toLocaleString('ja-JP'),
      avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20friendly%20traveler%2C%20casual%20attire%2C%20clean%20background%2C%20warm%20smile%2C%20approachable%20appearance&width=40&height=40&seq=userchat&orientation=squarish"
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate guide response
    setTimeout(() => {
      const guideResponse = {
        id: messages.length + 2,
        sender: 'guide' as const,
        content: getGuideResponse(newMessage, parseInt(guideId)),
        timestamp: new Date().toLocaleString('ja-JP'),
        avatar: guide.avatar
      };
      setMessages(prev => [...prev, guideResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const getGuideResponse = (userMessage: string, guideId: number) => {
    const responses = {
      1: [
        'ありがとうございます！東京の寺社仏閣巡りでしたら、浅草寺から始めて、明治神宮、そして増上寺というルートがおすすめです。茶道体験も含めることができますよ。',
        'そうですね、初めての方でしたら半日コースから始めるのがよろしいでしょう。歩きやすい服装でお越しください。',
        '予算や時間によってプランを調整できます。どのくらいの時間をお考えでしょうか？',
        'はい、英語と中国語での案内も可能です。お気軽にご相談ください。'
      ],
      2: [
        '東京のグルメツアーでしたら、築地市場から始めて、銀座の老舗、そして隠れた名店を巡るコースが人気です！',
        '食物アレルギーはございますか？事前にお知らせいただければ、安全にお楽しみいただけるお店を選びます。',
        '朝の市場見学から夜の居酒屋まで、1日を通して東京の食文化を体験できますよ。',
        'はい、日本酒の飲み比べや料理教室も組み合わせることができます。'
      ]
    };
    
    const guideResponses = responses[guideId as keyof typeof responses] || responses[1];
    return guideResponses[Math.floor(Math.random() * guideResponses.length)];
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-stone-200 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/guides" className="lg:hidden">
              <i className="ri-arrow-left-line text-xl text-stone-600 cursor-pointer"></i>
            </Link>
            
            <img
              src={guide.avatar}
              alt={guide.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h2 className="font-semibold text-stone-900">{guide.name}</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm text-stone-600">{guide.status}</span>
                <span className="text-sm text-stone-500">• {guide.responseTime}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href={`/guides/${guideId}`} className="hidden lg:block text-sm text-stone-600 hover:text-stone-800 cursor-pointer">
              プロフィール
            </Link>
            <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium cursor-pointer whitespace-nowrap">
              予約する
            </button>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {message.sender === 'guide' && (
                <img
                  src={message.avatar}
                  alt="ガイド"
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
              )}
              
              <div className={`max-w-md lg:max-w-lg ${message.sender === 'user' ? 'ml-auto' : 'mr-auto'}`}>
                <div
                  className={`px-4 py-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-amber-600 text-white rounded-br-md'
                      : 'bg-stone-100 text-stone-900 rounded-bl-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
                <p className="text-xs text-stone-500 mt-1 px-2">
                  {message.timestamp}
                </p>
              </div>

              {message.sender === 'user' && (
                <img
                  src={message.avatar}
                  alt="あなた"
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <img
                src={guide.avatar}
                alt="ガイド"
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              />
              <div className="max-w-md">
                <div className="px-4 py-3 bg-stone-100 rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-stone-200 px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="メッセージを入力"
                className="w-full px-4 py-3 border border-stone-300 rounded-lg resize-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm"
                rows={1}
                style={{ minHeight: '44px', maxHeight: '120px' }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = 'auto';
                  target.style.height = target.scrollHeight + 'px';
                }}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:bg-stone-300 disabled:cursor-not-allowed transition-colors font-medium cursor-pointer whitespace-nowrap"
            >
              送信
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}