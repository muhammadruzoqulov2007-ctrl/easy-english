import Link from "next/link";
import SoonModal from "@/components/SoonModal";
import { BookOpen, Headphones, BookMarked, PenLine, Mic, Languages, Newspaper, Trophy, Users } from "lucide-react";

const activeFeatures = [
  {
    icon: BookOpen,
    title: "Reading Practice",
    description: "IELTS uslubidagi reading passage'lar va savollar",
    href: "/reading",
    color: "bg-blue-50 text-blue-600",
    borderColor: "border-blue-200",
  },
  {
    icon: Headphones,
    title: "Listening Practice",
    description: "Audio mashqlar va turli xil savol turlari",
    href: "/listening",
    color: "bg-purple-50 text-purple-600",
    borderColor: "border-purple-200",
  },
  {
    icon: BookMarked,
    title: "Vocabulary",
    description: "Flashcard va quiz orqali so'z boyligini oshiring",
    href: "/vocabulary",
    color: "bg-green-50 text-green-600",
    borderColor: "border-green-200",
  },
  {
    icon: PenLine,
    title: "AI Writing Check",
    description: "AI yordamida inshongizni IELTS mezonlari asosida tekshiring",
    href: "/writing",
    color: "bg-orange-50 text-orange-600",
    borderColor: "border-orange-200",
    badge: "Premium",
  },
];

const soonFeatures = [
  { icon: Mic, title: "Speaking Practice", description: "IELTS speaking simulyatsiyasi" },
  { icon: Languages, title: "Translation", description: "Tarjima mashqlari" },
  { icon: Newspaper, title: "Articles", description: "Foydali maqolalar" },
  { icon: Trophy, title: "Leaderboard", description: "Reytinglar jadvali" },
  { icon: Users, title: "Student Results", description: "O'quvchilar natijalari" },
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            IELTS Preparation Platform
          </div>
          <h1 className="text-5xl font-bold mb-4">Easy English</h1>
          <p className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto">
            IELTS&apos;ga eng sodda yo&apos;l bilan tayyorlaning — Reading, Listening, Vocabulary va AI Writing Check bilan
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="bg-white text-indigo-700 font-semibold px-8 py-3 rounded-xl hover:bg-indigo-50 transition"
            >
              Bepul boshlash
            </Link>
            <Link
              href="/reading"
              className="border border-white/50 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition"
            >
              Mashqlarni ko&apos;rish
            </Link>
          </div>
        </div>
      </section>

      {/* Active Features */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Mavjud bo&apos;limlar</h2>
        <p className="text-gray-500 text-center mb-12">Hoziroq foydalanishingiz mumkin</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeFeatures.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className={`relative border-2 ${feature.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 group`}
            >
              {feature.badge && (
                <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                  {feature.badge}
                </span>
              )}
              <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500">{feature.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Soon Features */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-700 mb-4">Tez kunda</h2>
          <p className="text-gray-400 text-center mb-12">Bu bo&apos;limlar yaqinda qo&apos;shiladi</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {soonFeatures.map((feature) => (
              <SoonModal key={feature.title} title={feature.title} description={feature.description}>
                <div className="relative border-2 border-dashed border-gray-200 rounded-2xl p-6 cursor-pointer hover:border-gray-300 transition group text-center">
                  <span className="absolute top-2 right-2 bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                    Tez kunda
                  </span>
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:bg-gray-200 transition">
                    <feature.icon className="w-5 h-5 text-gray-400" />
                  </div>
                  <h3 className="font-medium text-gray-500 text-sm">{feature.title}</h3>
                </div>
              </SoonModal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 max-w-4xl mx-auto text-center">
        <div className="grid grid-cols-3 gap-8">
          {[
            { num: "500+", label: "Reading Passages" },
            { num: "200+", label: "Listening Exercises" },
            { num: "2000+", label: "Vocabulary Words" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-bold text-indigo-600">{stat.num}</div>
              <div className="text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
