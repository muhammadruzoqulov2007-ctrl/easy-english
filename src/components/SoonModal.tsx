"use client";
import { useState } from "react";
import { Rocket } from "lucide-react";

interface SoonModalProps {
  children: React.ReactNode;
  title: string;
  description: string;
}

export default function SoonModal({ children, title, description }: SoonModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div onClick={() => setOpen(true)}>{children}</div>
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-xl relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl leading-none"
            >
              ✕
            </button>
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Rocket className="w-8 h-8 text-indigo-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-500 mb-2">{description}</p>
            <p className="text-indigo-600 font-medium mb-6">Bu bo&apos;lim tez kunda ishga tushadi 🚀</p>
            <button
              onClick={() => setOpen(false)}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition"
            >
              Tushunarli
            </button>
          </div>
        </div>
      )}
    </>
  );
}
