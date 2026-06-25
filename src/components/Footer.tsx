import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4 mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              Easy English
            </div>
            <p className="text-sm max-w-xs">IELTS tayyorgarlik platformasi. Mustaqil ta&apos;lim loyihasi.</p>
          </div>
          <div className="flex gap-12">
            <div>
              <h4 className="text-white font-medium mb-3">Bo&apos;limlar</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/reading" className="hover:text-white transition">Reading</Link></li>
                <li><Link href="/listening" className="hover:text-white transition">Listening</Link></li>
                <li><Link href="/vocabulary" className="hover:text-white transition">Vocabulary</Link></li>
                <li><Link href="/writing" className="hover:text-white transition">AI Writing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Akkaunt</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/auth/login" className="hover:text-white transition">Kirish</Link></li>
                <li><Link href="/auth/signup" className="hover:text-white transition">Ro&apos;yxatdan o&apos;tish</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-sm text-center">
          <p>© 2026 Easy English. Barcha huquqlar himoyalangan.</p>
          <p className="mt-1 text-xs text-gray-600">
            Bu platforma IELTS, Cambridge yoki British Council bilan rasmiy bog&apos;liq emas. Mustaqil ta&apos;lim platformasi.
          </p>
        </div>
      </div>
    </footer>
  );
}
