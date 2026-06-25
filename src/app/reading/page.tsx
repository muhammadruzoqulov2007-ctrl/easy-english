import Link from "next/link";
import { BookOpen, Clock, ChevronRight } from "lucide-react";

const passages = [
  {
    id: "1",
    title: "The History of the Internet",
    level: "Easy",
    duration: "15 min",
    questions: 10,
    topic: "Technology",
  },
  {
    id: "2",
    title: "Climate Change and Its Effects",
    level: "Medium",
    duration: "20 min",
    questions: 13,
    topic: "Environment",
  },
  {
    id: "3",
    title: "The Psychology of Decision Making",
    level: "Hard",
    duration: "25 min",
    questions: 14,
    topic: "Psychology",
  },
  {
    id: "4",
    title: "Renewable Energy Sources",
    level: "Medium",
    duration: "20 min",
    questions: 12,
    topic: "Science",
  },
  {
    id: "5",
    title: "Urban Planning in the 21st Century",
    level: "Hard",
    duration: "25 min",
    questions: 14,
    topic: "Society",
  },
  {
    id: "6",
    title: "The Benefits of Exercise",
    level: "Easy",
    duration: "15 min",
    questions: 10,
    topic: "Health",
  },
];

const levelColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700",
};

export default function ReadingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Reading Practice</h1>
        </div>
        <p className="text-gray-500 ml-13">IELTS uslubidagi reading passage&apos;larni o&apos;qib, savollarni javoblang</p>
      </div>

      <div className="grid gap-4">
        {passages.map((passage) => (
          <Link
            key={passage.id}
            href={`/reading/${passage.id}`}
            className="flex items-center justify-between bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-indigo-200 transition-all group"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${levelColors[passage.level]}`}>
                  {passage.level}
                </span>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">{passage.topic}</span>
              </div>
              <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors mb-1">
                {passage.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {passage.duration}
                </span>
                <span>{passage.questions} ta savol</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
}
