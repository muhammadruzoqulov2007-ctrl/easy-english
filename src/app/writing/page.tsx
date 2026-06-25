"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import PremiumModal from "@/components/PremiumModal";
import { PenLine, Crown, Loader2 } from "lucide-react";
import { User } from "@supabase/supabase-js";

type TaskType = "task1" | "task2";

interface CriteriaItem {
  name: string;
  score: string;
  feedback: string;
}

interface ErrorItem {
  error: string;
  suggestion: string;
}

interface WritingResult {
  bandScore: string;
  overallComment: string;
  criteria?: CriteriaItem[];
  errors?: ErrorItem[];
}

export default function WritingPage() {
  const [user, setUser] = useState<User | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const [hasFreeUsed, setHasFreeUsed] = useState(false);
  const [taskType, setTaskType] = useState<TaskType>("task2");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WritingResult | null>(null);
  const [showPremium, setShowPremium] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      setUser(data.user);
      if (data.user) {
        const { data: profile } = await supabase
          .from("users")
          .select("is_premium")
          .eq("id", data.user.id)
          .single();
        setIsPremium(profile?.is_premium ?? false);

        const freeUsed = localStorage.getItem(`writing_free_${data.user.id}`);
        setHasFreeUsed(!!freeUsed);
      }
    });
  }, []);

  const handleCheck = async () => {
    if (!text.trim() || text.length < 50) {
      alert("Iltimos, kamida 50 ta belgi kiriting");
      return;
    }

    if (!user) {
      alert("Iltimos, avval tizimga kiring");
      return;
    }

    if (!isPremium && hasFreeUsed) {
      setShowPremium(true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/writing-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, taskType }),
      });
      const data = await res.json();
      setResult(data);

      if (!isPremium) {
        localStorage.setItem(`writing_free_${user.id}`, "1");
        setHasFreeUsed(true);
      }
    } catch {
      alert("Xatolik yuz berdi. Qayta urinib ko'ring.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {showPremium && <PremiumModal onClose={() => setShowPremium(false)} />}

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
            <PenLine className="w-5 h-5 text-orange-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">AI Writing Check</h1>
          <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
            <Crown className="w-3 h-3" /> Premium
          </span>
        </div>
        <p className="text-gray-500">AI yordamida inshongizni IELTS mezonlari asosida tekshiring</p>
      </div>

      {!isPremium && !hasFreeUsed && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6 text-sm text-blue-700">
          🎁 Birinchi tekshiruv <strong>bepul</strong>! Keyingi tekshiruvlar premium talab qiladi.
        </div>
      )}

      {!isPremium && hasFreeUsed && (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-6 flex items-center justify-between">
          <p className="text-sm text-orange-700">Bepul sinov ishlatildi. Premium xarid qiling.</p>
          <button onClick={() => setShowPremium(true)} className="text-sm bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition">
            Premium olish
          </button>
        </div>
      )}

      {/* Task Type */}
      <div className="flex gap-2 mb-6">
        {(["task1", "task2"] as TaskType[]).map((t) => (
          <button
            key={t}
            onClick={() => setTaskType(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${taskType === t ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          >
            {t === "task1" ? "Task 1 (Graph/Chart)" : "Task 2 (Essay)"}
          </button>
        ))}
      </div>

      {/* Text Input */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-gray-700">Insho matni</label>
          <span className="text-xs text-gray-400">{text.length} ta belgi (min: 150)</span>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
          placeholder={taskType === "task2"
            ? "Bu yerga IELTS Writing Task 2 inshongizni yozing yoki joylashtiring..."
            : "Bu yerga IELTS Writing Task 1 (graph/chart tavsifi) yozing..."}
        />
      </div>

      <button
        onClick={handleCheck}
        disabled={loading || !text.trim()}
        className="w-full bg-orange-500 text-white py-4 rounded-2xl font-semibold hover:bg-orange-600 transition disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Tekshirilmoqda...</> : "AI bilan tekshirish"}
      </button>

      {/* Result */}
      {result && (
        <div className="mt-8 space-y-4">
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Natija</h2>
              <div className="text-3xl font-bold text-orange-600">{result.bandScore}</div>
            </div>
            <p className="text-gray-600 text-sm">{result.overallComment}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {result.criteria?.map((c) => (
              <div key={c.name} className="bg-white border border-gray-100 rounded-2xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900 text-sm">{c.name}</span>
                  <span className="font-bold text-orange-600">{c.score}</span>
                </div>
                <p className="text-xs text-gray-500">{c.feedback}</p>
              </div>
            ))}
          </div>

          {result.errors && result.errors.length > 0 && (
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Asosiy xatolar va tavsiyalar</h3>
              <div className="space-y-3">
                {result.errors.map((err, i) => (
                  <div key={i} className="flex gap-3 text-sm">
                    <span className="text-red-500 mt-0.5">⚠️</span>
                    <div>
                      <p className="text-gray-700">{err.error}</p>
                      <p className="text-green-600 mt-0.5">✅ {err.suggestion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
