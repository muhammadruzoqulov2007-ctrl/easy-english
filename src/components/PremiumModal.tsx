"use client";
import { X, Crown, Check } from "lucide-react";

interface PremiumModalProps {
  onClose: () => void;
}

export default function PremiumModal({ onClose }: PremiumModalProps) {
  const telegramLink = "https://t.me/Muhammad231722?text=Salom,%20premium%20paket%20sotib%20olmoqchiman";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Crown className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Premium</h3>
              <p className="text-sm text-gray-500">AI Writing Check</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 mb-6">
          <div className="text-3xl font-bold text-indigo-700 mb-1">
            100,000 <span className="text-lg">UZS</span>
          </div>
          <div className="text-sm text-gray-500">Bir oylik premium kirish</div>
        </div>

        <ul className="space-y-3 mb-6">
          {[
            "Cheksiz AI Writing tekshiruvi",
            "IELTS mezonlari asosida baho",
            "4 mezon bo'yicha batafsil fikr",
            "Asosiy xatolar va tuzatishlar",
            "Band ball taxmini",
          ].map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
              <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        <a
          href={telegramLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-indigo-600 text-white text-center py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          Telegram orqali Premium olish
        </a>
        <p className="text-xs text-gray-400 text-center mt-3">
          To&apos;lovdan so&apos;ng admin 24 soat ichida premium faollashtiradi
        </p>
      </div>
    </div>
  );
}
