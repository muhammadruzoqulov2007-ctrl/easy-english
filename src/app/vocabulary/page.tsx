"use client";
import { useState } from "react";
import { BookMarked, RotateCcw, ChevronRight, ChevronLeft, Check } from "lucide-react";

const words = [
  { id: 1, word: "Abundant", translation: "Ko'p, mo'l-ko'l", example: "The region has abundant natural resources.", level: "B2" },
  { id: 2, word: "Ambiguous", translation: "Noaniq, ikki ma'noli", example: "The instructions were ambiguous and confusing.", level: "C1" },
  { id: 3, word: "Advocate", translation: "Himoyachi, targ'ib qilmoq", example: "She advocates for environmental protection.", level: "B2" },
  { id: 4, word: "Comprehensive", translation: "Keng qamrovli, to'liq", example: "The report provides a comprehensive analysis.", level: "C1" },
  { id: 5, word: "Deteriorate", translation: "Yomonlashmoq, pasaymoq", example: "His health began to deteriorate rapidly.", level: "C1" },
  { id: 6, word: "Diverse", translation: "Xilma-xil, turli-tuman", example: "The city has a diverse population.", level: "B1" },
  { id: 7, word: "Enhance", translation: "Yaxshilamoq, kuchaytirmoq", example: "Technology can enhance learning outcomes.", level: "B2" },
  { id: 8, word: "Fundamental", translation: "Asosiy, muhim", example: "Education is fundamental to development.", level: "B2" },
  { id: 9, word: "Inevitable", translation: "Muqarrar, oldini olish mumkin bo'lmagan", example: "Change is inevitable in modern society.", level: "C1" },
  { id: 10, word: "Sustainable", translation: "Barqaror, uzoq muddatli", example: "We need sustainable energy sources.", level: "B2" },
];

type Mode = "list" | "flashcard" | "quiz";

// Fixed quiz options per word to avoid hydration/re-render issues
const quizOptionsMap: Record<number, number[]> = {
  0: [0, 3, 6, 9],
  1: [1, 4, 7, 0],
  2: [2, 5, 8, 1],
  3: [3, 6, 9, 2],
  4: [4, 7, 0, 3],
  5: [5, 8, 1, 4],
};

export default function VocabularyPage() {
  const [mode, setMode] = useState<Mode>("list");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());

  const quizWords = words.slice(0, 6);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <BookMarked className="w-5 h-5 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Vocabulary Practice</h1>
        </div>
        <p className="text-gray-500">IELTS uchun muhim so&apos;zlarni o&apos;rganing</p>
      </div>

      {/* Mode Tabs */}
      <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-xl w-fit">
        {(["list", "flashcard", "quiz"] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => { setMode(m); setCurrentIndex(0); setFlipped(false); setQuizSubmitted(false); setQuizAnswers({}); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${mode === m ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
          >
            {m === "list" ? "Ro'yxat" : m === "flashcard" ? "Flashcard" : "Quiz"}
          </button>
        ))}
      </div>

      {/* List Mode */}
      {mode === "list" && (
        <div className="space-y-3">
          {words.map((word) => (
            <div key={word.id} className="bg-white border border-gray-100 rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-bold text-gray-900 text-lg">{word.word}</span>
                    <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">{word.level}</span>
                  </div>
                  <p className="text-green-600 font-medium text-sm mb-1">{word.translation}</p>
                  <p className="text-gray-400 text-sm italic">&quot;{word.example}&quot;</p>
                </div>
                <button
                  onClick={() => setKnown(prev => {
                    const n = new Set(prev);
                    n.has(word.id) ? n.delete(word.id) : n.add(word.id);
                    return n;
                  })}
                  className={`ml-4 w-8 h-8 rounded-full flex items-center justify-center transition ${known.has(word.id) ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"}`}
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {known.size > 0 && (
            <div className="text-center text-sm text-gray-500 mt-4">
              ✅ {known.size}/{words.length} ta so&apos;zni bilasiz
            </div>
          )}
        </div>
      )}

      {/* Flashcard Mode */}
      {mode === "flashcard" && (
        <div className="text-center">
          <div
            className="bg-white border-2 border-gray-100 rounded-3xl p-12 mb-6 cursor-pointer hover:border-indigo-200 transition min-h-[250px] flex flex-col items-center justify-center"
            onClick={() => setFlipped(!flipped)}
          >
            {!flipped ? (
              <>
                <p className="text-xs text-gray-400 mb-4">So&apos;z (bosing — tarjimani ko&apos;rish)</p>
                <p className="text-4xl font-bold text-gray-900">{words[currentIndex].word}</p>
                <p className="text-sm text-gray-400 mt-2">{words[currentIndex].level}</p>
              </>
            ) : (
              <>
                <p className="text-xs text-gray-400 mb-4">Tarjima</p>
                <p className="text-3xl font-bold text-green-600">{words[currentIndex].translation}</p>
                <p className="text-gray-500 italic mt-4 text-sm">&quot;{words[currentIndex].example}&quot;</p>
              </>
            )}
          </div>
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={() => { setCurrentIndex(Math.max(0, currentIndex - 1)); setFlipped(false); }}
              disabled={currentIndex === 0}
              className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-40 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-gray-500">{currentIndex + 1} / {words.length}</span>
            <button
              onClick={() => { setCurrentIndex(Math.min(words.length - 1, currentIndex + 1)); setFlipped(false); }}
              disabled={currentIndex === words.length - 1}
              className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-40 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <button onClick={() => { setCurrentIndex(0); setFlipped(false); }} className="mt-4 text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1 mx-auto">
            <RotateCcw className="w-3 h-3" /> Qaytadan boshlash
          </button>
        </div>
      )}

      {/* Quiz Mode */}
      {mode === "quiz" && (
        <div className="space-y-6">
          {quizWords.map((word, i) => {
            const optionIndices = quizOptionsMap[i];
            const options = optionIndices.map(idx => words[idx]);
            const correctOptionIndex = options.findIndex(o => o.id === word.id);
            return (
              <div key={word.id} className="bg-white border border-gray-100 rounded-2xl p-6">
                <p className="font-medium text-gray-900 mb-4">{i + 1}. &quot;{word.word}&quot; so&apos;zining tarjimasi qaysi?</p>
                <div className="grid grid-cols-2 gap-2">
                  {options.map((opt, idx) => {
                    let cls = "border rounded-xl px-3 py-2 text-sm cursor-pointer transition ";
                    if (quizSubmitted) {
                      if (idx === correctOptionIndex) cls += "bg-green-50 border-green-500 text-green-700";
                      else if (quizAnswers[word.id] === idx) cls += "bg-red-50 border-red-500 text-red-700";
                      else cls += "border-gray-200 text-gray-400";
                    } else {
                      cls += quizAnswers[word.id] === idx
                        ? "bg-green-50 border-green-500 text-green-700"
                        : "border-gray-200 hover:bg-gray-50 text-gray-700";
                    }
                    return (
                      <div key={idx} className={cls} onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [word.id]: idx })}>
                        {opt.translation}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {!quizSubmitted ? (
            <button onClick={() => setQuizSubmitted(true)} className="w-full bg-green-600 text-white py-4 rounded-2xl font-semibold hover:bg-green-700 transition">
              Tekshirish
            </button>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-green-700 mb-2">
                {quizWords.filter((w, i) => {
                  const optionIndices = quizOptionsMap[i];
                  const options = optionIndices.map(idx => words[idx]);
                  const correct = options.findIndex(o => o.id === w.id);
                  return quizAnswers[w.id] === correct;
                }).length}/6
              </div>
              <button onClick={() => { setQuizAnswers({}); setQuizSubmitted(false); }} className="text-green-600 underline text-sm">
                Qaytadan urinish
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
