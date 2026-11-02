"use client";

import { useState } from "react";
import { Bot, Sparkles, X, ChevronUp, MessageCircle } from "lucide-react";

export default function FloatingAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  const samplePrompts = [
    "How did Narayan cut Django API response times by 60%?",
    "Explain his LangGraph multi-agent orchestration architecture.",
    "What are his full-stack MERN & UI capabilities?",
  ];

  return (
    <aside
      aria-label="AI Assistant"
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end select-none"
    >
      {/* Popover Card */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-3xl border border-[#E8E2D5] bg-white/95 backdrop-blur-md p-5 shadow-2xl shadow-stone-900/10 transition-all animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-100/80 text-amber-900">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1C1917] flex items-center gap-1.5">
                  <span>Narayan&apos;s AI Assistant</span>
                </h4>
                <div className="flex items-center gap-1.5 text-[11px] text-amber-800 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                  <span>Coming Soon &bull; Training Phase</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label="Close Assistant Preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="mt-3 text-xs text-stone-600 leading-relaxed">
            I am an upcoming conversational AI assistant trained on Narayan Dewasi&apos;s portfolio, backend architectures, and production projects. Soon you will be able to ask natural language questions directly!
          </p>

          <div className="mt-4 pt-3 border-t border-stone-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2">
              Preview Questions You Can Ask:
            </p>
            <div className="space-y-1.5">
              {samplePrompts.map((prompt) => (
                <div
                  key={prompt}
                  className="text-xs p-2 rounded-xl bg-[#FAF7F2] border border-stone-200/80 text-stone-700 font-medium flex items-center gap-2 hover:bg-amber-50/50 hover:border-amber-200 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="truncate">{prompt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full border border-amber-300 bg-white shadow-xl hover:shadow-2xl hover:border-amber-400 transition-all active:scale-95"
        aria-expanded={isOpen}
      >
        {/* Pulsing indicator aura */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
        </span>

        {/* Robot Icon */}
        <div className="p-1.5 rounded-full bg-[#1C1917] text-[#FAF7F2] group-hover:scale-105 transition-transform">
          <Bot className="w-4 h-4 text-amber-400" />
        </div>

        {/* Text and Coming-Soon Badge */}
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-[#1C1917]">Ask AI</span>
            <span className="text-[9px] font-extrabold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.2 rounded-full">
              Coming Soon
            </span>
          </div>
          <span className="text-[10px] text-stone-500 font-normal">
            Natural Language Assistant
          </span>
        </div>

        <ChevronUp
          className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
    </aside>
  );
}

