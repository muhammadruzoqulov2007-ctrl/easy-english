"use client";
import { useState } from "react";
import { CheckCircle, XCircle, Play } from "lucide-react";

const exerciseData: Record<string, {
  title: string;
  audioNote: string;
  transcript: string;
  questions: { id: number; question: string; options: string[]; correct: number }[];
}> = {
  "1": {
    title: "A Job Interview",
    audioNote: "Audio fayl yuklanmoqda... (Demo rejimi — audio o'rniga matnni o'qing)",
    transcript: `Interviewer: Good morning! Please have a seat. So, tell me a little about yourself.
Candidate: Thank you. My name is David Chen. I have five years of experience in marketing, specifically in digital marketing and social media management.
Interviewer: That's impressive. Why are you interested in this position?
Candidate: I'm passionate about data-driven marketing. Your company's approach to analytics really appeals to me.
Interviewer: What's your greatest strength?
Candidate: I'm very detail-oriented and I always meet deadlines. In my previous job, I managed three major campaigns simultaneously.
Interviewer: And what salary are you expecting?
Candidate: Based on my experience and research, I'm looking for around $65,000 to $75,000 annually.`,
    questions: [
      {
        id: 1,
        question: "How many years of experience does David Chen have?",
        options: ["3 years", "4 years", "5 years", "6 years"],
        correct: 2,
      },
      {
        id: 2,
        question: "What is David's area of specialization?",
        options: ["Sales", "Digital marketing", "Finance", "HR"],
        correct: 1,
      },
      {
        id: 3,
        question: "What salary range is David expecting?",
        options: ["$55,000-$65,000", "$60,000-$70,000", "$65,000-$75,000", "$70,000-$80,000"],
        correct: 2,
      },
    ],
  },
  "2": {
    title: "University Campus Tour",
    audioNote: "Demo rejimi — matnni o'qib, savollarni javoblang",
    transcript: `Guide: Welcome to Greenfield University! I'm Sarah, your tour guide today. Let me show you around our beautiful campus.
On your left, you'll see the main library, which is open 24 hours a day, 7 days a week during term time. It has over 500,000 books and journals.
Ahead of us is the Student Union building, where students can join over 200 clubs and societies. The cafeteria there serves food from 7am to 10pm daily.
The science buildings are to the east of campus. We have state-of-the-art laboratories for chemistry, biology, and physics.
The sports center is our newest facility, built just last year with an Olympic-size swimming pool and a fully equipped gym.`,
    questions: [
      {
        id: 1,
        question: "How many books does the library have?",
        options: ["50,000", "100,000", "500,000", "1,000,000"],
        correct: 2,
      },
      {
        id: 2,
        question: "How many clubs can students join?",
        options: ["Over 50", "Over 100", "Over 200", "Over 300"],
        correct: 2,
      },
      {
        id: 3,
        question: "When was the sports center built?",
        options: ["5 years ago", "3 years ago", "2 years ago", "Last year"],
        correct: 3,
      },
    ],
  },
  "3": {
    title: "Environmental Conference",
    audioNote: "Demo rejimi — matnni o'qib, savollarni javoblang",
    transcript: `Speaker: Good afternoon, everyone. Today I want to talk about the urgent need for corporate action on climate change.
Our research shows that the top 100 companies are responsible for 71% of global emissions. This is staggering.
But there's good news. Companies that adopt sustainable practices see an average 18% reduction in operational costs within three years.
Key actions include switching to renewable energy, implementing circular economy principles, and setting science-based targets.
I urge every company here today to commit to net-zero emissions by 2040 at the latest. The time for incremental change is over.`,
    questions: [
      {
        id: 1,
        question: "What percentage of global emissions do the top 100 companies produce?",
        options: ["51%", "61%", "71%", "81%"],
        correct: 2,
      },
      {
        id: 2,
        question: "What average cost reduction do sustainable companies see?",
        options: ["8%", "12%", "18%", "25%"],
        correct: 2,
      },
      {
        id: 3,
        question: "What net-zero target year does the speaker recommend?",
        options: ["2030", "2035", "2040", "2050"],
        correct: 2,
      },
    ],
  },
};

export default function ListeningExercise({ params }: { params: { id: string } }) {
  const data = exerciseData[params.id];
  const [showTranscript, setShowTranscript] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!data) {
    return <div className="max-w-4xl mx-auto px-4 py-12 text-center text-gray-500">Mashq topilmadi.</div>;
  }

  const score = submitted
    ? data.questions.filter((q) => answers[q.id] === q.correct).length
    : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{data.title}</h1>

      {/* Audio Player (Demo) */}
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-4 mb-3">
          <button className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition">
            <Play className="w-5 h-5 ml-0.5" />
          </button>
          <div className="flex-1">
            <div className="h-2 bg-purple-200 rounded-full">
              <div className="h-2 bg-purple-500 rounded-full w-0" />
            </div>
          </div>
          <span className="text-sm text-purple-600">0:00</span>
        </div>
        <p className="text-sm text-purple-600">⚠️ {data.audioNote}</p>
        <button
          onClick={() => setShowTranscript(!showTranscript)}
          className="mt-3 text-sm text-purple-700 underline"
        >
          {showTranscript ? "Matnni yashirish" : "Matnni ko'rish (demo)"}
        </button>
        {showTranscript && (
          <div className="mt-4 bg-white rounded-xl p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
            {data.transcript}
          </div>
        )}
      </div>

      {/* Questions */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Savollar</h2>
        {data.questions.map((q, i) => (
          <div key={q.id} className="bg-white border border-gray-100 rounded-2xl p-6">
            <p className="font-medium text-gray-900 mb-4">{i + 1}. {q.question}</p>
            <div className="space-y-2">
              {q.options.map((option, idx) => {
                let cls = "border border-gray-200 rounded-xl px-4 py-3 text-sm cursor-pointer transition ";
                if (submitted) {
                  if (idx === q.correct) cls += "bg-green-50 border-green-500 text-green-700";
                  else if (answers[q.id] === idx) cls += "bg-red-50 border-red-500 text-red-700";
                  else cls += "text-gray-500";
                } else {
                  cls += answers[q.id] === idx
                    ? "bg-purple-50 border-purple-500 text-purple-700"
                    : "hover:bg-gray-50 text-gray-700";
                }
                return (
                  <div key={idx} className={cls} onClick={() => !submitted && setAnswers({ ...answers, [q.id]: idx })}>
                    <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span>{option}
                  </div>
                );
              })}
            </div>
            {submitted && (
              <div className={`mt-3 flex items-center gap-2 text-sm ${answers[q.id] === q.correct ? "text-green-600" : "text-red-600"}`}>
                {answers[q.id] === q.correct
                  ? <><CheckCircle className="w-4 h-4" /> To&apos;g&apos;ri!</>
                  : <><XCircle className="w-4 h-4" /> Noto&apos;g&apos;ri. To&apos;g&apos;ri: {q.options[q.correct]}</>}
              </div>
            )}
          </div>
        ))}
      </div>

      {!submitted ? (
        <button onClick={() => setSubmitted(true)} className="mt-8 w-full bg-purple-600 text-white py-4 rounded-2xl font-semibold hover:bg-purple-700 transition">
          Tekshirish
        </button>
      ) : (
        <div className="mt-8 bg-purple-50 border border-purple-200 rounded-2xl p-6 text-center">
          <div className="text-4xl font-bold text-purple-700 mb-2">{score}/{data.questions.length}</div>
          <p className="text-purple-600 font-medium">
            {score === data.questions.length ? "Mukammal! ✅" : score >= data.questions.length * 0.7 ? "Yaxshi! 🎉" : "Ko'proq mashq! 💪"}
          </p>
        </div>
      )}
    </div>
  );
}
