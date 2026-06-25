import Link from "next/link";
import { Headphones, Clock, ChevronRight } from "lucide-react";

const exercises = [
  {
    id: "1",
    title: "A Job Interview",
    level: "Easy",
    duration: "5 min",
    questions: 8,
    topic: "Work",
  },
  {
    id: "2",
    title: "University Campus Tour",
    level: "Medium",
    duration: "8 min",
    questions: 10,
    topic: "Education",
  },
  {
    id: "3",
    title: "Environmental Conference",
    level: "Hard",
    duration: "10 min",
    questions: 12,
    topic: "Environment",
  },
];

const levelColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700",
};

export default function ListeningPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
            <Headphones className="w-5 h-5 text-purple-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Listening Practice</h1>
        </div>
        <p className="text-gray-500">Audio tinglang va savollarni javoblang</p>
      </div>

      <div className="grid gap-4">
        {exercises.map((ex) => (
          <Link
            key={ex.id}
            href={`/listening/${ex.id}`}
            className="flex items-center justify-between bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-purple-200 transition-all group"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${levelColors[ex.level]}`}>
                  {ex.level}
                </span>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">{ex.topic}</span>
              </div>
              <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors mb-1">
                {ex.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {ex.duration}
                </span>
                <span>{ex.questions} ta savol</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
}
